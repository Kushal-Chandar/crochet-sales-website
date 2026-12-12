import { AnimatePresence, motion } from "framer-motion"
import { PRODUCTS } from "@/data/shop"
import { ProductCard } from "@/components/ProductCard"
import type { FilterValue } from "@/components/CategoryFilters"

export function ProductGrid({ filter }: { filter: FilterValue }) {
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <div>
      <div className="mt-4 h-5 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={filter}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
            className="text-sm text-ink-soft"
          >
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.div layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
