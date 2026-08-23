import { SHOP, waLink, igLink, fbLink } from "@/data/shop"

export function SiteFooter() {
  return (
    <footer className="border-t border-linen-deep bg-linen-high/60 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <p className="font-serif italic text-ink">{SHOP.name}</p>
        <p className="text-sm text-ink-soft">Made by hand. Shared with you.</p>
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
    </footer>
  )
}
