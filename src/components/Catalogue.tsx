import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/Reveal"
import { CategoryFilters, type FilterValue } from "@/components/CategoryFilters"
import { ProductGrid } from "@/components/ProductGrid"
import { readAddress } from "@/lib/links"

export function Catalogue() {
  const [target, setTarget] = useState(() => readAddress(window.location))
  const [filter, setFilter] = useState<FilterValue>(target && "category" in target ? target.category : "all")
  const results = useRef<HTMLDivElement>(null)

  // Follow a shared link typed or tapped while the page is already open.
  useEffect(() => {
    const follow = () => {
      const next = readAddress(window.location)
      if (!next) return
      setTarget(next)
      setFilter("category" in next ? next.category : "all")
    }
    window.addEventListener("hashchange", follow)
    return () => window.removeEventListener("hashchange", follow)
  }, [])

  // The browser can't jump to these places by itself, as the page is drawn after it loads.
  useEffect(() => {
    if (!target) return
    const place = "category" in target ? results.current : document.getElementById(`item-${target.item}`)
    place?.scrollIntoView({ block: "start", behavior: "instant" })
  }, [target])

  const choose = (value: FilterValue) => {
    setFilter(value)
    // Keep the address in step so it can be copied, without adding a Back step for each tap.
    // Goes back to the main page's address if this was one piece's page.
    const page = import.meta.env.BASE_URL + window.location.search
    window.history.replaceState(window.history.state, "", value === "all" ? page : `${page}#${value}`)
    // Part-way down the list, start the new list from its top.
    const top = results.current
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: "start", behavior: "instant" })
  }

  return (
    <section id="catalogue" className="scroll-mt-16 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl italic text-ink">The Catalogue</h2>
          <p className="mt-3 text-ink-soft">
            Bags, bandhanvars, rakhi, flowers and more. Pick a category to see just those.
          </p>
        </Reveal>
        {/* Stays under the header while scrolling, except on very short screens (a phone on its side). */}
        <div className="z-30 -mx-6 mt-8 bg-linen/95 py-1 backdrop-blur-sm [@media(min-height:30rem)]:sticky [@media(min-height:30rem)]:top-[61px]">
          <CategoryFilters value={filter} onChange={choose} />
        </div>
        <div ref={results} className="scroll-mt-32">
          <ProductGrid filter={filter} target={target && "item" in target ? target : null} />
        </div>
      </div>
    </section>
  )
}
