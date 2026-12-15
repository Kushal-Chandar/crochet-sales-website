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

## Deploy

A push to `master` publishes to GitHub Pages.

For a custom domain, set `domain` in `vite.config.ts`, then also enter it under
the repository's Settings > Pages and point the domain's DNS at GitHub.
