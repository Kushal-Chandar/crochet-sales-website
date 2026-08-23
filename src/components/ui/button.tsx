import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono text-[13px] tracking-wide uppercase transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-linen-high hover:bg-rose-deep px-7 py-3.5 shadow-[0_4px_0_0_var(--color-ink-soft)] hover:shadow-[0_2px_0_0_var(--color-rose-deep)] hover:translate-y-[2px]",
        outline:
          "border border-ink/70 text-ink hover:bg-ink hover:text-linen-high px-7 py-3.5",
        link: "text-ink underline-offset-4 hover:underline px-0 py-0 normal-case font-sans text-sm tracking-normal",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp className={cn(buttonVariants({ variant, className }))} {...props} />
  )
}

export { Button, buttonVariants }
