import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

const ROUTES = ['/', '/spoplayer', '/apps', '/quienes-somos', '/donar']

function resolveSiteUrl(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    process.env.CF_PAGES_URL ||
    'https://code-ia.vercel.app'

  return raw.replace(/\/+$/, '')
}

function seoAssetsPlugin() {
  const siteUrl = resolveSiteUrl()

  return {
    name: 'code-ia-seo-assets',
    transformIndexHtml(html: string) {
      return html.replace(/__SITE_URL__/g, siteUrl)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })

      const urls = ROUTES.map((route) => {
        const priority = route === '/' || route === '/spoplayer' ? '1.0' : '0.8'
        return `  <url>\n    <loc>${siteUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
      }).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
    seoAssetsPlugin(),
  ],
})
