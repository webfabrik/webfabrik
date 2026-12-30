import { fileURLToPath } from 'node:url'
import { defineConfig, runnerImport, type Plugin } from 'vite'

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/** Zet de pagina bij het bouwen al in de HTML, zodat er geen JavaScript naar de browser gaat. */
function staticPages(): Plugin {
  return {
    name: 'static-pages',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const { module } = await runnerImport<typeof import('./src/render.tsx')>(file('./src/render.tsx'), {
          configFile: false,
          esbuild: { jsx: 'automatic' },
        })
        return module.render(html, ctx.path.startsWith('/en/') ? 'en' : 'nl')
      },
    },
    handleHotUpdate({ server }) {
      server.ws.send({ type: 'full-reload' })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  appType: 'mpa',
  plugins: [staticPages()],
  build: { rollupOptions: { input: { nl: file('./index.html'), en: file('./en/index.html') } } },
})
