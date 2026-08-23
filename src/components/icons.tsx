type IconProps = { className?: string }

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.4 17.6 4.5 21l3.5-1.85A8.4 8.4 0 1 0 4.6 15.5" />
      <path d="M8.7 8.6c.15-.5.65-.5 1-.5.3 0 .5.1.6.35l.55 1.35c.1.25.05.5-.1.7l-.4.55c-.15.2-.1.4 0 .55.4.65 1.55 1.75 2.2 2.1.2.1.4.15.55-.05l.5-.45c.2-.15.45-.2.7-.1l1.3.6c.25.1.35.3.3.55-.15.9-.95 1.35-1.7 1.35-1.65 0-4.65-2.15-5.15-5.6-.1-.6 0-1.05.15-1.4Z" />
    </svg>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.1" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.5 21v-7.2h2.4l.4-2.8h-2.8V9.1c0-.8.2-1.35 1.4-1.35h1.5V5.2c-.25-.04-1.1-.1-2.1-.1-2.1 0-3.5 1.25-3.5 3.55v2.35H9.4v2.8h2.4V21" />
    </svg>
  )
}
