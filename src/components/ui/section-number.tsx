import { cn } from "@/lib/utils";

type SectionNumberProps = {
  value: number | string;
  className?: string;
};

export function SectionNumber({ value, className }: SectionNumberProps) {
  const formattedValue =
    typeof value === "number" ? String(value).padStart(2, "0") : value;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-mono text-caption font-medium tracking-[0.12em] text-muted-foreground",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-10 bg-royal" />
      <span>{formattedValue}</span>
    </span>
  );
}
