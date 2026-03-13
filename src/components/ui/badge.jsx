import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full text-xs font-semibold tracking-widest uppercase px-3 py-1",
  {
    variants: {
      variant: {
        default: "bg-blush/30 text-charcoal",
        blush: "bg-blush text-charcoal",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
