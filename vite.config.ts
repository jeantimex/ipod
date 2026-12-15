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

export default defineConfig({
  plugins: [
    {
      name: 'classic-entry',
      generateBundle: {
        order: 'post',
        handler(_, bundle) {
          const page = bundle['index.html']
          if (page?.type !== 'asset') this.error('Missing iPod entry page')
          this.emitFile({ type: 'asset', fileName: 'classic/index.html', source: page.source })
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
