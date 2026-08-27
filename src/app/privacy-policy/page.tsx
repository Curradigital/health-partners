import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Health Partners collects, uses, and protects personal and workplace health information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-slate max-w-none">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>This is a placeholder for the Health Partners Privacy Policy. A full legal document regarding data handling, patient privacy, and corporate wellness data protection will be provided here.</p>
        <h2>Information We Collect</h2>
        <p>We collect information to provide better healthcare coordination services to our corporate and private clients.</p>
      </div>
    </div>
  );
}
