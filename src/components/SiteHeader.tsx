import { motion } from "framer-motion"
import { SHOP, waLink, igLink, fbLink } from "@/data/shop"

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-linen-deep/80 bg-linen/85 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-serif text-xl italic tracking-tight text-ink"
        >
          {SHOP.name.split(" & ")[0]}
          <span className="mx-1.5 not-italic text-rose-deep">&amp;</span>
          {SHOP.name.split(" & ")[1]}
        </a>
        <nav aria-label="Contact links" className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
          <a className="transition-colors hover:text-rose-deep" href={waLink()} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a className="transition-colors hover:text-rose-deep" href={igLink} target="_blank" rel="noopener">
            Instagram
          </a>
          <a className="transition-colors hover:text-rose-deep" href={fbLink} target="_blank" rel="noopener">
            Facebook
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
