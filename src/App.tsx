import { SiteHeader } from "@/components/SiteHeader"
import { ScrollThread } from "@/components/ScrollThread"
import { Hero } from "@/components/Hero"
import { Maker } from "@/components/Maker"
import { Catalogue } from "@/components/Catalogue"
import { CustomCta } from "@/components/CustomCta"
import { SiteFooter } from "@/components/SiteFooter"

function App() {
  return (
    <div className="min-h-screen bg-linen text-ink">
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
  )
}

export default App
