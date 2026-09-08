import { createPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { contactInfo } from "@/content/site";
import { ContactForm } from "./ContactForm";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description: `Book a workplace visit or ask a question. Call ${contactInfo.phoneDisplay}, email ${contactInfo.email}, or message us on WhatsApp.`,
  path: "/contact",
});

export default function Contact() {
  return (
    <div className="flex w-full flex-col items-center">
      <section className="w-full border-b border-border bg-muted py-24 text-center">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
            Let&apos;s Talk
          </h1>
          <p className="text-xl text-muted-foreground">
            Tell us about your workplace and we&apos;ll help you plan an on-site health visit.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Contact details</h2>
            <div className="flex flex-col gap-4">
              <Card className="border-none bg-muted shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />
                  <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, "")}`} className="cursor-pointer font-medium text-foreground hover:text-primary">
                    {contactInfo.phoneDisplay}
                  </a>
                </CardContent>
              </Card>
              <Card className="border-none bg-muted shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <Mail className="h-5 w-5 shrink-0 text-primary" />
                  <a href={`mailto:${contactInfo.email}`} className="cursor-pointer font-medium text-foreground hover:text-primary">
                    {contactInfo.email}
                  </a>
                </CardContent>
              </Card>
              <Card className="border-none bg-muted shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
                  <Link prefetch={false}
                    href={contactInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer font-medium text-foreground hover:text-primary"
                  >
                    Message us on WhatsApp
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="md:col-span-3">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
