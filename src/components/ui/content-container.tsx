import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContentContainerProps = HTMLAttributes<HTMLDivElement> & {
  width?: "site" | "wide" | "narrow";
};

const widths = {
  site: "max-w-site",
  wide: "max-w-wide",
  narrow: "max-w-narrow",
};

export function ContentContainer({
  width = "site",
  className,
  ...props
}: ContentContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-gutter", widths[width], className)}
      {...props}
    />
  );
}
