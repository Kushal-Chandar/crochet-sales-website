import { SHOP, waLink, igLink } from "@/data/shop"
import { WhatsAppIcon, InstagramIcon } from "@/components/icons"

export function SiteFooter() {
  return (
    <footer className="border-t border-linen-deep bg-linen-high/60 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <p className="font-serif italic text-ink">{SHOP.name}</p>
        <p className="text-sm text-ink-soft">{SHOP.closing}</p>
        <nav aria-label="Contact, footer" className="flex items-center gap-1 text-ink-soft">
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
    </footer>
  )
}
