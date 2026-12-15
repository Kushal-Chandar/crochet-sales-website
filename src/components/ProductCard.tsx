import { useState } from "react"
import { m } from "framer-motion"
import { CATEGORIES, PRODUCTS, waLink, type Product } from "@/data/shop"
import { StitchMark } from "@/components/StitchMark"
import { WhatsAppIcon } from "@/components/icons"
import { Lightbox } from "@/components/Lightbox"
import { CARD_SIZES, photoSet } from "@/lib/photos"

// Once any item has photos, every card takes the photo shape so rows stay even.
const TALL = PRODUCTS.some((p) => p.photos?.length)

const photoIndex = (strip: HTMLElement) => Math.round(strip.scrollLeft / strip.clientWidth)

const motion = (): ScrollBehavior =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"

function slide(strip: HTMLElement | null, by: number) {
  if (strip) strip.scrollBy({ left: by * strip.clientWidth, behavior: motion() })
}

function show(strip: HTMLElement | null, i: number, behavior: ScrollBehavior = motion()) {
  if (strip) strip.scrollTo({ left: i * strip.clientWidth, behavior })
}

// Small enough that the browser picks the 160 px copy for these.
const THUMB_SIZES = "48px"

const chevron = "absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-linen-high/90 text-ink opacity-0 shadow transition-opacity focus-visible:opacity-100 group-hover:opacity-100 md:grid"

// One photo: AVIF where the browser can show it, WebP otherwise. Nothing is requested until `load` is true.
// If the file can't be loaded it is hidden, so the yarn mark behind it shows instead of a broken-image icon.
function Photo({ file, alt, className, load, eager }: { file: string; alt: string; className: string; load: boolean; eager: boolean }) {
  const [failed, setFailed] = useState(false)
  if (!load || failed) return null
  const { src, srcSet, avifSrcSet } = photoSet(file, import.meta.env.BASE_URL)
  return (
    <picture className="contents">
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={CARD_SIZES} />}
      <img
        onError={() => setFailed(true)}
        src={src}
        srcSet={srcSet}
        sizes={CARD_SIZES}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  )
}

function YarnMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-white/60" aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" />
      <circle cx="32" cy="32" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="32" cy="32" r="4" fill="currentColor" />
    </svg>
  )
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const cat = CATEGORIES[product.category]
  const [viewing, setViewing] = useState<number | null>(null)
  const [strip, setStrip] = useState<HTMLDivElement | null>(null)
  // Only the first photo downloads up front. The rest of the strip waits until the card is seen or touched.
  const [seen, setSeen] = useState(false)
  const count = product.photos?.length ?? 0
  // Which photo the strip is showing, so the matching thumbnail is marked.
  const [active, setActive] = useState(0)

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      onViewportEnter={() => setSeen(true)}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-linen-high shadow-[0_1px_0_0_var(--color-linen-deep)]"
    >
      <div
        className={`scallop-edge relative flex items-center justify-center overflow-hidden ${TALL ? "aspect-[4/5]" : "h-44"}`}
        style={{ background: `linear-gradient(150deg, ${cat.accent}, ${cat.accentDeep})` }}
      >
        {product.photos?.length ? (
          <div
            ref={setStrip}
            // Focusable so keyboard users can scroll with the arrow keys and press Enter to enlarge.
            tabIndex={0}
            role="group"
            aria-label={`${product.name}, ${count > 1 ? `${count} photos` : "photo"}. Press Enter to enlarge.`}
            onClick={(e) => setViewing(photoIndex(e.currentTarget))}
            onScroll={(e) => setActive(photoIndex(e.currentTarget))}
            onPointerDown={() => setSeen(true)}
            onFocus={() => setSeen(true)}
            onKeyDown={(e) => e.key === "Enter" && setViewing(photoIndex(e.currentTarget))}
            className="absolute inset-0 flex cursor-zoom-in snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
          >
            {product.photos.map((file, i) => {
              const load = i === 0 || seen
              // The first photo of the first card is also preloaded in index.html, so it starts at once.
              const eager = index === 0 && i === 0
              return (
                // The whole piece stays visible; a blurred copy fills the spare space.
                <div key={file} className="relative grid h-full w-full shrink-0 snap-center place-items-center overflow-hidden">
                  <YarnMark />
                  <Photo file={file} alt="" load={load} eager={eager} className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl" />
                  <Photo file={file} alt={`${product.name}, photo ${i + 1} of ${product.photos!.length}`} load={load} eager={eager} className="absolute inset-0 h-full w-full object-contain" />
                </div>
              )
            })}
          </div>
        ) : (
          <>
            <div className="transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-110">
              <YarnMark />
            </div>
            <StitchMark className="absolute left-4 top-4 h-2 w-16 text-white/50" />
          </>
        )}
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => slide(strip, -1)} className={`${chevron} left-2`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" aria-label="Next photo" onClick={() => slide(strip, 1)} className={`${chevron} right-2`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </>
        )}
      </div>
      {viewing !== null && <Lightbox product={product} start={viewing} onClose={() => setViewing(null)} />}

      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-6">
        {count > 1 && (
          // Every photo of the piece at a glance. Tap (or hover with a mouse) to show it above; swiping still works too.
          <div role="group" aria-label={`Photos of ${product.name}`} className="-mx-1 -mt-2 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
            {product.photos!.map((file, i) => {
              const { src, srcSet, avifSrcSet } = photoSet(file, import.meta.env.BASE_URL)
              const on = i === active
              return (
                <button
                  key={file}
                  type="button"
                  aria-label={`Show photo ${i + 1} of ${count}`}
                  aria-pressed={on}
                  onClick={() => { setSeen(true); setActive(i); show(strip, i) }}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") { setSeen(true); setActive(i); show(strip, i, "auto") } }}
                  className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-linen-deep outline-offset-2 transition duration-200 ${on ? "opacity-100 ring-2 ring-offset-2 ring-offset-linen-high" : "opacity-60 hover:opacity-100"}`}
                  style={on ? { ["--tw-ring-color" as string]: cat.accentDeep } : undefined}
                >
                  {seen && (
                    <picture className="contents">
                      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={THUMB_SIZES} />}
                      <img src={src} srcSet={srcSet} sizes={THUMB_SIZES} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </picture>
                  )}
                </button>
              )
            })}
          </div>
        )}
        <div className="flex items-center justify-between gap-2 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cat.accent }} aria-hidden="true" />
            {cat.label}
          </span>
          <span>made to order</span>
        </div>

        <h3 className="font-serif text-lg italic leading-snug text-ink">{product.name}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{product.desc}</p>

        <div className="mt-auto border-t border-linen-deep pt-4">
          <a
            href={waLink(product.name)}
            target="_blank"
            rel="noopener"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/20 px-4 text-sm text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </m.article>
  )
}
