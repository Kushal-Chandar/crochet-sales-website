import { Reveal } from "@/components/Reveal"
import { StitchMark } from "@/components/StitchMark"

export function Maker() {
  return (
    <section className="border-y border-linen-deep bg-linen-high/60 px-6 py-14">
      <Reveal className="mx-auto max-w-xl text-center">
        <StitchMark className="mx-auto mb-6 h-3 w-24 text-ink-soft/50" />
        <p className="font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
          "I crochet and weave at home, in small batches, mixing cotton, jute, and
          wool depending on what a piece asks for. Nothing here is mass produced
          &mdash; give the hook, or the loom, a few days to catch up with your order."
        </p>
      </Reveal>
    </section>
  )
}
