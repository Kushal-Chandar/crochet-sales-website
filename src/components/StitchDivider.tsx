import { motion } from "framer-motion"

export function StitchDivider({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 320 14" className="mx-auto h-3.5 w-44 text-ink-soft/45">
        <motion.path
          d="M2 7 Q 22 -3, 42 7 T 82 7 T 122 7 T 162 7 T 202 7 T 242 7 T 282 7 T 318 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
    </div>
  )
}
