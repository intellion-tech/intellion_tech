import type { ComponentProps } from "react";
import Link from "@/components/ui/site-link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentProps<typeof Link>;

export function TextLink({ className, children, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/link relative inline-flex min-h-11 items-center gap-2 border-b border-border-strong py-2 font-heading text-sm font-medium text-foreground transition-colors duration-base after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-royal after:transition-transform after:duration-base hover:after:scale-x-100 focus-visible:after:scale-x-100",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 text-royal transition-transform duration-base ease-standard group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1"
      />
    </Link>
  );
}
