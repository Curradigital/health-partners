import type { Metadata } from "next";

import { Hero } from "@/components/marketing/Hero";
import { TrustedMarquee } from "@/components/marketing/TrustedMarquee";
import { WhyPartner } from "@/components/marketing/WhyPartner";
import { ServicesGrid } from "@/components/marketing/ServicesGrid";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { CtaBand } from "@/components/marketing/CtaBand";

export const metadata: Metadata = {
  title: "Mobile Occupational Health & On-Site Primary Care in Botswana",
  description:
    "Licensed mobile clinics, occupational health screenings and primary care delivered at your workplace across Botswana. Ministry of Health licensed and 100% citizen-owned.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero />
      <TrustedMarquee />
      <WhyPartner />
      <ServicesGrid />
      <HowItWorks />
      <CtaBand />
    </div>
  );
}
