export type ServiceCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  imagePortrait?: boolean;
  imagePosition?: string;
};

// Sourced from "Health Partners Profile Updated.pdf" and the "Health Partners & MPR Group
// Joint Venture" scope of services. Client-specific detail (mine names, named partners) is
// deliberately left out — only Health Partners' standing capabilities are listed here.
export const serviceCategories: ServiceCategory[] = [
  {
    slug: "ohs",
    title: "Occupational Health & Safety (OHS)",
    shortTitle: "Occupational Health & Safety",
    description:
      "Customized workplace health screening, medical examinations and risk management aligned to Botswana's occupational safety standards.",
    items: [
      "Pre-employment, pre-placement and periodic medical examinations",
      "Exit, transfer and return-to-work examinations",
      "Fitness-for-duty examinations and assessments after prolonged absence",
      "Baseline health assessments — hearing, respiratory and visual status, and medical fitness",
      "Periodic medical surveillance aligned to legislation, occupational exposure and risk",
      "Occupational risk assessments",
      "Hazard identification and prevention",
    ],
    image: "/photos/hearing-screening.webp",
    imageAlt: "A clinician conducting a worker's hearing test using an audiometer and headphones",
    imagePortrait: true,
    imagePosition: "center 25%",
  },
  {
    slug: "primary-care",
    title: "On-Site Clinical Services & Primary Care",
    shortTitle: "On-Site Clinical Services",
    description:
      "Full clinical services delivered directly at your facility, from acute care and chronic disease management to maternal and child health.",
    items: [
      "Acute care for minor illnesses and injuries, respiratory, gastrointestinal, musculoskeletal and skin conditions, and minor infections",
      "Chronic disease management — hypertension, diabetes, dyslipidaemia, asthma and chronic respiratory conditions, with referral to the employee's usual health facility",
      "Preventive care — blood-pressure and diabetes screening, health-risk assessments, lifestyle counselling and vaccination programmes",
      "Maternal and child health support, antenatal and child welfare clinics",
      "Wound dressing and routine health monitoring",
      "Monitoring of non-communicable diseases (BP, diabetes and others)",
    ],
    image: "/photos/clinical-screening.webp",
    imageAlt: "A clinician checking a worker's oxygen saturation with a fingertip pulse oximeter",
    imagePortrait: true,
    imagePosition: "center 25%",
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
      "Alcohol and substance-use support",
    ],
    image: "/services/public-health.webp",
    imageAlt: "A health educator presenting a wellness and prevention session to employees in a boardroom",
  },
  {
    slug: "wellness",
    title: "Workplace Wellness & Health Promotion",
    shortTitle: "Workplace Wellness",
    description:
      "Structured health-promotion programmes that protect employee wellbeing and reduce workplace injury.",
    items: [
      "First aid training, ergonomics, and back and repetitive-motion injury prevention",
      "Stress management, mental health and depression awareness",
      "Healthy nutrition and physical activity",
      "Smoking cessation, and alcohol and substance-use awareness",
      "Sleep and fatigue management, and heat-health management",
      "HIV, TB and other communicable-disease awareness",
      "Occupational hygiene awareness",
      "Delivered through toolbox talks, campaigns and on-site sessions",
    ],
    image: "/services/wellness.webp",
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
    image: "/services/education.webp",
    imageAlt: "Two people holding hands across a table in a supportive counselling session",
  },
  {
    slug: "drug-alcohol",
    title: "Drug & Alcohol Testing Programme",
    shortTitle: "Drug & Alcohol Testing",
    description:
      "A structured workplace drug and alcohol programme, run where required by your policies and applicable law.",
    items: [
      "Pre-employment testing",
      "Random testing",
      "For-cause and post-incident testing",
      "Return-to-work and follow-up testing",
      "Result management and referral for support",
    ],
    image: "/photos/workplace-testing.webp",
    imageAlt: "A clinician assisting a worker with a mouthpiece test during a workplace health screening",
    imagePortrait: true,
    imagePosition: "center 40%",
  },
];
