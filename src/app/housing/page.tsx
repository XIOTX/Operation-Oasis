import type { Metadata } from "next";
import Image from "next/image";
import {
  Wifi,
  UtensilsCrossed,
  Car,
  WashingMachine,
  BedDouble,
  Users2,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Pill } from "@/components/ui/Pill";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "The Houses",
  description:
    "Furnished, structured sober living homes for men and women in Ellicott City, Maryland — see what's included and what daily life looks like.",
};

const amenities = [
  { icon: BedDouble, label: "Furnished private & shared rooms" },
  { icon: Wifi, label: "High-speed Wi-Fi throughout" },
  { icon: UtensilsCrossed, label: "Full communal kitchen" },
  { icon: WashingMachine, label: "On-site laundry" },
  { icon: Car, label: "Street & driveway parking" },
  { icon: Users2, label: "24/7 on-call house support" },
];

const included = [
  "Fully furnished bedroom (private rooms available in later phases)",
  "All utilities — electric, water, gas, internet",
  "Linens, towels, and basic toiletries at move-in",
  "Weekly house grocery stipend or shared cooking rotation",
  "Access to the shared vehicle for work, meetings, and appointments",
  "Transportation coordination to Glass House for PHP/IOP residents",
];

const houses = [
  {
    name: "The Sage House",
    audience: "Women's residence",
    image: "/images/house-exterior.jpg",
    capacity: "Up to 8 residents",
    description:
      "A quiet, six-bedroom craftsman a short drive from Old Ellicott City. Shared common spaces, a wraparound porch, and a small garden residents maintain together.",
  },
  {
    name: "The Cedar House",
    audience: "Men's residence",
    image: "/images/living-room.jpg",
    capacity: "Up to 10 residents",
    description:
      "A larger home built around a big communal kitchen and living room where house meetings happen. Walking distance to a park and bus line.",
  },
];

export default function HousingPage() {
  return (
    <>
      <PageHero
        eyebrow="The Houses"
        heading="Real homes, not institutional housing."
        body="Two houses, organized by gender, each built for a small enough group that people actually notice each other."
      />

      <section className="py-24 sm:py-28">
        <Container className="space-y-20">
          {houses.map((house, index) => (
            <div
              key={house.name}
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src={house.image}
                  alt={`Exterior or interior of ${house.name}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 45vw, 90vw"
                />
              </div>
              <div>
                <Pill tone="sage">{house.audience}</Pill>
                <h2 className="mt-5 font-serif-display text-3xl text-ink-900 sm:text-4xl">
                  {house.name}
                </h2>
                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-ink-500">
                  {house.capacity}
                </p>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink-700">
                  {house.description}
                </p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-sand-200/60 py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Every house includes"
            heading="Amenities built for daily life, not a stay."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {amenities.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 rounded-2xl bg-sand-50 p-6 text-center"
              >
                <Icon className="size-6 text-sage-600" strokeWidth={1.75} />
                <p className="text-xs font-medium leading-snug text-ink-800">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/bedroom.jpg"
                alt="Simple, clean shared bedroom with warm bedding"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="What's included in rent"
                heading="No surprise charges, no add-on fees."
              />
              <ul className="mt-8 space-y-4">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-clay-600" />
                    <span className="text-sm leading-relaxed text-ink-700 sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[21/9] w-full">
              <Image
                src="/images/kitchen.jpg"
                alt="Communal kitchen shared by residents"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
              <p className="max-w-lg font-serif-display text-xl leading-snug text-sand-50 sm:text-2xl">
                &ldquo;A house that feels like somewhere you&apos;d actually
                want to come home to — that&apos;s the whole design brief.&rdquo;
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
