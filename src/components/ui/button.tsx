import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 border border-transparent bg-clip-padding font-sans text-[15px] font-semibold whitespace-nowrap transition-colors outline-none select-none chamfer-sm focus-visible:outline-3 focus-visible:outline-[var(--sky-deep)] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--cobalt)] text-white hover:bg-[var(--cobalt-hover)]",
        plate:
          "border-[var(--seam-cool)] bg-[var(--panel)] text-[var(--navy)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]",
        navy:
          "bg-[var(--navy)] text-[#F8FAFC] hover:bg-[var(--navy-2)] hover:text-[var(--sky)]",
        sky:
          "bg-[var(--sky)] text-[var(--navy)] hover:bg-[#7DD3FC]",
        "outline-light":
          "border-[rgba(203,213,225,0.45)] bg-transparent text-[#F8FAFC] hover:border-[var(--sky)] hover:text-[var(--sky)]",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        ghost:
          "hover:bg-[#E7EDF6] hover:text-[var(--cobalt)]",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[50px] px-[26px] py-[13px]",
        sm: "min-h-[44px] px-5 py-2.5 text-sm",
        lg: "min-h-[58px] px-6 py-3.5 text-base",
        icon: "size-[46px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
