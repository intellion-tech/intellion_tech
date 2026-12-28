import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent font-heading text-sm font-medium tracking-[-0.01em] transition-[color,background-color,border-color,box-shadow,transform] duration-base ease-standard focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        partnership:
          "bg-sunrise text-ocean hover:bg-amber active:bg-sunrise",
        primary:
          "bg-royal text-cloud hover:bg-[color-mix(in_srgb,var(--royal)_88%,var(--ocean))]",
        default:
          "bg-royal text-cloud hover:bg-[color-mix(in_srgb,var(--royal)_88%,var(--ocean))]",
        secondary:
          "border-border-strong bg-transparent text-foreground hover:border-ring hover:bg-accent aria-expanded:border-royal aria-expanded:bg-royal/10",
        outline:
          "border-border-strong bg-transparent text-foreground hover:border-ring hover:bg-accent",
        ghost:
          "text-foreground hover:bg-ice/10 aria-expanded:bg-ice/10",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:outline-destructive",
        link: "px-0 text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        xs: "min-h-8 gap-1.5 px-3 py-1.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "min-h-9 px-4 py-2 text-[0.8125rem]",
        lg: "min-h-13 px-6 py-3 text-base [&_svg:not([class*='size-'])]:size-5",
        icon: "size-11 min-h-11 p-0",
        "icon-xs": "size-8 min-h-8 p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9 min-h-9 p-0",
        "icon-lg": "size-12 min-h-12 p-0 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
