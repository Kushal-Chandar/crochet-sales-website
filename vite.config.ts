import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Custom domain: put it here, e.g. 'example.com'. Leave empty for GitHub Pages.
const domain = ''

const base = domain ? '/' : '/crochet-sales-website/'
const siteUrl = domain ? `https://${domain}/` : `https://kushal-chandar.github.io${base}`

const site = (): Plugin => ({
  name: 'site',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
  generateBundle() {
    if (domain) this.emitFile({ type: 'asset', fileName: 'CNAME', source: domain })
  },
})

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), site()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
