import { useState } from "react"
import { Reveal } from "@/components/Reveal"
import { CategoryFilters, type FilterValue } from "@/components/CategoryFilters"
import { ProductGrid } from "@/components/ProductGrid"

export function Catalogue() {
  const [filter, setFilter] = useState<FilterValue>("all")

  return (
    <section id="catalogue" className="scroll-mt-16 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl italic text-ink">The Catalogue</h2>
          <p className="mt-3 text-ink-soft">
            Bags, bandhanvars, rakhi, flowers and more. Tap a colour to filter by kind.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <CategoryFilters value={filter} onChange={setFilter} />
        </Reveal>
        <ProductGrid filter={filter} />
      </div>
    </section>
  )
}
