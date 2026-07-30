import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  heading,
  body,
}: {
  eyebrow: string;
  heading: ReactNode;
  body?: ReactNode;
}) {
  return (
    <section className="border-b border-ink-900/10 bg-sand-200/60 pt-32 pb-16 sm:pt-36 sm:pb-20">
      <Container narrow className="text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
          {eyebrow}
        </p>
        <h1 className="text-balance font-serif-display text-4xl leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl">
          {heading}
        </h1>
        {body && (
          <div className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
            {body}
          </div>
        )}
      </Container>
    </section>
  );
}
