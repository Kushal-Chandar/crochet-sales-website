import { useEffect, useState } from "react"
import { m } from "framer-motion"
import { CATEGORIES, PRODUCTS, waLink, type Product } from "@/data/shop"
import { StitchMark } from "@/components/StitchMark"
import { WhatsAppIcon } from "@/components/icons"
import { Lightbox } from "@/components/Lightbox"
import { ShareButton } from "@/components/ShareButton"
import { addViewerToHistory, itemUrl } from "@/lib/links"
import { CARD_SIZES, photoSet } from "@/lib/photos"
import { useRetry } from "@/lib/use-retry"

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
// If the file can't be loaded, even after trying again, it is hidden, so the yarn mark behind it shows instead of a broken-image icon.
function Photo({ file, alt, className, load, eager = false, sizes = CARD_SIZES }: { file: string; alt: string; className: string; load: boolean; eager?: boolean; sizes?: string }) {
  const { attempt, waiting, onError } = useRetry()
  if (!load || waiting) return null
  const { src, srcSet, avifSrcSet } = photoSet(file, import.meta.env.BASE_URL)
  return (
    <picture key={attempt} className="contents">
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
      <img
        onError={onError}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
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

// Size, colours and so on, for whichever of them are filled in for this item in shop.ts.
function Details({ product }: { product: Product }) {
  const rows = [
    ["Size", product.size],
    ["Colours", product.colours],
    ["Ready in", product.makingTime],
    ["Price", product.priceFrom && `from ₹${product.priceFrom.toLocaleString("en-IN")}`],
  ].filter(([, value]) => value)
  if (!rows.length) return null
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-ink-soft">{label}</dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ProductCard({ product, index, target = null }: { product: Product; index: number; target?: { photo: number } | null }) {
  const cat = CATEGORIES[product.category]
  const [viewing, setViewing] = useState<number | null>(null)
  const [strip, setStrip] = useState<HTMLDivElement | null>(null)
  // Only the first photo downloads up front. The rest of the strip waits until the card is seen or touched.
  const [touched, setSeen] = useState(false)
  const seen = touched || target !== null
  const count = product.photos?.length ?? 0
  // Which photo the strip is showing, so the matching thumbnail is marked.
  const [active, setActive] = useState(target?.photo ?? 0)

  // A shared link to this piece: show the photo it names (scrolling the strip marks its thumbnail).
  useEffect(() => {
    if (target) show(strip, target.photo, "instant")
  }, [target, strip])

  const enlarge = (i: number) => {
    addViewerToHistory()
    setViewing(i)
  }

  return (
    <m.article
      id={`item-${product.id}`}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      onViewportEnter={() => setSeen(true)}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group flex scroll-mt-36 flex-col overflow-hidden rounded-2xl bg-linen-high shadow-[0_1px_0_0_var(--color-linen-deep)]"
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
            onClick={(e) => enlarge(photoIndex(e.currentTarget))}
            onScroll={(e) => setActive(photoIndex(e.currentTarget))}
            onPointerDown={() => setSeen(true)}
            onFocus={() => setSeen(true)}
            onKeyDown={(e) => e.key === "Enter" && enlarge(photoIndex(e.currentTarget))}
            className="absolute inset-0 flex cursor-zoom-in snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
          >
            {product.photos.map((file, i) => {
              const load = i === 0 || seen
              // The first photo of the first card is also preloaded in index.html, so it starts at once.
              const eager = index === 0 && i === 0
              return (
                // Every photo is made 4:5 like the card, so it fills the card edge to edge.
                <div key={file} className="relative grid h-full w-full shrink-0 snap-center place-items-center overflow-hidden">
                  <YarnMark />
                  <Photo file={file} alt={`${product.name}, photo ${i + 1} of ${product.photos!.length}`} load={load} eager={eager} className="absolute inset-0 h-full w-full object-cover" />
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
                  <Photo file={file} alt="" load={seen} sizes={THUMB_SIZES} className="h-full w-full object-cover" />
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
        <Details product={product} />

        <div className="mt-auto flex gap-2 border-t border-linen-deep pt-4">
          <a
            href={waLink(product.name, { url: itemUrl(product.id, active), photo: active, count })}
            target="_blank"
            rel="noopener"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-4 text-sm text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
          <ShareButton name={product.name} url={itemUrl(product.id, active)} />
        </div>
      </div>
    </m.article>
  )
}
