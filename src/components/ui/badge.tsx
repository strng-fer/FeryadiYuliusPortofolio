import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-[4px] border px-2 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--rpg-focus)] focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)] font-semibold",
        secondary:
          "border-[var(--rpg-border)] bg-[var(--rpg-inset)] text-[var(--rpg-ink)]",
        outline:
          "border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)]",
        lavender:
          "border-[var(--rpg-lavender)]/40 bg-[var(--rpg-lavender-bg)] text-[var(--rpg-lavender)] font-semibold",
        emerald:
          "border-[var(--rpg-emerald)]/40 bg-[var(--rpg-emerald-bg)] text-[var(--rpg-emerald)] font-semibold",
        destructive:
          "border-[#9c212c] bg-[#9c212c] text-[#f2eadb] font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
