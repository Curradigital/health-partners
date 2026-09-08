import { createPageMetadata } from "@/lib/metadata";

import { AboutContent } from "./AboutContent";

export const metadata = createPageMetadata({
  title: "About Us",
  description: "Meet Health Partners, a citizen-owned Botswana healthcare team delivering licensed mobile clinics, occupational health and workplace training.",
  path: "/about",
});

export default function AboutUs() {
  return <AboutContent />;
}
