import { LazyMotion, MotionConfig } from "framer-motion"
import { reloadOnce } from "@/lib/reload-once"
import { SiteHeader } from "@/components/SiteHeader"
import { ScrollThread } from "@/components/ScrollThread"
import { Hero } from "@/components/Hero"
import { Maker } from "@/components/Maker"
import { Catalogue } from "@/components/Catalogue"
import { CustomCta } from "@/components/CustomCta"
import { SiteFooter } from "@/components/SiteFooter"

// The animation code loads after the first paint. If it can't load (usually an old copy of
// the page after a new publish), reload once; failing that, show everything without animation,
// since cards wait for it to fade in.
const loadMotion = () =>
  import("@/lib/motion-features")
    .then((mod) => mod.default)
    .catch((error: unknown) => {
      if (!reloadOnce()) document.documentElement.classList.add("no-motion")
      throw error
    })

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotion}>
      <div className="min-h-screen bg-linen text-ink">
        <a
          href="#catalogue"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-linen-high"
        >
          Skip to the catalogue
        </a>
        <ScrollThread />
        <SiteHeader />
        <main>
          <Hero />
          <Maker />
          <Catalogue />
          <CustomCta />
        </main>
        <SiteFooter />
      </div>
      </LazyMotion>
    </MotionConfig>
  )
}

export default App
