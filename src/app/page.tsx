import { createPageMetadata } from "@/lib/metadata";

import { Hero } from "@/components/marketing/Hero";
import { AboutHome } from "@/components/marketing/AboutHome";
import { WhyPartner } from "@/components/marketing/WhyPartner";
import { IndustriesServed } from "@/components/marketing/IndustriesServed";
import { ServicesGrid } from "@/components/marketing/ServicesGrid";
import { CtaBand } from "@/components/marketing/CtaBand";

export const metadata = createPageMetadata({
  title: "Workplace Healthcare in Botswana",
  description:
    "Licensed mobile clinics, occupational health screenings and primary care delivered at your workplace across Botswana. Ministry of Health licensed and 100% citizen-owned.",
  path: "/",
});

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero />
      <AboutHome singleImage hideBadge />
      <ServicesGrid />
      <WhyPartner />
      <IndustriesServed />
      <CtaBand />
    </div>
  );
}
