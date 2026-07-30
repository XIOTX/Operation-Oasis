import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Accordion } from "@/components/ui/Accordion";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the most common questions about Operation Oasis sober living — cost, structure, curfews, relapse policy, and more.",
};

const faqs = [
  {
    question: "Do I have to be a Glass House Recovery client to live here?",
    answer:
      "No. While we work closely with Glass House Recovery and many residents come to us through PHP or IOP there, Operation Oasis accepts residents from any treatment background, or people coming straight from detox or a period of sobriety on their own.",
  },
  {
    question: "Is Operation Oasis a treatment program?",
    answer:
      "No. We are a sober living community, not a licensed clinical provider. We don't run therapy groups or bill insurance for treatment. What we provide is structured, supportive housing designed to protect the progress made in treatment elsewhere.",
  },
  {
    question: "What does it cost, and does insurance cover it?",
    answer:
      "Sober living is private-pay, billed weekly like rent, and insurance does not typically cover housing costs. A limited number of reduced-rate beds are available based on need — ask about this during your screening call.",
  },
  {
    question: "What's the curfew, and can I have visitors?",
    answer:
      "Curfew starts at 9:00pm in Phase 1 and extends to midnight by Phase 3 as trust and stability build. Guests are welcome during approved daytime and evening hours; overnight guests are not permitted during Phase 1 and require house manager approval afterward.",
  },
  {
    question: "What happens if someone relapses?",
    answer:
      "We respond with honesty, not punishment for its own sake. A relapse triggers an immediate safety conversation with the house manager and, when appropriate, a referral back to a higher level of care. Continued use on the property results in discharge, both for the individual's safety and the house's.",
  },
  {
    question: "Can I keep my job or go to school while living there?",
    answer:
      "Yes — in fact, after Phase 1 it's required. Employment, active job searching, or enrollment in school is a core part of the program, and we help residents coordinate schedules around meetings and house responsibilities.",
  },
  {
    question: "How long do people usually stay?",
    answer:
      "Most residents stay between four and nine months, though there's no hard cap. The phase system is built around individual pace — some people move through it faster, others need more time in a given phase, and that's fine.",
  },
  {
    question: "Are the houses just for men, just for women, or both?",
    answer:
      "We operate a women's residence (The Sage House) and a men's residence (The Cedar House). Both follow the same phase system, expectations, and level of support.",
  },
  {
    question: "What do I need to bring on move-in day?",
    answer:
      "A government ID, any current medications in original packaging, a couple weeks of clothing, and basic toiletries. Rooms come furnished and linens are provided — see the full move-in checklist on the Admissions page.",
  },
  {
    question: "How fast can I move in?",
    answer:
      "If a bed is available and the screening call goes well, most people move in within a few days. Reach out even if you're not certain yet — we can usually tell you same-day whether a bed is open.",
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently Asked Questions"
        heading="Straight answers, before you commit to anything."
        body={
          <>
            Still have a question that isn&apos;t here? Call us at{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-medium text-clay-600 hover:underline"
            >
              {siteConfig.phone}
            </a>
            .
          </>
        }
      />
      <section className="py-24 sm:py-28">
        <Container narrow>
          <Accordion items={faqs} />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
