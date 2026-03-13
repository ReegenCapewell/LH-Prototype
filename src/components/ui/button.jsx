import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-blush hover:bg-blushDark text-charcoal shadow-md hover:shadow-lg hover:-translate-y-0.5",
        outline:
          "border border-blush text-charcoal hover:bg-blush",
        ghost:
          "hover:bg-blush/20 text-charcoal",
        link:
          "text-blushDark underline-offset-4 hover:underline p-0",
      },
      size: {
        default: "px-8 py-3",
        sm: "px-4 py-2.5 text-xs",
        lg: "px-10 py-4",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
