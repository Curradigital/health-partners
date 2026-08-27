import type { Metadata } from "next";

import { ServicesShowcase } from "@/components/marketing/ServicesShowcase";
import { PartnerAccountCard } from "./PartnerAccountCard";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Occupational Health & Safety, on-site clinical services, public health, workplace wellness, and health education programs delivered at your facility across Botswana.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <div className="flex w-full flex-col items-center pb-24">
      <ServicesShowcase />

      <section className="container mx-auto mt-16 max-w-5xl px-4">
        <PartnerAccountCard />
      </section>
    </div>
  );
}
