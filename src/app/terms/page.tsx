import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of Health Partners' website and services.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-slate max-w-none">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>This is a placeholder for the Health Partners Terms of Service. These terms outline the usage of our online platforms and procurement portal.</p>
        <h2>Medical Disclaimer</h2>
        <p>Health Partners facilitates proactive healthcare and systemic wellness coordination. We advise all patients to consult qualified medical professionals for acute emergency diagnosis and treatment.</p>
      </div>
    </div>
  );
}
