import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "How to apply for a bed at Operation Oasis, what to expect during intake, and how to get in touch with our admissions team.",
};

const steps = [
  {
    number: "1",
    title: "Reach out",
    description:
      "Call, email, or send the form below. Tell us a little about the situation — yours or a loved one's — and current level of care, if any.",
  },
  {
    number: "2",
    title: "A short screening call",
    description:
      "A 15–20 minute conversation to understand needs, timeline, and fit. No pressure, no scripts — just an honest read on whether this is the right next step.",
  },
  {
    number: "3",
    title: "Tour & meet the house",
    description:
      "See the house, meet the current house manager, and get a feel for the day-to-day before committing to anything.",
  },
  {
    number: "4",
    title: "Move-in & orientation",
    description:
      "A full walkthrough of expectations, the handbook, and the phase system on day one — so nothing about the structure is a surprise later.",
  },
];

const costItems = [
  {
    label: "What's typical",
    value:
      "Sober living is private-pay and billed weekly, similar to rent. We don't bill insurance for housing, though clinical services through Glass House may be separately covered by insurance.",
  },
  {
    label: "What's included",
    value:
      "Furnished room, utilities, Wi-Fi, house supplies, and access to the shared vehicle — see the full list on The Houses page.",
  },
  {
    label: "Flexibility",
    value:
      "A limited number of reduced-rate beds are available based on need. Ask during your screening call — we'd rather have the conversation than have cost be the reason someone doesn't reach out.",
  },
];

const whatToBring = [
  "Government-issued ID",
  "Any current medications, in original packaging",
  "Insurance card, if applicable",
  "Clothing for one to two weeks (laundry is on-site)",
  "Toiletries (we provide basics at move-in, more is welcome)",
  "Contact info for your outpatient provider or care team",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        heading="Getting in usually takes one phone call."
        body="We keep intake simple on purpose. If a bed is available and it's the right fit, most people move in within a few days."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            heading="Four steps, start to move-in."
            align="center"
            className="mx-auto"
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative pl-2">
                <span className="font-serif-display text-4xl text-clay-500/40">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif-display text-lg text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand-200/60 py-24 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Cost & payment"
                heading="Straightforward pricing, no fine print."
              />
              <div className="mt-8 space-y-6">
                {costItems.map((item) => (
                  <div key={item.label}>
                    <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-700 sm:text-base">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="What to bring"
                heading="Pack light — most of the house is furnished."
              />
              <ul className="mt-8 space-y-3">
                {whatToBring.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl bg-sand-50 px-5 py-3.5 text-sm text-ink-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="contact" className="scroll-mt-20 py-24 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Talk to someone"
                heading="Send a message, or reach out directly."
                body="A real person reads every message. Expect a response within one business day, usually much sooner."
              />
              <div className="mt-8 space-y-5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 text-ink-900 hover:text-clay-600"
                >
                  <Phone className="size-5 text-clay-600" />
                  <span className="font-medium">{siteConfig.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-ink-900 hover:text-clay-600"
                >
                  <Mail className="size-5 text-clay-600" />
                  <span className="font-medium">{siteConfig.email}</span>
                </a>
                <div className="flex items-start gap-3 text-ink-900">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-clay-600" />
                  <span>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.zip}
                  </span>
                </div>
                <div className="flex items-start gap-3 text-ink-900">
                  <Clock className="mt-0.5 size-5 shrink-0 text-clay-600" />
                  <span>{siteConfig.hours}</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-ink-900/10 bg-sand-50 p-8 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
