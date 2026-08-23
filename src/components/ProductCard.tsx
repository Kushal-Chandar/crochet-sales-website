import { motion } from "framer-motion"
import { CATEGORIES, waLink, igLink, fbLink, type Product } from "@/data/shop"
import { StitchMark } from "@/components/StitchMark"
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from "@/components/icons"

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
        className="scallop-edge relative flex h-44 items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(150deg, ${cat.accent}, ${cat.accentDeep})` }}
      >
        <div className="transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-110">
          <YarnMark />
        </div>
        <StitchMark className="absolute left-4 top-4 h-2 w-16 text-white/50" />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-6">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cat.accent }} aria-hidden="true" />
            {cat.label}
          </span>
          <span>{product.stock}</span>
        </div>

        <h3 className="font-serif text-lg italic leading-snug text-ink">{product.name}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{product.desc}</p>

        <div className="mt-auto flex items-center justify-between border-t border-linen-deep pt-4">
          <div className="flex flex-col">
            <span className="font-mono text-base text-ink">&#8377;{product.price}</span>
            <span className="text-[11px] text-ink-soft">{product.material}</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={waLink(product.name)}
              target="_blank"
              rel="noopener"
              aria-label={`Ask about ${product.name} on WhatsApp`}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={igLink}
              target="_blank"
              rel="noopener"
              aria-label={`See more like ${product.name} on Instagram`}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={fbLink}
              target="_blank"
              rel="noopener"
              aria-label={`See more like ${product.name} on Facebook`}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
