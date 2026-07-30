import type { Metadata } from "next";
import Image from "next/image";
import { Compass, HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Operation Oasis is a sober living community built by the team behind Glass House Recovery, for people who need somewhere steady to stand after treatment.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Structure over control",
    description:
      "Rules exist to build safety and routine, not to punish. Every expectation has a reason we're willing to explain.",
  },
  {
    icon: HeartHandshake,
    title: "Community over isolation",
    description:
      "Recovery doesn't hold in a vacuum. Residents live, cook, and show up for house meetings alongside people who understand exactly what they're carrying.",
  },
  {
    icon: Compass,
    title: "Honesty over comfort",
    description:
      "We'd rather have an uncomfortable conversation on day three than a relapse on day thirty. Directness is part of the care.",
  },
  {
    icon: Sprout,
    title: "Progress over perfection",
    description:
      "The phase system rewards forward motion, not flawlessness. Setbacks get addressed, not weaponized.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Operation Oasis"
        heading="Recovery doesn't end when treatment does."
        body="We built Operation Oasis because the hardest part of early recovery usually isn't the program — it's the apartment, the old bedroom, the empty evening that comes after it."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <SectionHeading
              eyebrow="Why we exist"
              heading="The gap between treatment and independent life is where most relapses happen."
              body={
                <div className="space-y-4">
                  <p>
                    Glass House Recovery treats the substance use and the
                    story underneath it. But clinical hours are a few hours
                    a week — the other 150 hours happen wherever a person
                    lays their head at night.
                  </p>
                  <p>
                    Operation Oasis was started by people close to Glass
                    House who kept watching the same pattern: someone does
                    excellent work in PHP or IOP, then goes home to an
                    unchanged environment and loses the ground they gained
                    within weeks. We built a house-level answer to that
                    problem — structured, connected, and genuinely livable.
                  </p>
                  <p>
                    We are not a treatment provider. We don&apos;t run
                    groups or bill insurance for clinical services. We run
                    homes — well-kept, well-managed, and organized entirely
                    around one goal: giving people enough stability to
                    finish the work treatment started.
                  </p>
                </div>
              }
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/community-porch.jpg"
                alt="Residents talking together on a porch in the evening light"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-sand-200/60 py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            heading="Four ideas everything else is built on."
            align="center"
            className="mx-auto"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-ink-900/10 bg-sand-50 p-7"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-clay-500/10 text-clay-600">
                  <Icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-serif-display text-lg text-ink-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:order-2">
              <Image
                src="/images/kitchen.jpg"
                alt="Shared kitchen in an Operation Oasis home"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            <div className="lg:order-1">
              <SectionHeading
                eyebrow="Our relationship to Glass House"
                heading="Independent housing, connected care."
                body={
                  <div className="space-y-4">
                    <p>
                      Operation Oasis operates independently from Glass
                      House Recovery&apos;s clinical program, but the two
                      work closely together. Residents still active in PHP
                      or IOP have their house managers coordinate directly
                      with their Glass House care team on scheduling,
                      transportation, and check-ins.
                    </p>
                    <p>
                      You don&apos;t have to be a current Glass House client
                      to live here — but if you are, moving in means one
                      less thing to manage on your own.
                    </p>
                  </div>
                }
              />
              <a
                href={siteConfig.affiliation.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block text-sm font-semibold text-clay-600 hover:underline"
              >
                Visit {siteConfig.affiliation.name} →
              </a>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
