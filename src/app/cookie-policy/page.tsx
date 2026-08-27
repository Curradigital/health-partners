import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Health Partners uses cookies and similar technologies on this website.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicy() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
      <div className="prose prose-slate max-w-none">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>This is a placeholder for the Health Partners Cookie Policy. It explains how we use cookies and similar tracking technologies to improve our enterprise procurement portal and ensure security compliance.</p>
        <h2>What are Cookies?</h2>
        <p>Cookies are small text files placed on your device to help us recognize you and optimize your experience.</p>
      </div>
    </div>
  );
}
