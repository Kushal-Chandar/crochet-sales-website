import { useEffect, useState } from "react"

// Opens the phone's own share sheet; where there isn't one, copies the link.
export function ShareButton({ name, url }: { name: string; url: string }) {
  const [note, setNote] = useState("")

  useEffect(() => {
    if (!note) return
    const timer = setTimeout(() => setNote(""), 2500)
    return () => clearTimeout(timer)
  }, [note])

  const share = async () => {
    if (navigator.share) {
      // Closing the share sheet without picking anything also lands in catch; nothing to do then.
      await navigator.share({ title: name, url }).catch(() => {})
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setNote("Link copied")
    } catch {
      setNote("Couldn't copy")
    }
  }

  return (
    <span className="relative shrink-0">
      <button
        type="button"
        onClick={share}
        aria-label={`Share ${name}`}
        className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink-soft transition-colors hover:border-rose-deep hover:text-rose-deep"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5H5v9h14v-9h-1" />
        </svg>
      </button>
      <span role="status" className={note ? "absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-linen-high" : "sr-only"}>
        {note}
      </span>
    </span>
  )
}
