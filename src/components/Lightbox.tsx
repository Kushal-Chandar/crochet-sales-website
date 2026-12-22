import { useEffect, useRef, useState } from "react"
import { photoSet } from "@/lib/photos"
import { itemUrl, viewerIsOpenInHistory } from "@/lib/links"
import { useRetry } from "@/lib/use-retry"
import { waLink, type Product } from "@/data/shop"
import { WhatsAppIcon } from "@/components/icons"

const arrow = "grid h-11 w-11 place-items-center rounded-full bg-linen-high/90 text-ink shadow transition-colors hover:bg-white focus-visible:bg-white"

// One full-size photo. Only the one that was tapped loads at once; the others load as they
// come into view, so opening an item doesn't download all of its photos on mobile data.
function ViewerPhoto({ file, alt, eager }: { file: string; alt: string; eager: boolean }) {
  const { attempt, waiting, failed, onError } = useRetry()
  if (failed) return <p className="px-6 text-center text-sm opacity-80">This photo couldn't be loaded. Please try again later.</p>
  if (waiting) return null
  const { src, avifSrc } = photoSet(file, import.meta.env.BASE_URL)
  return (
    <picture key={attempt} className="contents">
      {avifSrc && <source type="image/avif" srcSet={avifSrc} />}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={onError}
        className="max-h-full max-w-full rounded-lg object-contain"
      />
    </picture>
  )
}

// Full-screen photo viewer. Uses the browser's own <dialog>, which traps focus,
// closes on Esc and puts the rest of the page out of reach for screen readers.
export function Lightbox({ product, start, onClose }: { product: Product; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const photos = product.photos ?? []
  const [current, setCurrent] = useState(start)

  useEffect(() => {
    const d = dialog.current
    if (d && !d.open) d.showModal()
    const s = strip.current
    if (s) s.scrollTo({ left: start * s.clientWidth, behavior: "instant" })
    // Keep the page behind from scrolling while the viewer is open.
    const before = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = before
    }
  }, [start])

  // The phone's Back button closes the viewer (opening it added a step to the history).
  useEffect(() => {
    const back = () => dialog.current?.close()
    window.addEventListener("popstate", back)
    return () => window.removeEventListener("popstate", back)
  }, [])

  const closed = () => {
    onClose()
    // Closed with the X, Esc or a tap outside: take that extra step out again.
    if (viewerIsOpenInHistory()) window.history.back()
  }

  const go = (to: number) => {
    const s = strip.current
    if (s) s.scrollTo({ left: Math.max(0, Math.min(photos.length - 1, to)) * s.clientWidth, behavior: "smooth" })
  }

  return (
    <dialog
      ref={dialog}
      aria-label={`${product.name} photos`}
      onClose={closed}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(current + 1)
        if (e.key === "ArrowLeft") go(current - 1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-linen-high backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="min-w-0 truncate font-serif text-lg italic">
            {product.name}
            {photos.length > 1 && <span className="ml-3 font-sans text-sm not-italic opacity-70">{current + 1} / {photos.length}</span>}
          </p>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photos" className={arrow}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={strip}
            tabIndex={0}
            role="group"
            aria-label="Photos. Use the left and right arrow keys to move between them."
            onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
          >
            {photos.map((file, i) => (
              // Tapping the dark space around a photo closes the viewer, like most photo viewers.
              <div
                key={file}
                onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
                className="flex h-full w-full shrink-0 snap-center items-center justify-center px-2 sm:px-16"
              >
                <ViewerPhoto file={file} alt={`${product.name}, photo ${i + 1} of ${photos.length}`} eager={i === start} />
              </div>
            ))}
          </div>
          {photos.length > 1 && (
            <>
              <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous photo" className={`${arrow} absolute left-3 top-1/2 hidden -translate-y-1/2 disabled:opacity-30 sm:grid`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" onClick={() => go(current + 1)} disabled={current === photos.length - 1} aria-label="Next photo" className={`${arrow} absolute right-3 top-1/2 hidden -translate-y-1/2 disabled:opacity-30 sm:grid`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </>
          )}
        </div>

        <div className="flex justify-center px-4 py-4">
          <a
            href={waLink(product.name, { url: itemUrl(product.id, current), photo: current, count: photos.length })}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-linen-high px-6 text-sm text-ink transition-colors hover:bg-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </dialog>
  )
}
