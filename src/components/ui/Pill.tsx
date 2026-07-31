import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Pill({
  children,
  tone = "sand",
  className,
}: {
  children: ReactNode;
  tone?: "sand" | "sage" | "clay" | "clay-dark";
  className?: string;
}) {
  const tones = {
    sand: "bg-sand-200 text-ink-800",
    sage: "bg-sage-100 text-sage-700",
    clay: "bg-clay-500/10 text-clay-600",
    "clay-dark": "bg-clay-500/20 text-clay-300",
  } as const;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
