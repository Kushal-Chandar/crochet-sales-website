import { SHOP, waLink, igLink } from "@/data/shop"
import { WhatsAppIcon, InstagramIcon } from "@/components/icons"

export function SiteFooter() {
  return (
    <footer className="border-t border-linen-deep bg-linen-high/60 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <p className="font-serif italic text-ink">{SHOP.name}</p>
        <p className="text-sm text-ink-soft">{SHOP.closing}</p>
        <nav aria-label="Contact links" className="flex items-center gap-4 text-ink-soft">
          <a className="transition-colors hover:text-rose-deep" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
          {igLink && (
            <a className="transition-colors hover:text-rose-deep" href={igLink} target="_blank" rel="noopener" aria-label="Instagram">
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
          )}
        </nav>
      </div>
    </footer>
  )
}
