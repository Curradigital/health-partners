import { createPageMetadata } from "@/lib/metadata";

import { ServicesShowcase } from "@/components/marketing/ServicesShowcase";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Occupational Health & Safety, on-site clinical services, public health, workplace wellness, and health education programs delivered at your facility across Botswana.",
  path: "/services",
});

export default function Services() {
  return (
    <div className="flex w-full flex-col items-center pb-24">
      <ServicesShowcase />
    </div>
  );
}
