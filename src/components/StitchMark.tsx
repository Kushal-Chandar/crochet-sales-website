export function StitchMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 16" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 8 Q 9.5 1, 17 8 T 32 8 T 47 8 T 62 8 T 77 8 T 92 8 T 107 8 T 122 8 T 138 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
