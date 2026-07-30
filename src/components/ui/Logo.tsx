import { clsx } from "clsx";

/**
 * Placeholder wordmark for Operation Oasis.
 *
 * We didn't have a saved copy of the supplied logo artwork to place in
 * /public, so this renders a lightweight, on-brand mark in code instead.
 * To swap in the real logo: drop the file in `public/logo/`, then replace
 * the contents of this component with a `next/image` reference to it.
 */
export function Logo({
  className,
  mark = "duo",
}: {
  className?: string;
  mark?: "duo" | "light";
}) {
  const isLight = mark === "light";
  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="17"
          cy="17"
          r="16"
          stroke={isLight ? "#FBF8F2" : "#BD6A44"}
          strokeOpacity={isLight ? 0.5 : 1}
          strokeWidth="1.4"
        />
        <path
          d="M8 21.5C10.5 18 13 21 15 18.5C17 16 19 12.5 22 15C24 16.7 25 19 26 21.5"
          stroke={isLight ? "#FBF8F2" : "#5F7654"}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx="17"
          cy="10.5"
          r="2.75"
          fill={isLight ? "#FBF8F2" : "#BD6A44"}
        />
      </svg>
      <span
        className={clsx(
          "font-serif-display text-lg leading-none tracking-tight",
          isLight ? "text-sand-50" : "text-ink-900"
        )}
      >
        Operation{" "}
        <span className={isLight ? "text-clay-400" : "text-clay-500"}>
          Oasis
        </span>
      </span>
    </span>
  );
}
