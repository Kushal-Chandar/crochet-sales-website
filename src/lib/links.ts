import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/shop"

// Addresses people can share: #bags shows one category, rakhi/ goes to one piece, and
// rakhi/2/ goes to that piece with its second photo showing. Pieces have a page each (made by
// vite.config.ts) so that WhatsApp can show the right picture; it never sees what follows a #.
// The first links shared looked like #item-rakhi/2, and still work.
export type Target = { category: CategoryId } | { item: string; photo: number }

export function readHash(hash: string): Target | null {
  const name = hash.replace(/^#/, "")
  if (Object.hasOwn(CATEGORIES, name)) return { category: name as CategoryId }
  const [, id, n] = /^(?:item-)?([^/]+)(?:\/(\d+))?$/.exec(name) ?? []
  const product = PRODUCTS.find((p) => p.id === id)
  if (!product) return null
  const last = Math.max(0, (product.photos?.length ?? 0) - 1)
  return { item: product.id, photo: Math.min(last, Math.max(0, Number(n ?? 1) - 1)) }
}

// Where the address points: what follows the # if there is anything, otherwise the page itself.
export function readAddress({ hash, pathname }: { hash: string; pathname: string }): Target | null {
  if (hash) return readHash(hash)
  const path = pathname.startsWith(import.meta.env.BASE_URL) ? pathname.slice(import.meta.env.BASE_URL.length) : ""
  const target = readHash(path.replace(/\/$/, ""))
  return target && "item" in target ? target : null
}

// `photo` counts from 0; the address counts from 1, like the photo numbers people see.
export function itemUrl(id: string, photo = 0) {
  return new URL(`${import.meta.env.BASE_URL}${id}/${photo > 0 ? `${photo + 1}/` : ""}`, window.location.origin).href
}

// Marks the browser-history entry made when the photo viewer opens, so Back closes the
// viewer instead of leaving the site.
export const viewerIsOpenInHistory = () => Boolean((window.history.state as { viewer?: boolean } | null)?.viewer)
export const addViewerToHistory = () => window.history.pushState({ viewer: true }, "")
