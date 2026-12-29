import type { HTMLAttributes } from "react";
import { cx } from "class-variance-authority";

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
      className={cx("mx-auto w-full px-gutter", widths[width], className)}
      {...props}
    />
  );
}
