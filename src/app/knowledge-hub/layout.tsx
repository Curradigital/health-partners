import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Health literacy resources for Botswana workplaces — occupational health and safety, chronic disease prevention, and maternal & child wellness guides.",
  alternates: { canonical: "/knowledge-hub" },
};

export default function KnowledgeHubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
