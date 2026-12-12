import { Reveal } from "@/components/Reveal"
import { StitchDivider } from "@/components/StitchDivider"

export function Maker() {
  return (
    <section className="bg-linen-high/60 px-6 py-14">
      <StitchDivider className="mb-10" />
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
          Each piece is crocheted by hand when you order it, so give the hook a
          few days to catch up. Delivery is charged separately.
        </p>
      </Reveal>
      <StitchDivider className="mt-10" />
    </section>
  )
}
