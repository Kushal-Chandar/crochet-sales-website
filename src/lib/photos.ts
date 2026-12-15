import { PHOTO_WIDTHS } from "../data/photo-widths.ts"

// Each photo has a full-size file (NAME.webp and NAME.avif) and, when worthwhile, smaller
// copies (NAME-480, NAME-800) made by scripts/photo-sizes.py. AVIF is about half the size of
// WebP; browsers without AVIF fall back to WebP. The browser picks the smallest copy that
// still looks sharp on the screen it is running on.
export function photoSet(file: string, base: string) {
  const stem = file.replace(/\.webp$/, "")
  const list = PHOTO_WIDTHS[file] ?? []
  const url = (w: number, ext: string) => `${base}photos/${stem}${w === list[list.length - 1] ? "" : `-${w}`}.${ext}`
  const set = (ext: string) => list.map((w) => `${url(w, ext)} ${w}w`).join(", ")
  return {
    src: `${base}photos/${file}`,
    srcSet: list.length > 1 ? set("webp") : undefined,
    avifSrc: `${base}photos/${stem}.avif`,
    avifSrcSet: list.length ? set("avif") : undefined,
  }
}

// How wide a card's photo is on screen. On phones this is deliberately a little under the
// real width, so a 3x phone takes the 800 px copy (about half the download) instead of
// the 1200 px one; the photo is still sharp, and the full-size one opens in the viewer.
export const CARD_SIZES = "(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 68vw"
