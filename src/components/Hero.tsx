import { motion, type Variants } from "framer-motion"
import { Button } from "@/components/ui/button"

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const skeinItem: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -20 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] },
  },
}

const SKEINS = [
  "var(--color-rose)",
  "var(--color-mustard)",
  "var(--color-sage)",
  "var(--color-indigo)",
  "var(--color-rose-deep)",
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-3xl text-center"
      >
        <motion.p variants={item} className="font-mono text-xs uppercase tracking-[0.2em] text-rose-deep">
          made to order &middot; shared with you
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-6 font-serif text-5xl leading-[1.08] text-ink sm:text-6xl md:text-7xl"
        >
          hand crocheted
          <br />
          <em className="italic text-rose-deep">for the people</em>
          <br />
          you love.
        </motion.h1>
        <motion.p variants={item} className="mx-auto mt-7 max-w-md text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
          Looped, knotted, and woven by hand &mdash; in cotton, jute, and chunky wool.
          Browse the catalogue, then send a message to make one yours.
        </motion.p>
        <motion.div variants={item} className="mt-9">
          <Button asChild variant="primary">
            <a href="#catalogue">See the catalogue &darr;</a>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto mt-16 flex max-w-md items-center justify-center gap-4"
        aria-hidden="true"
      >
        {SKEINS.map((c, i) => (
          <motion.span
            key={i}
            variants={skeinItem}
            whileHover={{ y: -6, rotate: -6 }}
            className="h-9 w-9 rounded-full shadow-sm sm:h-11 sm:w-11"
            style={{ backgroundColor: c }}
          />
        ))}
      </motion.div>
    </section>
  )
}
