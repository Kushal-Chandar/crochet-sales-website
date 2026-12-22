import { useEffect, useRef } from "react"
import { m } from "framer-motion"
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/shop"

export type FilterValue = CategoryId | "all"

export function CategoryFilters({
  value,
  onChange,
}: {
  value: FilterValue
  onChange: (v: FilterValue) => void
}) {
  const chips: { id: FilterValue; label: string; dot?: string }[] = [
    { id: "all", label: "All pieces" },
    // A category with no items yet gets no button, so nobody lands on an empty list.
    ...(Object.entries(CATEGORIES) as [CategoryId, (typeof CATEGORIES)[CategoryId]][])
      .filter(([id]) => PRODUCTS.some((p) => p.category === id))
      .map(
      ([id, c]) => ({ id, label: c.label, dot: c.accent })
    ),
  ]

  // On phones the row scrolls sideways; bring the chosen button to the middle.
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const r = row.current
    const on = r?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (r && on) r.scrollTo({ left: on.offsetLeft - (r.clientWidth - on.offsetWidth) / 2 })
  }, [value])

  return (
    <div ref={row} className="relative flex gap-1 overflow-x-auto px-6 py-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-2" role="group" aria-label="Filter by category">
      {chips.map((chip) => {
        const active = value === chip.id
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => onChange(chip.id)}
            aria-pressed={active}
            className="relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors sm:px-5"
          >
            {active && (
              <m.span
                layoutId="filter-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-ink"
              />
            )}
            <span
              className={`relative z-10 inline-flex items-center gap-2 ${
                active ? "text-linen-high" : "text-ink-soft hover:text-ink"
              }`}
            >
              {chip.dot && (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: chip.dot }}
                  aria-hidden="true"
                />
              )}
              {chip.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
