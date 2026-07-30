// Central place for content that will change often (contact info, nav, links).
// Swap the placeholder values below once real details / a form endpoint exist.

export const siteConfig = {
  name: "Operation Oasis",
  shortName: "Oasis",
  tagline: "Structured sober living for life after treatment.",
  description:
    "Operation Oasis provides structured sober living homes in Ellicott City, Maryland for people in or coming out of treatment at Glass House Recovery — a steady place to practice the life you're building.",
  url: "https://operationoasis.example.com",

  // Placeholder contact details — replace with the real ones.
  phone: "(410) 555-0143",
  phoneHref: "tel:+14105550143",
  email: "hello@operationoasis.org",
  address: {
    line1: "8300 Frederick Road, Suite 240",
    city: "Ellicott City",
    state: "MD",
    zip: "21043",
  },
  hours: "Admissions line: Mon–Fri 9am–6pm · On-call support 24/7",

  affiliation: {
    name: "Glass House Recovery",
    url: "https://glasshouserecovery.com",
    blurb: "Outpatient PHP & IOP addiction treatment in Ellicott City, MD",
  },

  nav: [
    { label: "About", href: "/about" },
    { label: "The Houses", href: "/housing" },
    { label: "Program", href: "/program" },
    { label: "Admissions", href: "/admissions" },
    { label: "FAQ", href: "/faq" },
  ],

  ctaPrimary: { label: "Request a Bed", href: "/admissions" },
  ctaSecondary: { label: "Talk to Someone", href: "/admissions#contact" },

  // If set, the contact form will POST JSON here. Leave blank to keep the
  // form fully front-end (it will just show a success state locally).
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",

  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
};

export type SiteConfig = typeof siteConfig;
