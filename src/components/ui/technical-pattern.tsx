import { cn } from "@/lib/utils";

type TechnicalPatternProps = {
  variant?: "grid" | "columns" | "ticks";
  className?: string;
};

export function TechnicalPattern({
  variant = "grid",
  className,
}: TechnicalPatternProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("technical-pattern", `technical-${variant}`, className)}
    />
  );
}
