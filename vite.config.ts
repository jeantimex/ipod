import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'

// Only bundled media occupies the simulated disk. Streamed titles stay online.
function folderBytes(root: string) {
  return readdirSync(root, { recursive: true, withFileTypes: true }).reduce(
    (sum, file) => sum + (file.isFile() ? statSync(join(file.parentPath, file.name)).size : 0),
    0,
  )
}

// The 404 player publishes a public, storefront-specific index without CORS.
// Serve only its catalog metadata. Audio streams directly from Apple on demand.
let catalog: Promise<string> | undefined
function originalCatalog() {
  return (catalog ??= fetch('https://music.apple.com/includes/ipod/data/gb/en-GB.json', {
    signal: AbortSignal.timeout(10000),
  })
    .then(async (response) => {
      if (!response.ok) throw Error(response.statusText)
      const { songs, artists, playlists } = await response.json()
      if (!songs?.length || !artists?.length || !playlists?.length) throw Error('Invalid catalog')
      return JSON.stringify({ songs, artists, playlists })
    })
    .catch((error) => {
      console.warn('Original iPod will use bundled music', error)
      catalog = undefined
      return 'null'
    }))
}

export default defineConfig({
  plugins: [
    {
      name: 'model-entries',
      configureServer(server) {
        server.middlewares.use('/original/library.json', async (_, res) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(await originalCatalog())
        })
      },
      generateBundle: {
        order: 'post',
        async handler(_, bundle) {
          this.emitFile({
            type: 'asset',
            fileName: 'original/library.json',
            source: await originalCatalog(),
          })
          const page = bundle['index.html']
          if (page?.type !== 'asset') this.error('Missing iPod entry page')
          for (const name of ['original', 'classic'])
            this.emitFile({ type: 'asset', fileName: name + '/index.html', source: page.source })
        },
      },
    },
  ],
  define: {
    __APP_VERSION__: JSON.stringify(JSON.parse(readFileSync('package.json', 'utf8')).version),
    __OTHER_BYTES__: folderBytes('public/contacts') + folderBytes('public/calendars'),
    __PHOTO_BYTES__: folderBytes('src/assets/photos'),
    __AUDIO_BYTES__: folderBytes('public/music') + folderBytes('public/audiobooks'),
    __VIDEO_BYTES__: folderBytes('public/videos'),
    __BUILD_TIMESTAMP__: JSON.stringify(new Date().toISOString()),
  },
})
