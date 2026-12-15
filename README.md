# Archana's Bauble Knots

Made-to-order crochet catalogue. No prices or cart; enquiries go to WhatsApp and delivery is charged separately.

## Run

    npm ci
    npm run dev
    npm run build
    npm run lint

## Update

- Items, categories, WhatsApp number, Instagram handle: `src/data/shop.ts`
- Photos: put web-sized `.webp` files in `public/photos/` (1200 px on the long side), then list their names in `photos` on the item

## Brand files (in `public/`)

- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`: the yarn-ball icon in browser tabs and on phone home screens
- `share.jpg`: the 1200 x 630 picture shown when the link is pasted into WhatsApp and similar apps. Some apps keep an old copy for a while.
- `manifest.webmanifest`: name and icons for "Add to home screen"
- `404.html` (in the project root): the page shown for addresses that don't exist

## Deploy

A push to `master` publishes to GitHub Pages.

For a custom domain, set `domain` in `vite.config.ts`, then also enter it under
the repository's Settings > Pages and point the domain's DNS at GitHub.
