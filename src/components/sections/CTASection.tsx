import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 sm:py-28">
      <Image
        src="/images/journey-path.jpg"
        alt=""
        fill
        className="object-cover opacity-25"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/90 to-ink-900/70" />
      <Container className="relative text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-clay-400">
          Ready when you are
        </p>
        <h2 className="mx-auto max-w-2xl text-balance font-serif-display text-3xl leading-[1.15] text-sand-50 sm:text-4xl lg:text-[2.75rem]">
          Ready for solid ground?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sand-200 sm:text-lg">
          A ten-minute conversation is usually enough to know if Operation
          Oasis is the right fit — for you, or for someone you love. Reach
          out even if you&apos;re still just sorting out the next move.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={siteConfig.ctaPrimary.href} size="lg" withArrow>
            {siteConfig.ctaPrimary.label}
          </Button>
          <Button href={siteConfig.phoneHref} size="lg" variant="outline-light">
            Call {siteConfig.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}
