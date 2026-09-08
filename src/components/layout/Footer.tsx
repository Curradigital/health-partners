import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";

import { siteConfig, contactInfo, footerServiceLinks, footerCompanyLinks, legalLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-accent py-16 text-slate-300">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Link prefetch={false} href="/" className="flex cursor-pointer items-center">
              <Image src="/hp-logo-icon.webp" alt={siteConfig.legalName} width={112} height={112} className="h-28 w-auto object-contain drop-shadow-lg" />
            </Link>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
            <ul className="space-y-3 text-sm">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="cursor-pointer transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
            <ul className="space-y-3 text-sm">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="cursor-pointer transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 shrink-0 text-slate-400" />
                <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, "")}`} className="cursor-pointer transition-colors hover:text-primary">
                  {contactInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 shrink-0 text-slate-400" />
                <a href={`mailto:${contactInfo.email}`} className="cursor-pointer transition-colors hover:text-primary">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 border-t border-slate-800 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            {legalLinks.map((link) => (
              <Link prefetch={false} key={link.href} href={link.href} className="cursor-pointer transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-2">
              <strong>Medical Disclaimer:</strong> Health Partners facilitates proactive healthcare and workplace wellness coordination. We advise all patients to consult qualified medical professionals for acute emergency diagnosis and treatment.
            </p>
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            </p>
          </div>
          <div className="text-slate-400">
            Built with love and brilliance by{" "}
            <a
              href="http://www.curradigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-primary underline underline-offset-2 transition-colors hover:text-white"
            >
              Curra Digital
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
