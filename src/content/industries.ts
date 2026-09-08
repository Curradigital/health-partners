export type Industry = {
  slug: string;
  name: string;
  description: string;
  /** One-line summary for the compact home-page card. */
  hook: string;
  /** 3-4 short lowercase occupational-hazard tags for this sector. */
  hazards: string[];
  /** The on-site screenings Health Partners runs for this sector. */
  screenings: string[];
  // Drop a real photo at public/industries/<slug>.jpg to replace the placeholder.
  image: string;
};

export const industriesIntro =
  "We serve a wide range of industries where occupational health and safety compliance is essential, not just important. Every sector carries its own risks, and our mobile services are tailored to address them efficiently while safeguarding legal compliance, worker safety and business continuity.";

export const industries: Industry[] = [
  {
    slug: "construction",
    name: "Construction",
    hook:
      "Dust, noise and fall risk on every active site.",
    description:
      "Construction crews work with constant exposure to dust, noise and fall risk. We run the surveillance that keeps a site compliant and helps project managers avoid stop-work orders and penalties.",
    hazards: ["noise", "dust & silica", "falls", "vibration"],
    screenings: [
      "Audiometry",
      "Spirometry",
      "Vision screening",
      "Fitness-to-work certificates",
      "Musculoskeletal assessment",
    ],
    image: "/industries/construction.webp",
  },
  {
    slug: "mining",
    name: "Mining & Energy",
    hook:
      "The toughest surveillance demands, brought to the pit.",
    description:
      "Mining carries some of the toughest health demands, from noise-induced hearing loss to respirable dust. We bring the required medicals to the pit or plant so production never stops for compliance.",
    hazards: ["noise", "respirable dust", "heat stress", "whole-body vibration"],
    screenings: [
      "Audiometry",
      "Spirometry",
      "Chest-screening referral",
      "Heat-tolerance & fitness assessment",
      "Biological-monitoring coordination",
    ],
    image: "/industries/mining.webp",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    hook:
      "Repetitive motion, machinery and chemical exposure.",
    description:
      "Production lines combine repetitive motion, machinery and chemical exposure. Regular screening catches strain and exposure early, before it turns into absence, an injury claim or legal exposure.",
    hazards: ["repetitive strain", "machinery", "chemical exposure", "noise"],
    screenings: [
      "Pre-employment medicals",
      "Audiometry",
      "Spirometry",
      "Ergonomic / repetitive-strain assessment",
      "Periodic health surveillance",
    ],
    image: "/industries/manufacturing.webp",
  },
  {
    slug: "logistics",
    name: "Logistics & Transport",
    hook:
      "Keeping drivers demonstrably fit for duty.",
    description:
      "Drivers and yard teams need to stay demonstrably fit for duty. We manage the fatigue, posture load and vision demands that put both your people and your schedule at risk.",
    hazards: ["fatigue", "prolonged sitting", "manual handling", "vision demands"],
    screenings: [
      "Driver fitness medicals",
      "Vision screening",
      "Blood pressure & NCD checks",
      "Fatigue / sleep-risk screening",
      "Musculoskeletal assessment",
    ],
    image: "/industries/logistics.webp",
  },
  {
    slug: "food-hospitality",
    name: "Food Production & Hospitality",
    hook:
      "Certified, healthy food handlers. No shutdowns.",
    description:
      "Kitchens and food lines have to prove they meet hygiene and health standards. We keep food handlers certified and healthy so a preventable illness never becomes a shutdown.",
    hazards: ["hygiene compliance", "communicable disease", "cuts & burns", "cold & heat"],
    screenings: [
      "Food-handler medical certificates",
      "Communicable-disease screening",
      "Vaccinations & immunizations",
      "Minor-ailment treatment",
      "Wound dressing",
    ],
    image: "/industries/food-hospitality.webp",
  },
  {
    slug: "aviation",
    name: "Aviation & Air Travel",
    hook:
      "Irregular shifts and real physical load, covered.",
    description:
      "Cabin crew, ground staff and maintenance teams work irregular shifts under real physical and mental load. Our screenings keep airline and airport clients compliant and rosters covered.",
    hazards: ["irregular shifts", "cabin noise & pressure", "prolonged standing", "stress"],
    screenings: [
      "Crew fitness assessments",
      "Audiometry",
      "Vision screening",
      "Fatigue-risk screening",
      "Mental-wellbeing check-ins",
    ],
    image: "/industries/aviation.webp",
  },
  {
    slug: "education",
    name: "Education Sector",
    hook:
      "Communicable disease, vocal strain and steady stress.",
    description:
      "Teachers and support staff face communicable disease, vocal strain and steady stress. On-site screening keeps schools and training institutions compliant and their teams well.",
    hazards: ["communicable disease", "vocal strain", "stress", "repetitive strain"],
    screenings: [
      "Staff health screening",
      "TB & communicable-disease checks",
      "Blood pressure & NCD monitoring",
      "Stress & wellbeing assessment",
      "Vaccinations & immunizations",
    ],
    image: "/industries/education.webp",
  },
  {
    slug: "warehousing",
    name: "Warehousing & Distribution",
    hook:
      "A heavy musculoskeletal load, monitored on the floor.",
    description:
      "From forklift operators to pickers and packers, warehouse teams carry a heavy musculoskeletal load. We bring the surveillance to the floor and keep you aligned with OHS standards.",
    hazards: ["manual handling", "forklift operation", "noise", "musculoskeletal load"],
    screenings: [
      "Forklift-operator medicals",
      "Musculoskeletal assessment",
      "Audiometry",
      "Vision screening",
      "Fitness-to-work certificates",
    ],
    image: "/industries/warehousing.webp",
  },
  {
    slug: "security",
    name: "Security Services",
    hook:
      "Long shifts and night duty. Officers stay deployable.",
    description:
      "Guarding personnel work long shifts, night duty and demanding posts. We keep officers fit and deployable with the medicals and fatigue management the role requires.",
    hazards: ["long shifts", "night duty", "standing load", "fatigue"],
    screenings: [
      "Fitness-to-work medicals",
      "Vision & night-vision screening",
      "Audiometry",
      "Blood pressure & NCD checks",
      "Fatigue management",
    ],
    image: "/industries/security.webp",
  },
  {
    slug: "any-business",
    name: "Any Business That Employs Staff",
    hook:
      "Whatever you run, a legal duty to protect health at work.",
    description:
      "Whether you run a factory, a hotel or a small office, employing people carries a legal duty to protect their health at work. We bring that care to your doorstep, cost-effectively, at any size.",
    hazards: ["sedentary work", "screen strain", "stress", "NCDs"],
    screenings: [
      "Baseline health screening",
      "Blood pressure, glucose & cholesterol checks",
      "Vision screening",
      "Wellness & lifestyle guidance",
      "Vaccinations & immunizations",
    ],
    image: "/industries/any-business.webp",
  },
];
