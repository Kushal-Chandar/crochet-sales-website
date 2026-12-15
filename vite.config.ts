import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { PRODUCTS, waLink } from './src/data/shop.ts'
import { CARD_SIZES, photoSet } from './src/lib/photos.ts'

// Custom domain: put it here, e.g. 'example.com'. Leave empty for GitHub Pages.
const domain = ''

const base = domain ? '/' : '/crochet-sales-website/'
const siteUrl = domain ? `https://${domain}/` : `https://kushal-chandar.github.io${base}`

// Shown only when JavaScript is off (and to simple crawlers).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const noscript = () =>
  `<p>Please turn on JavaScript to see photos and filters, or <a href="${waLink()}">message us on WhatsApp</a>.</p><ul>${PRODUCTS.map((p: { name: string; desc: string }) => `<li>${esc(p.name)}: ${esc(p.desc)}</li>`).join('')}</ul>`

const site = (): Plugin => ({
  name: 'site',
  transformIndexHtml: (html, ctx) => {
    // Start downloading the fonts used by the first screen right away.
    const fonts = Object.keys(ctx.bundle ?? {})
      .filter((f) => /(fraunces-latin-opsz-(normal|italic)|karla-latin-wght-normal|space-mono-latin-400-normal)-.*\.woff2$/.test(f))
      .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}${f}" />`)
      .join('\n    ')
    // Start the first screen's photos before the scripts have drawn the page: the round
    // thumbnails in the hero and the first photo of the first card.
    const hero = [1, 2, 3, 4, 5].map((n) => `<link rel="preload" as="image" href="${base}photos/hero-${n}.webp" />`)
    const first = PRODUCTS[0]?.photos?.[0]
    const card = first ? photoSet(first, base) : null
    const cardLink = card
      ? `<link rel="preload" as="image" type="image/avif" href="${card.avifSrc}" imagesrcset="${card.avifSrcSet}" imagesizes="${CARD_SIZES}" />`
      : ''
    const page = html.replaceAll('%SITE_URL%', siteUrl).replace('%NOSCRIPT%', noscript())
    // Only the main page uses these fonts and photos (the 404 page has no #root).
    return page.includes('id="root"') ? page.replace('</head>', `    ${fonts}\n    ${[...hero, cardLink].join('\n    ')}\n  </head>`) : page
  },
  generateBundle() {
    if (!domain) return
    this.emitFile({ type: 'asset', fileName: 'CNAME', source: domain })
    // Search engines only read these at the root of a domain, so they only help with a custom domain.
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n` })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc></url></urlset>\n` })
  },
})

// https://vite.dev/config/
export default defineConfig({
  base,
  build: { rollupOptions: { input: { main: 'index.html', notFound: '404.html' } } },
  plugins: [react(), tailwindcss(), site()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
