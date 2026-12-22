import { AnimatePresence, m } from "framer-motion"
import { PRODUCTS } from "@/data/shop"
import { ProductCard } from "@/components/ProductCard"
import type { FilterValue } from "@/components/CategoryFilters"

export function ProductGrid({ filter, target }: { filter: FilterValue; target: { item: string; photo: number } | null }) {
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <div>
      <div className="mt-4 h-5 text-center">
        <AnimatePresence mode="wait">
          <m.p
            key={filter}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
            className="text-sm text-ink-soft"
          >
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          </m.p>
        </AnimatePresence>
      </div>

      <m.div layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} target={target?.item === product.id ? target : null} />
          ))}
        </AnimatePresence>
      </m.div>
    </div>
  )
}
