import { clsx } from "clsx";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "left",
  tone = "dark",
  className,
  headingClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={clsx(
            "mb-4 text-xs font-semibold uppercase tracking-[0.2em]",
            tone === "dark" ? "text-clay-600" : "text-clay-400"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={clsx(
          "font-serif-display text-balance text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-ink-900" : "text-sand-50",
          headingClassName
        )}
      >
        {heading}
      </h2>
      {body && (
        <div
          className={clsx(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-ink-700" : "text-sand-200"
          )}
        >
          {body}
        </div>
      )}
    </div>
  );
}
