import Link from "next/link";
import { Building2, ShieldCheck, Award } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#0F172A] text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center mb-6">
              <img src="/hp-logo-icon.png" alt="Health Partners Logo" className="h-28 w-auto object-contain drop-shadow-lg" />
            </Link>
            <p className="text-sm text-slate-400 mb-6">
              25 Years of Excellence. Bridging the Gaps in African Healthcare with advanced clinical expertise and international infrastructure.
            </p>
            <div className="flex items-center space-x-3 text-sky-400 text-sm font-medium">
              <Award className="h-5 w-5" />
              <span>100% Citizen-Owned</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Divisions</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services#equipment" className="hover:text-primary transition-colors">Medical Equipment & Infrastructure</Link></li>
              <li><Link href="/services#pharma" className="hover:text-primary transition-colors">Pharmaceutical Supply Chain</Link></li>
              <li><Link href="/services#corporate" className="hover:text-primary transition-colors">Corporate Health & OHS</Link></li>
              <li><Link href="/services#clinical" className="hover:text-primary transition-colors">Clinical & Maternal Services</Link></li>
            </ul>
          </div>

          {/* Knowledge Hub */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Knowledge Hub</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/knowledge-hub#corporate" className="hover:text-primary transition-colors">Corporate Health Insights</Link></li>
              <li><Link href="/knowledge-hub#chronic" className="hover:text-primary transition-colors">Chronic Disease Prevention</Link></li>
              <li><Link href="/knowledge-hub#maternal" className="hover:text-primary transition-colors">Maternal & Child Wellness</Link></li>
              <li><Link href="/knowledge-hub#ask" className="hover:text-primary transition-colors">Ask an FNP</Link></li>
            </ul>
          </div>

          {/* Contact & Trust */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Corporate Office</h4>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-start space-x-3">
                <Building2 className="h-5 w-5 text-slate-500 shrink-0" />
                <span>Gaborone, Botswana<br/>Plot 1234, Health Plaza</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal, Compliance & Trust Vault */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700">ISO 9001:2015 Compliant</span>
            <span className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700">Ministry of Health Licensed</span>
            <span className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700">BOTA Accredited</span>
          </div>

          <div className="flex space-x-6 text-sm">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>

        <div className="mt-12 text-xs text-slate-500 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="max-w-2xl">
            <p className="mb-2"><strong>Medical Disclaimer:</strong> Health Partners facilitates proactive healthcare and systemic wellness coordination. We advise all patients to consult qualified medical professionals for acute emergency diagnosis and treatment.</p>
            <p>&copy; {new Date().getFullYear()} Health Partners (Pty) Ltd. All rights reserved.</p>
          </div>
          <div className="text-slate-400">
            Built with love and brilliance by <a href="http://www.curradigital.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors underline underline-offset-2">Curra Digital</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
