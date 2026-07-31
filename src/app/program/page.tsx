import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Program & Structure",
  description:
    "The three-phase structure behind Operation Oasis sober living — from stabilization to full independence — plus a look at a typical day.",
};

const phases = [
  {
    number: "01",
    name: "Stabilization",
    timeframe: "Weeks 1–4",
    description:
      "The focus is simple: get steady. Tighter curfew, more frequent testing, a full house orientation, and a buddy pairing with someone further along. No car privileges yet — the goal is building routine before adding freedom.",
    points: [
      "9:00pm curfew, seven nights a week",
      "Twice-weekly drug & alcohol testing",
      "Daily check-in with house manager",
      "Paired with a resident mentor",
    ],
  },
  {
    number: "02",
    name: "Responsibility",
    timeframe: "Months 2–4",
    description:
      "Employment or school becomes a requirement, not a suggestion. Curfew expands, testing moves to a routine schedule, and residents in this phase start mentoring newer housemates.",
    points: [
      "11:00pm curfew, weekend flexibility available",
      "Job or school requirement active",
      "Weekly one-on-one with house manager",
      "Begin mentoring incoming residents",
    ],
  },
  {
    number: "03",
    name: "Independence",
    timeframe: "Month 4+",
    description:
      "The move-out plan takes shape. Savings requirements kick in, curfew loosens further, and residents work with staff on lease applications, budgeting, and a realistic transition timeline.",
    points: [
      "Midnight curfew",
      "Mandatory savings plan toward move-out",
      "Move-out & transition planning with staff",
      "Ongoing alumni community access after move-out",
    ],
  },
];

const schedule = [
  { time: "6:30 – 7:30am", activity: "Wake, morning routine" },
  { time: "7:30 – 8:00am", activity: "House check-in / morning meeting" },
  { time: "8:00am – 5:00pm", activity: "Work, school, IOP/PHP, or job search" },
  { time: "5:30 – 6:30pm", activity: "Shared dinner (rotating cook duty)" },
  { time: "7:00 – 8:00pm", activity: "Recovery meeting (12-step or equivalent)" },
  { time: "8:00 – 9:30pm", activity: "Free time, chores, house meeting (weekly)" },
  { time: "Curfew", activity: "9:00pm–12:00am depending on phase" },
];

const expectations = [
  "Random and routine drug & alcohol testing, always",
  "Zero tolerance for use on the property",
  "Weekly house meeting attendance is mandatory",
  "Chores rotate weekly and are tracked on a shared chart",
  "Guests allowed during approved hours only, never overnight in phase 1",
  "Employment, school, or active job search required after stabilization",
  "Respect for housemates' space, belongings, and recovery",
];

export default function ProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="Program & Structure"
        heading="Structure that loosens as trust builds."
        body="Every resident moves through the same three phases. The pace is individual — the framework isn't."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="space-y-6">
            {phases.map((phase) => (
              <div
                key={phase.number}
                className="grid gap-8 rounded-3xl border border-ink-900/10 bg-sand-50 p-8 sm:p-10 lg:grid-cols-[auto_1fr_1fr] lg:items-start lg:gap-12"
              >
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-2">
                  <span className="font-serif-display text-4xl text-clay-500/40 lg:text-5xl">
                    {phase.number}
                  </span>
                  <div>
                    <h3 className="font-serif-display text-2xl text-ink-900">
                      {phase.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                      {phase.timeframe}
                    </p>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-ink-700">
                  {phase.description}
                </p>
                <ul className="space-y-3">
                  {phase.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-sage-600" />
                      <span className="text-sm text-ink-800">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand-200/60 py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              eyebrow="A typical day"
              heading="Structured, not regimented."
              body="Days vary by phase and by whether someone is still in PHP or IOP, but the shape stays consistent."
            />
            <div className="overflow-hidden rounded-3xl border border-ink-900/10 bg-sand-50">
              {schedule.map((row, i) => (
                <div
                  key={row.time}
                  className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 ${
                    i !== schedule.length - 1 ? "border-b border-ink-900/10" : ""
                  }`}
                >
                  <span className="shrink-0 text-sm font-semibold text-clay-600 sm:w-40">
                    {row.time}
                  </span>
                  <span className="text-sm text-ink-800 sm:text-right sm:text-base">
                    {row.activity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="House expectations"
            heading="The same handbook, given to every resident on day one."
            align="center"
            className="mx-auto"
          />
          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {expectations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-sand-200/60 p-5"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-clay-600" />
                <span className="text-sm leading-relaxed text-ink-800">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
