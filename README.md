# Archana's Bauble Knots

Made-to-order crochet catalogue. No cart; enquiries go to WhatsApp and delivery is charged separately.

## Run

    npm ci
    npm run dev
    npm run build
    npm run lint
    npm test           # quick checks of the catalogue, filters, photo viewer and error page

## Update

- Items, categories, WhatsApp number, Instagram handle: `src/data/shop.ts`
- Optional details per item, shown on its card only when filled in: `size`, `colours`, `makingTime`, and `priceFrom` (rupees, shown as "from ₹450").
- Links to share: `#bags` (any category id) opens that category, `rakhi/` goes to one piece and `rakhi/2/` to its second photo.
  Every piece and photo gets its own small page when the site is built, so WhatsApp shows that photo as the preview.
  Changing an item's `id` breaks links already shared to it.
- Photos: put a web-sized `.webp` (1200 px wide, quality about 80) in `public/photos/`, list its name in `photos` on the item, then run
  `uv run --with pillow python scripts/photo-sizes.py`. That makes the link preview pictures (`public/photos/share/`), the smaller phone copies and the AVIF copies (about half the download) and updates
  `src/data/photo-widths.ts`. Commit all of them. If the original full-size photo is in `originals/` with the same file name, the copies are made from it.
- `npm run build` (and so the publish) stops with a plain list of problems if `shop.ts` has a mistake: a misspelt
  photo name, a photo without its copies, two items with the same id, or a malformed WhatsApp number.

## Brand files (in `public/`)

- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`: the yarn-ball icon in browser tabs and on phone home screens
- `share.jpg`: the 1200 x 630 picture shown when the link is pasted into WhatsApp and similar apps. Some apps keep an old copy for a while.
- `manifest.webmanifest`: name and icons for "Add to home screen"
- `404.html` (in the project root): the page shown for addresses that don't exist

## Deploy

A push to `master` publishes to GitHub Pages.

For a custom domain, set `domain` in `vite.config.ts`, then also enter it under
the repository's Settings > Pages and point the domain's DNS at GitHub.
