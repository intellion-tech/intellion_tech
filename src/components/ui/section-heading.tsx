import type { ReactNode } from "react";
import { SectionNumber } from "@/components/ui/section-number";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  number?: number | string;
  id?: string;
  className?: string;
};

export function SectionHeading({
  title,
  eyebrow,
  description,
  number,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        {number !== undefined || eyebrow ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {number !== undefined ? <SectionNumber value={number} /> : null}
            {eyebrow ? (
              <p className="text-caption font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
          </div>
        ) : null}
        <h2
          id={id}
          className="mt-6 max-w-[17ch] text-h2 font-medium text-foreground"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <div className="md:col-span-4 md:col-start-9 md:pb-1">
          <div className="max-w-[58ch] text-body text-muted-foreground">
            {description}
          </div>
        </div>
      ) : null}
    </div>
  );
}
