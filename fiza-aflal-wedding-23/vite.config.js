import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// WhatsApp / social previews need an absolute og:image URL.
// On Vercel the production domain is provided at build time; SITE_URL can override it.
const siteUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

const absoluteOg = {
  name: 'absolute-og-image',
  transformIndexHtml(html) {
    if (!siteUrl) return html
    return html
      .replace('content="/og-image.jpg"', `content="${siteUrl}/og-image.jpg"`)
      .replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${siteUrl}/" />`)
  },
}

export default defineConfig({
  plugins: [react(), absoluteOg],
  base: '/',
  build: { target: 'es2018', assetsInlineLimit: 2048 },
})
