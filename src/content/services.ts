export type ServiceCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
};

// Verbatim from "Health Partners Profile Updated.pdf" — do not invent items.
export const serviceCategories: ServiceCategory[] = [
  {
    slug: "ohs",
    title: "Occupational Health & Safety (OHS)",
    shortTitle: "Occupational Health & Safety",
    description:
      "Customized workplace health screening and risk management aligned to Botswana's occupational safety standards.",
    items: [
      "Customized workplace health screening and medical examinations",
      "Occupational risk assessments",
      "Hazard identification and prevention",
    ],
    image: "/services/ohs.jpg",
    imageAlt: "A clinician completing medical examination paperwork with body-scan diagnostics on screen",
  },
  {
    slug: "primary-care",
    title: "On-Site Clinical Services & Primary Care",
    shortTitle: "On-Site Clinical Services",
    description:
      "Full clinical services delivered directly at your facility, from minor ailments to maternal and child health.",
    items: [
      "Minor ailment consultation and treatment",
      "Workplace medical assessments",
      "Maternal and child health support",
      "Routine health monitoring",
      "Workplace medical examinations",
      "Wound dressing",
      "Antenatal Clinic",
      "Child welfare clinic",
      "Vaccinations/Immunizations",
      "Monitoring of Non-Communicable Diseases (BP, diabetic, etc.)",
    ],
    image: "/services/primary-care.jpg",
    imageAlt: "A nurse checking a worker's blood pressure in an on-site clinic while a doctor consults with another employee",
  },
  {
    slug: "public-health",
    title: "Public Health & Preventative Wellness",
    shortTitle: "Public Health & Wellness",
    description:
      "Education and prevention programs that reduce disease burden and build healthier workplaces over time.",
    items: [
      "Health education and promotion, disease prevention programs",
      "Employee wellness campaigns",
      "Mental health and lifestyle management initiatives",
      "Managing drug addicts and alcoholics",
    ],
    image: "/services/public-health.jpg",
    imageAlt: "A health educator presenting a wellness and prevention session to employees in a boardroom",
  },
  {
    slug: "wellness",
    title: "Workplace Wellness Programs",
    shortTitle: "Workplace Wellness",
    description:
      "Practical training programs that protect employee wellbeing and reduce workplace injury.",
    items: [
      "First Aid Training",
      "Stress Management",
      "Depression Awareness",
      "Behavioral Health Support",
      "Alcohol and Drug Abuse Education",
      "Ergonomics Training",
      "Back Injury Prevention",
      "Repetitive Motion Injury Prevention",
    ],
    image: "/services/wellness.jpg",
    imageAlt: "An office worker stretching at her desk during the workday",
  },
  {
    slug: "education",
    title: "Health Education Programs",
    shortTitle: "Health Education",
    description:
      "BQA and HRDC accredited training that builds long-term health literacy across your workforce.",
    items: [
      "Behavior Change Communication",
      "Peer Education & Counseling",
      "Stigma and Discrimination Elimination",
      "TB, HIV, Diabetes, and Hypertension Medication Adherence",
      "Men's Health Issues",
      "Women's Health Issues",
      "Stress Management Training",
    ],
    image: "/services/education.jpg",
    imageAlt: "Two people holding hands across a table in a supportive counselling session",
  },
];
