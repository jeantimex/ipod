import { defineConfig } from 'vite'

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
    __BUILD_TIMESTAMP__: JSON.stringify(new Date().toISOString()),
  },
})
