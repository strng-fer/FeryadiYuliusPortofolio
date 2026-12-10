import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs sm:text-sm font-semibold tracking-normal transition-all active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)] border border-[var(--rpg-gold-fill)] shadow-sm hover:opacity-90 active:translate-y-px",
        emerald:
          "bg-[var(--rpg-emerald)] text-[var(--rpg-emerald-ink)] border border-[var(--rpg-emerald)] hover:brightness-110 active:translate-y-px",
        outline:
          "bg-[var(--rpg-surface)] text-[var(--rpg-ink)] border border-[var(--rpg-border-hi)] shadow-sm hover:bg-[var(--rpg-inset)]",
        secondary:
          "bg-[var(--rpg-inset)] text-[var(--rpg-ink)] border border-[var(--rpg-border)] hover:border-[var(--rpg-border-hi)]",
        ghost:
          "border border-transparent text-[var(--rpg-ink)] hover:bg-[var(--rpg-inset)]",
        destructive:
          "bg-[#be123c] text-[#ffffff] border border-[#be123c] hover:bg-[#9f1239]",
        link: "text-[var(--rpg-gold)] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[44px] sm:min-h-[38px] px-4 py-2",
        sm: "min-h-[44px] sm:min-h-[34px] rounded-lg px-3 py-1.5 text-xs",
        lg: "min-h-[44px] sm:min-h-[42px] rounded-lg px-5 py-2.5 text-sm",
        icon: "h-11 w-11 sm:h-9 sm:w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
