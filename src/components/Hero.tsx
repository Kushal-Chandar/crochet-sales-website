import { m, useReducedMotion, type Variants } from "framer-motion"
import { Button } from "@/components/ui/button"

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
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

// A one-pixel transparent image, shown in place of a hero photo that fails to load.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

// Round thumbnails (public/photos/hero-N.webp) ringed in the brand colours.
const SKEINS = [
  "var(--color-rose)",
  "var(--color-mustard)",
  "var(--color-sage)",
  "var(--color-indigo)",
  "var(--color-rose-deep)",
]

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-14 pb-14 sm:pt-28 sm:pb-24">
      {/* The heading, text and button are also written out in index.html so they show before
          JavaScript loads. Keep the two in sync. */}
      <div className="mx-auto max-w-3xl text-center">
        <h1
          className="font-serif text-[clamp(2rem,9vw,3rem)] leading-[1.12] text-ink sm:text-6xl sm:leading-[1.08] md:text-7xl"
        >
          handmade crochet
          <br />
          <span className="relative inline-block italic text-rose-deep">
            made with love,
            <m.svg
              viewBox="0 0 220 14"
              preserveAspectRatio="none"
              className="absolute -bottom-1 left-0 h-3 w-full text-rose-deep/70 sm:h-3.5"
              fill="none"
              aria-hidden="true"
            >
              <m.path
                d="M2 8 Q 24 1, 46 8 T 90 8 T 134 8 T 178 8 T 218 8"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 1.05, ease: "easeInOut" }}
              />
            </m.svg>
          </span>
          <br />
          one stitch at a time.
        </h1>
        <p className="mx-auto mt-7 max-w-md text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
          Accessories, home décor and gifts, made to order. Browse the catalogue,
          then send a WhatsApp message to make one yours.
        </p>
        <div className="mt-9">
          <Button asChild variant="primary">
            <a href="#catalogue">See the catalogue &darr;</a>
          </Button>
        </div>
      </div>

      <m.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto mt-14 flex max-w-lg items-center justify-center gap-3 sm:gap-5"
        aria-hidden="true"
      >
        {SKEINS.map((c, i) => (
          <m.span
            key={i}
            variants={skeinItem}
            whileHover={{ y: -6, rotate: -6 }}
            className="block h-14 w-14 sm:h-20 sm:w-20"
          >
            <img
              src={`${import.meta.env.BASE_URL}photos/hero-${i + 1}.webp`}
              alt=""
              width={240}
              height={240}
              // A missing photo leaves just the coloured ring rather than a broken-image icon.
              onError={(e) => (e.currentTarget.src = BLANK)}
              className={shouldReduceMotion ? "block h-full w-full rounded-full border-[3px] object-cover shadow-sm" : "skein-sway block h-full w-full rounded-full border-[3px] object-cover shadow-sm"}
              style={{ borderColor: c, animationDelay: `${1.3 + i * 0.25}s` }}
            />
          </m.span>
        ))}
      </m.div>
    </section>
  )
}
