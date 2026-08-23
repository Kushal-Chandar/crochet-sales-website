import { AnimatePresence, motion } from "framer-motion"
import { PRODUCTS } from "@/data/shop"
import { ProductCard } from "@/components/ProductCard"
import type { FilterValue } from "@/components/CategoryFilters"

export function ProductGrid({ filter }: { filter: FilterValue }) {
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
