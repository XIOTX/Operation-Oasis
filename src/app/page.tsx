import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  HeartHandshake,
  GraduationCap,
  MapPin,
  ArrowRight,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Pill } from "@/components/ui/Pill";
import { CTASection } from "@/components/sections/CTASection";
import { siteConfig } from "@/lib/site-config";

const offerings = [
  {
    icon: ShieldCheck,
    title: "Structured Sober Living",
    description:
      "Curfews that make sense, routine drug and alcohol testing, house meetings, and daily accountability — real structure, not just a roof and a rule sheet.",
  },
  {
    icon: Users,
    title: "Peer Community & Mentorship",
    description:
      "You live alongside people doing the same hard work. Residents further along in the phase system mentor the ones just walking in the door.",
  },
  {
    icon: HeartHandshake,
    title: "Connected to Glass House Care",
    description:
      "For residents still in PHP or IOP, our house managers coordinate directly with your Glass House care team — nothing falls through the cracks between sessions.",
  },
  {
    icon: GraduationCap,
    title: "Life-Skills & Independence Track",
    description:
      "Budgeting, job or school requirements, and a phased responsibility system built to move you toward your own lease, not dependence on ours.",
  },
];

const questions = [
  "Where are you sleeping tonight, and who else is in that house?",
  "Who actually notices if you don't come home?",
  "What fills the hours that used to be filled with something else?",
  "Who's checking in — not judging, checking — that you're okay?",
  "What does accountability look like when no one's paying you to show up?",
];

const structureItems = [
  "Random and routine drug & alcohol testing",
  "Curfew that tightens or loosens with your phase",
  "Weekly house meetings, mandatory attendance",
  "Employment or schooling requirement after stabilization",
  "Recovery meeting requirement (12-step or equivalent)",
  "On-site or on-call house manager, day and night",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-oasis-poster.jpg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden [filter:sepia(0.55)_saturate(1.5)_contrast(1.1)_brightness(0.78)]"
        >
          <source src="/videos/hero-oasis.webm" type="video/webm" />
          <source src="/videos/hero-oasis.mp4" type="video/mp4" />
        </video>
        <Image
          src="/images/hero-oasis-poster.jpg"
          alt="Wind moving sand across a quiet desert oasis at dusk"
          fill
          priority
          className="hidden object-cover motion-reduce:block [filter:sepia(0.55)_saturate(1.5)_contrast(1.1)_brightness(0.78)]"
          sizes="100vw"
        />
        {/* Warm clay tint ties the footage to the site's sand/clay palette */}
        <div className="absolute inset-0 bg-clay-700/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 via-ink-900/10 to-transparent" />

        <Container className="relative flex min-h-[32rem] flex-col justify-end gap-10 pb-16 pt-28 sm:min-h-[38rem] sm:pb-24 sm:pt-36 lg:min-h-[44rem]">
          <div className="max-w-2xl animate-fade-up">
            <Pill tone="clay-dark">
              Sober Living · Ellicott City, Maryland
            </Pill>
            <h1 className="mt-6 text-balance font-serif-display text-4xl leading-[1.08] text-sand-50 sm:text-5xl lg:text-6xl">
              Treatment gave you the tools. This is where you practice using
              them.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-200">
              Operation Oasis is structured sober living for people in, or
              coming out of, treatment at Glass House Recovery — a steady
              place to rebuild a life, not just get through the day.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href={siteConfig.ctaPrimary.href} size="lg" withArrow>
                {siteConfig.ctaPrimary.label}
              </Button>
              <Button
                href={siteConfig.ctaSecondary.href}
                size="lg"
                variant="outline-light"
              >
                {siteConfig.ctaSecondary.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Emotional intro */}
      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <SectionHeading
              eyebrow="The part nobody warns you about"
              heading="Treatment ends on a Friday. Monday still shows up."
              body={
                <div className="space-y-4">
                  <p>
                    You can leave PHP or IOP with real insight, real tools,
                    and a real plan — and still go home to the same bedroom,
                    the same triggers, the same 11pm silence that used to be
                    filled with something.
                  </p>
                  <p>
                    Early recovery rarely fails because people don&apos;t
                    understand themselves. It fails because nothing in their
                    environment changed. Operation Oasis is the environment:
                    structure when you need it, distance from what
                    isn&apos;t working, and people around you doing the same
                    hard thing.
                  </p>
                </div>
              }
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/footsteps.jpg"
                alt="A trail of footprints crossing a sunlit desert dune"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Questions section */}
      <section className="bg-sand-200/60 py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              eyebrow="Before you build a life"
              heading="You need somewhere steady to stand."
              body="That's what a house is for. Not a shelter. Not a landing pad. A place with enough structure to hold you, and enough trust to let you grow."
            />
            <ul className="space-y-5">
              {questions.map((q) => (
                <li key={q} className="flex items-start gap-4">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-clay-500/15 text-xs font-semibold text-clay-600">
                    ?
                  </span>
                  <p className="font-serif-display text-lg leading-snug text-ink-900 sm:text-xl">
                    {q}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Offerings */}
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What Operation Oasis Offers"
            heading="A house built around staying, not just leaving treatment."
            align="center"
            className="mx-auto"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col gap-4 rounded-2xl border border-ink-900/10 bg-sand-50 p-7 transition-shadow hover:shadow-lg hover:shadow-ink-900/5"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                  <Icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif-display text-lg text-ink-900">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-700">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Clear structure */}
      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 overflow-hidden rounded-[2rem] bg-ink-900 lg:grid-cols-2 lg:gap-0">
            <div className="p-10 sm:p-14 lg:p-16">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-clay-400">
                Clear structure, clear expectations
              </p>
              <h2 className="text-balance font-serif-display text-3xl leading-[1.15] text-sand-50 sm:text-4xl">
                No mystery rules. No surprise write-ups.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-sand-200">
                Every resident gets the same handbook on day one, covering
                testing, curfew, chores, guests, and the phase system —
                before they ever move in.
              </p>
              <ul className="mt-8 space-y-3">
                {structureItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-sand-100"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-sage-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/program"
                className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-clay-400 hover:text-clay-300"
              >
                See the full phase system
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="relative min-h-[20rem]">
              <Image
                src="/images/living-room.jpg"
                alt="Warm, sunlit living room in one of the Operation Oasis homes"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Location */}
      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/house-exterior.jpg"
                alt="Exterior of an Operation Oasis sober living home"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Location"
                heading="Steps from where your treatment started."
                body="Operation Oasis houses sit minutes from Glass House Recovery in Old Ellicott City, making it easy to stay connected to PHP, IOP, alumni groups, and the clinical team who already knows your story."
              />
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-sand-50 p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-clay-600" />
                <div className="text-sm text-ink-800">
                  <p className="font-medium">{siteConfig.address.line1}</p>
                  <p>
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.zip}
                  </p>
                  <p className="mt-2 text-ink-500">
                    A practical drive from Baltimore, Columbia, Annapolis, and
                    greater central Maryland.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
