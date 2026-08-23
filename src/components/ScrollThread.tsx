import { motion, useScroll, useSpring } from "framer-motion"

export function ScrollThread() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 300, damping: 40, mass: 0.2 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: progress }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left rounded-r-full bg-gradient-to-r from-rose to-rose-deep will-change-transform"
    />
  )
}
