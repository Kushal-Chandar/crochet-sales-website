import { motion } from "framer-motion"
import { CATEGORIES, type CategoryId } from "@/data/shop"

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
    ...(Object.entries(CATEGORIES) as [CategoryId, (typeof CATEGORIES)[CategoryId]][]).map(
      ([id, c]) => ({ id, label: c.label, dot: c.accent })
    ),
  ]

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3" role="group" aria-label="Filter by category">
      {chips.map((chip) => {
        const active = value === chip.id
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => onChange(chip.id)}
            aria-pressed={active}
            className="relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors sm:px-5"
          >
            {active && (
              <motion.span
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
