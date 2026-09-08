export type WhyPartnerItem = {
  slug: string;
  title: string;
  description: string;
};

// Verbatim from "Health Partners Profile Updated.pdf" — "Why Partner With Us?"
export const whyPartnerItems: WhyPartnerItem[] = [
  {
    slug: "doorstep",
    title: "Care at your workplace",
    description:
      "Our mobile clinical team treats and screens employees at your premises, reducing time away from work.",
  },
  {
    slug: "local-insight",
    title: "Botswana-based expertise",
    description:
      "Our team understands Botswana's healthcare system, workplace risks and regulatory requirements.",
  },
  {
    slug: "tailored-solutions",
    title: "Care built around your workforce",
    description:
      "We shape screenings, safety training and wellness programmes around your industry and workforce.",
  },
  {
    slug: "care-continuum",
    title: "One team for ongoing care",
    description:
      "We connect routine monitoring, consultations, preventive care and health education in one programme.",
  },
];

export const executiveSummary =
  "Licensed mobile clinics, occupational health screenings and primary care for businesses across Botswana.";

// Home-page "About Us" section
export const aboutHome = {
  eyebrow: "About Us",
  heading: "Health Partners Mobile Medical Services",
  intro:
    "We bring licensed clinical care directly to your business premises, saving your company time, reducing disruptions and keeping you fully compliant with Botswana's workplace health standards.",
  offerHeading: "What We Offer On-Site:",
  offerItems: [
    "Customized workplace health screening & medical examinations",
    "Occupational risk assessments",
    "Fitness-to-work medical examinations",
    "Routine monitoring of BP, diabetes and other NCDs",
    "Vaccinations & immunizations",
    "Minor ailment consultation & treatment",
  ],
  closing:
    "Our fully equipped mobile clinics are designed to deliver a seamless, professional experience, just like a walk-in clinic, but at your location.",
  badgeValue: "100%",
  badgeLabel: "Citizen-owned",
};

export const teamSummary =
  "Our team consists of experienced healthcare professionals and public health specialists with extensive knowledge of Botswana's healthcare system. HealthPartners is also accredited by BQA and HRDC as a health training institution, allowing us to deliver customized workplace health and safety programs.";

export const howItWorksSteps = [
  {
    step: 1,
    title: "Book a workplace visit",
    description: "Tell us your industry and workforce size and we schedule your on-site visit.",
  },
  {
    step: 2,
    title: "On-site screening & care",
    description: "Our clinical team delivers screenings, consultations, and wellness programs at your facility.",
  },
  {
    step: 3,
    title: "Reports & wellness plan",
    description: "You receive clear reporting and a tailored ongoing occupational health plan.",
  },
];
