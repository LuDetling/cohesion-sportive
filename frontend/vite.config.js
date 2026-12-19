import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { execSync } from 'node:child_process'

const SITE_URL = 'https://cohesion-sportive.fr'
// Pages publiques à mettre dans le sitemap
const SITEMAP_PATHS = ['/']

// Date de la dernière modification réelle du site (dernier commit touchant le contenu).
// Une date stable aide Google à faire confiance au <lastmod>. Repli : date du jour.
function lastModified() {
  try {
    const date = execSync('git log -1 --format=%cs -- src index.html public', { encoding: 'utf8' }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date
  } catch {}
  return new Date().toISOString().slice(0, 10)
}

// Génère dist/sitemap.xml à chaque build
function sitemapPlugin() {
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle(options) {
      if (options.format !== 'es' || this.environment?.config?.build?.ssr) return
      const lastmod = lastModified()
      const urls = SITEMAP_PATHS.map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    sitemapPlugin(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // Pré-rendu HTML (vite-ssg)
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes: (paths) => paths.filter((p) => !p.includes(':')),
  },
  ssr: {
    // paquets à compiler avec l'app pendant le pré-rendu
    // hookable : unhead (vite-ssg) a besoin de la v6, la racine contient la v5 (vee-validate)
    noExternal: ['@fortawesome/vue-fontawesome', 'hookable', /^@?unhead/],
  },
})
