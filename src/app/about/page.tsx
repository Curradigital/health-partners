import type { Metadata } from "next";

import { executiveSummary } from "@/content/values";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description: `${executiveSummary} 100% citizen-owned, Ministry of Health licensed, and a BQA & HRDC accredited training institution.`,
  alternates: { canonical: "/about" },
};

export default function AboutUs() {
  return <AboutContent />;
}
