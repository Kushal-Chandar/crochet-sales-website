import { motion } from "framer-motion"
import { SHOP, waLink, igLink } from "@/data/shop"
import { WhatsAppIcon, InstagramIcon } from "@/components/icons"

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-linen-deep/80 bg-linen/85 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
        <a
          href="#top"
          className="group relative py-2 font-serif text-lg sm:text-xl italic tracking-tight text-ink"
        >
          {SHOP.name}
          <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-rose-deep transition-transform duration-300 ease-out group-hover:scale-x-100" />
        </a>
        <nav aria-label="Contact links" className="-mr-3 flex items-center gap-1 text-ink-soft">
          <a className="grid h-11 w-11 place-items-center transition-colors hover:text-rose-deep" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          {igLink && (
            <a className="grid h-11 w-11 place-items-center transition-colors hover:text-rose-deep" href={igLink} target="_blank" rel="noopener" aria-label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </a>
          )}
        </nav>
      </div>
    </motion.header>
  )
}
