export const siteConfig = {
  name: "Health Partners",
  legalName: "Health Partners (Pty) Ltd",
  tagline: "Workplace healthcare, delivered on site",
  description:
    "HealthPartners is 100% citizen-owned and licensed by the Ministry of Health to provide mobile outpatient clinic services directly in workplaces across Botswana.",
  url: "https://www.healthpartners.co.bw",
} as const;

export const contactInfo = {
  phonePrimary: "+267 71 777711",
  phoneSecondary: "+267 77511805",
  phoneDisplay: "+267 71 777711 / 77511805",
  email: "info@healthpartners.co.bw",
  website: "www.healthpartners.co.bw",
  whatsappNumber: "26771777711",
  whatsappUrl: "https://wa.me/26771777711",
  addressShort: "Gaborone, Botswana",
  businessHours: "Mon to Fri, 08:00 to 17:00",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const footerServiceLinks: NavLink[] = [
  { label: "Occupational Health & Safety", href: "/services#ohs" },
  { label: "On-Site Clinical Services & Primary Care", href: "/services#primary-care" },
  { label: "Public Health & Preventative Wellness", href: "/services#public-health" },
  { label: "Workplace Wellness & Health Promotion", href: "/services#wellness" },
  { label: "Health Education Programs", href: "/services#education" },
  { label: "Drug & Alcohol Testing Programme", href: "/services#drug-alcohol" },
];

export const footerCompanyLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];
