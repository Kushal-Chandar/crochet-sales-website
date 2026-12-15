import { Component, type ReactNode } from "react"
import { SHOP, waLink, igLink } from "@/data/shop"

// If something in the page breaks while it runs, show a plain page with the ways to get in
// touch instead of a blank screen. Uses plain styles only, in case the cause was a component.
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error(error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="grid min-h-screen place-items-center bg-linen px-6 text-center text-ink">
        <div className="max-w-md">
          <p className="font-serif text-2xl italic">{SHOP.name}</p>
          <h1 className="mt-6 font-serif text-3xl">The catalogue didn't load properly.</h1>
          <p className="mt-4 text-ink-soft">
            Reloading the page usually fixes it. You can also message us on WhatsApp and we'll send photos of what you're after.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-11 rounded-full bg-ink px-7 text-sm text-linen-high"
            >
              Reload the page
            </button>
            <a href={waLink()} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-ink/70 px-7 text-sm text-ink">
              Message on WhatsApp
            </a>
          </div>
          {igLink && (
            <p className="mt-6 text-sm text-ink-soft">
              Or see recent pieces on <a href={igLink} target="_blank" rel="noopener" className="underline underline-offset-4">Instagram</a>.
            </p>
          )}
        </div>
      </main>
    )
  }
}
