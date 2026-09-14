import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "text-xs sm:text-sm uppercase tracking-[0.3em] font-medium",
            light ? "text-ivory/70" : "text-sage-deep",
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-balance",
          light ? "text-ivory" : "text-charcoal",
        )}
      >
        {heading}
      </h2>
    </div>
  );
}
