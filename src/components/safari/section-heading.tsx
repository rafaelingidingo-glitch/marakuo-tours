import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Shared section heading: orange eyebrow, display-serif title,
 * optional muted description. Used across all sections for consistency.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
      data-aos="fade-up"
    >
      <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand-orange md:text-sm">
        <span className="h-px w-8 bg-brand-orange/70" aria-hidden="true" />
        {eyebrow}
        {align === "center" && (
          <span className="h-px w-8 bg-brand-orange/70" aria-hidden="true" />
        )}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "light" ? "text-charcoal" : "text-cream"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-muted-foreground" : "text-cream/75"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
