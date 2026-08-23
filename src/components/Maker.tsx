import { Reveal } from "@/components/Reveal"
import { StitchDivider } from "@/components/StitchDivider"

export function Maker() {
  return (
    <section className="bg-linen-high/60 px-6 py-14">
      <StitchDivider className="mb-10" />
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
          "I crochet and weave at home, in small batches, mixing cotton, jute, and
          wool depending on what a piece asks for. Nothing here is mass produced.
          Give the hook, or the loom, a few days to catch up with your order."
        </p>
      </Reveal>
      <StitchDivider className="mt-10" />
    </section>
  )
}
