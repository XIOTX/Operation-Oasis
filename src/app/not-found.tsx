import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center py-32">
      <Container narrow className="text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
          404
        </p>
        <h1 className="font-serif-display text-3xl text-ink-900 sm:text-4xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-700">
          The page you&apos;re looking for doesn&apos;t exist, or moved.
          Let&apos;s get you back on solid ground.
        </p>
        <Button href="/" className="mt-8" withArrow>
          Back to Home
        </Button>
      </Container>
    </section>
  );
}
