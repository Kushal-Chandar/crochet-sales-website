import { motion } from "framer-motion"
import { CATEGORIES, PRODUCTS, waLink, type Product } from "@/data/shop"
import { StitchMark } from "@/components/StitchMark"
import { WhatsAppIcon } from "@/components/icons"

// Once any item has photos, every card takes the photo shape so rows stay even.
const TALL = PRODUCTS.some((p) => p.photos?.length)

// Touch users swipe; a click moves mouse users to the next photo.
function showNext(strip: HTMLElement) {
  const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1
  strip.scrollTo({ left: atEnd ? 0 : strip.scrollLeft + strip.clientWidth, behavior: "smooth" })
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

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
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
            // Focusable so keyboard users can scroll through the photos with the arrow keys.
            tabIndex={product.photos.length > 1 ? 0 : undefined}
            role={product.photos.length > 1 ? "group" : undefined}
            aria-label={product.photos.length > 1 ? `${product.name} photos` : undefined}
            onClick={product.photos.length > 1 ? (e) => showNext(e.currentTarget) : undefined}
            className={`absolute inset-0 flex ${product.photos.length > 1 ? "cursor-pointer" : ""} snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]`}
          >
            {product.photos.map((file, i) => {
              const src = `${import.meta.env.BASE_URL}photos/${file}`
              return (
                // The whole piece stays visible; a blurred copy fills the spare space.
                <div key={file} className="relative h-full w-full shrink-0 snap-center overflow-hidden">
                  <img src={src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl" />
                  <img
                    src={src}
                    alt={`${product.name}, photo ${i + 1} of ${product.photos!.length}`}
                    loading="lazy"
                    className="relative h-full w-full object-contain"
                  />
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
        {(product.photos?.length ?? 0) > 1 && (
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs text-linen-high">
            {product.photos!.length} photos
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-6">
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
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/20 px-4 text-sm text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </motion.article>
  )
}
