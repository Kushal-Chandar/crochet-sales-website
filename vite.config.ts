/// <reference types="vitest/config" />
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CATEGORIES, PRODUCTS, SHOP, igLink, waLink } from './src/data/shop.ts'
import { PHOTO_WIDTHS } from './src/data/photo-widths.ts'
import { CARD_SIZES, photoSet } from './src/lib/photos.ts'

// Custom domain: put it here, e.g. 'example.com'. Leave empty for GitHub Pages.
const domain = ''

const base = domain ? '/' : '/crochet-sales-website/'
const siteUrl = domain ? `https://${domain}/` : `https://kushal-chandar.github.io${base}`

// Shown only when JavaScript is off (and to simple crawlers).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const noscript = () =>
  `<p>Please turn on JavaScript to see photos and filters, or <a href="${waLink()}">message us on WhatsApp</a>.</p><ul>${PRODUCTS.map((p: { name: string; desc: string }) => `<li>${esc(p.name)}: ${esc(p.desc)}</li>`).join('')}</ul>`

// Catch mistakes in src/data/shop.ts before they reach the live site: a misspelt photo name,
// a photo added without running scripts/photo-sizes.py, or two items with the same id.
// A build stops with the list of problems; the dev server only prints them.
function catalogueProblems(): string[] {
  const problems: string[] = []
  const photos = path.resolve(import.meta.dirname, 'public/photos')
  const has = (f: string) => fs.existsSync(path.join(photos, f))
  const ids = new Set<string>()
  const names = new Set<string>()
  // Both are used in shared links (#bags, rakhi/), so they have to work in an address and be different.
  for (const p of PRODUCTS) if (['photos', 'assets'].includes(p.id)) problems.push(`Item "${p.id}": that id is the name of a folder on the site. Change the item's id.`)
  for (const p of PRODUCTS) if (Object.hasOwn(CATEGORIES, p.id)) problems.push(`Item "${p.id}" has the same id as a category. Change the item's id.`)
  for (const id of [...Object.keys(CATEGORIES), ...PRODUCTS.map((p) => p.id)]) if (id && !/^[a-z0-9-]+$/.test(id)) problems.push(`The id "${id}" should be small letters, digits and dashes only.`)
  if (!/^\d{10,15}$/.test(SHOP.whatsappNumber)) problems.push(`SHOP.whatsappNumber "${SHOP.whatsappNumber}" should be digits only, with the country code (e.g. 919742992477).`)
  for (const n of [1, 2, 3, 4, 5]) if (!has(`hero-${n}.webp`)) problems.push(`public/photos/hero-${n}.webp is missing (round photo in the first screen).`)
  for (const p of PRODUCTS) {
    const where = `Item "${p.id || p.name}"`
    if (!p.id) problems.push(`${where} has no id.`)
    else if (ids.has(p.id)) problems.push(`${where}: the id "${p.id}" is used twice. Each item needs its own id.`)
    ids.add(p.id)
    if (!p.name.trim()) problems.push(`${where} has no name.`)
    else if (names.has(p.name)) problems.push(`${where}: the name "${p.name}" is used twice. Give each item its own name, so WhatsApp messages say which one.`)
    names.add(p.name)
    const dupes = (p.photos ?? []).filter((f, i, all) => all.indexOf(f) !== i)
    if (dupes.length) problems.push(`${where}: photo "${dupes[0]}" is listed twice.`)
    if (p.priceFrom !== undefined && !(p.priceFrom > 0)) problems.push(`${where}: priceFrom should be a plain number of rupees, e.g. 450. Leave it out if there is no price.`)
    if (!p.desc.trim()) problems.push(`${where} has no description.`)
    if (!(p.category in CATEGORIES)) problems.push(`${where}: unknown category "${p.category}".`)
    for (const file of p.photos ?? []) {
      if (!file.endsWith('.webp')) { problems.push(`${where}: photo "${file}" should be a .webp file.`); continue }
      if (!has(file)) { problems.push(`${where}: photo "${file}" is not in public/photos/ (check the spelling).`); continue }
      const widths = PHOTO_WIDTHS[file]
      if (!widths?.length) { problems.push(`${where}: photo "${file}" has no smaller or AVIF copies. Run: uv run --with pillow python scripts/photo-sizes.py`); continue }
      const stem = file.replace(/\.webp$/, '')
      if (!has(`share/${stem}.jpg`)) problems.push(`${where}: photo "${file}" has no link preview picture. Run: uv run --with pillow python scripts/share_cards.py`)
      for (const w of widths) {
        const name = w === widths[widths.length - 1] ? stem : `${stem}-${w}`
        for (const ext of ['webp', 'avif']) if (!has(`${name}.${ext}`)) problems.push(`${where}: "${name}.${ext}" is missing. Run: uv run --with pillow python scripts/photo-sizes.py`)
      }
    }
  }
  return problems
}

// Tells search engines who runs the site and how to reach them (schema.org Organization).
const structuredData = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: SHOP.name, url: siteUrl, inLanguage: 'en-IN' },
      {
        '@type': 'Organization',
        name: SHOP.name,
        url: siteUrl,
        logo: `${siteUrl}icon-512.png`,
        image: `${siteUrl}share.jpg`,
        description: SHOP.tagline,
        ...(igLink ? { sameAs: [igLink] } : {}),
        contactPoint: { '@type': 'ContactPoint', telephone: `+${SHOP.whatsappNumber}`, contactType: 'sales', areaServed: 'IN' },
      },
    ],
  }).replace(/</g, '\\u003c')

// The site only loads its own files, so the browser is told to refuse anything else. This
// limits the damage if a bad link or script ever got into the page. (GitHub Pages can't send
// security headers, so it goes in a meta tag; the dev server is left alone.)
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

// One page per piece, and per photo of it: rakhi/, rakhi/2/ and so on. Each is the same page with
// its own name, description and picture, which is what WhatsApp shows when the link is shared.
const itemPages = () =>
  PRODUCTS.flatMap((p) =>
    (p.photos ?? []).map((file, i) => ({
      path: `${p.id}/${i ? `${i + 1}/` : ''}`,
      title: `${p.name} | ${SHOP.name}`,
      description: `${p.desc} Made to order. Enquire on WhatsApp.`,
      image: `${siteUrl}photos/share/${file.replace(/\.webp$/, '.jpg')}`,
      alt: `${p.name}, handmade crochet by ${SHOP.name}`,
    })),
  )

function itemPage(html: string, item: ReturnType<typeof itemPages>[number]) {
  const attr = (s: string) => esc(s).replace(/"/g, '&quot;')
  const swap = (from: RegExp, to: string) => {
    if (!from.test(html)) throw new Error(`index.html has no ${from}, needed for the pages of single pieces.`)
    html = html.replace(from, (_, before: string, after: string) => before + attr(to) + after)
  }
  const meta = (name: string, to: string) => swap(new RegExp(`(<meta (?:property|name)="${name}" content=")[^"]*(")`), to)
  swap(/(<title>)[^<]*(<\/title>)/, item.title)
  swap(/(<link rel="canonical" href=")[^"]*(")/, siteUrl + item.path)
  meta('description', item.description)
  meta('og:title', item.title)
  meta('og:description', item.description)
  meta('og:url', siteUrl + item.path)
  meta('og:image', item.image)
  meta('og:image:alt', item.alt)
  meta('twitter:image:alt', item.alt)
  return html
}

const site = (): Plugin => ({
  name: 'site',
  buildStart() {
    const problems = catalogueProblems()
    if (!problems.length) return
    const text = `Catalogue problems in src/data/shop.ts:\n  - ${problems.join('\n  - ')}`
    if (this.meta.watchMode) this.warn(text)
    else this.error(text)
  },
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
    const cardLink = card?.avifSrc
      ? `<link rel="preload" as="image" type="image/avif" href="${card.avifSrc}" imagesrcset="${card.avifSrcSet}" imagesizes="${CARD_SIZES}" />`
      : ''
    const page = html.replaceAll('%SITE_URL%', siteUrl).replace('%NOSCRIPT%', noscript()).replace('%WA_LINK%', waLink())
    // Only the main page uses these fonts and photos (the 404 page has no #root).
    if (!page.includes('id="root"')) return page
    const security = ctx.bundle ? `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    ` : ''
    const head = page.replace(/<meta charset=[^>]*>/i, (tag) => `${tag}\n    ${security}<meta name="referrer" content="strict-origin-when-cross-origin" />`)
    if (ctx.bundle && !head.includes('Content-Security-Policy')) throw new Error('index.html needs a <meta charset> tag; the security policy is placed after it.')
    const ld = `<script type="application/ld+json">${structuredData()}</script>`
    return head.replace('</head>', `    ${fonts}\n    ${[...hero, cardLink, ld].join('\n    ')}\n  </head>`)
  },
  writeBundle({ dir }) {
    const out = dir ?? path.resolve(import.meta.dirname, 'dist')
    const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
    for (const item of itemPages()) {
      fs.mkdirSync(path.join(out, item.path), { recursive: true })
      fs.writeFileSync(path.join(out, item.path, 'index.html'), itemPage(html, item))
    }
  },
  generateBundle() {
    if (!domain) return
    this.emitFile({ type: 'asset', fileName: 'CNAME', source: domain })
    // Search engines only read these at the root of a domain, so they only help with a custom domain.
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n` })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...PRODUCTS.map((p) => `${p.id}/`)].map((u) => `<url><loc>${siteUrl}${u}</loc></url>`).join('')}</urlset>\n` })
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
  test: { environment: 'jsdom', setupFiles: ['src/test/setup.ts'], restoreMocks: true },
})
