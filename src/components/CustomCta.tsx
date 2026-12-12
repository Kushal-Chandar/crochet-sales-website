import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { waLink, igLink } from "@/data/shop"

export function CustomCta() {
  return (
    <section className="px-6 py-20">
      <Reveal className="mx-auto max-w-lg text-center">
        <h2 className="font-serif text-3xl italic text-ink">Don't see what you're after?</h2>
        <p className="mt-4 text-ink-soft">
          Custom colours, sizes, and made-up-on-the-spot ideas are welcome.
          Every piece is made to order, and delivery is charged separately.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="primary">
            <a href={waLink()} target="_blank" rel="noopener">
              Message on WhatsApp
            </a>
          </Button>
          {igLink && (
            <Button asChild variant="outline">
              <a href={igLink} target="_blank" rel="noopener">
                Follow on Instagram
              </a>
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  )
}
