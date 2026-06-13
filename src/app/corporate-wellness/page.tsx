'use client';

import { motion } from 'framer-motion';
import { ArrowDownToLine, CheckCircle2, TrendingDown, ArrowRight, Calculator, CalendarClock, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CorporateWellness() {
  return (
    <div className="w-full flex flex-col items-center pb-24">
      {/* HERO PITCH */}
      <section className="w-full bg-[#0F172A] py-24 text-center border-b">
        <div className="container px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-sky-500/20 text-sky-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-8">
            <span>Enterprise B2B Solutions</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Protect Your Workforce.<br />
            <span className="text-primary">Protect Your Bottom Line.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Proactive corporate health isn't a perk; it's a strategic asset. Reduce absenteeism, lower insurance premiums, and enhance compliance with BOTA-accredited health audits.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold">
              <Calculator className="mr-2 h-5 w-5" />
              Calculate Your Savings
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-slate-600 text-white hover:bg-slate-800 font-semibold">
              <CalendarClock className="mr-2 h-5 w-5" />
              Book a 15-Minute Intro
            </Button>
          </div>
        </div>
      </section>

      {/* COMPARISON VISUAL */}
      <section className="container px-4 max-w-5xl mx-auto py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">The Paradigm Shift in Corporate Health</h2>
          <p className="text-lg text-slate-600">Why leading enterprises are moving away from reactive medical models.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-red-100 bg-red-50/50 shadow-none">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingDown className="h-8 w-8 text-red-500" />
                <h3 className="text-2xl font-bold text-slate-900">Old Model</h3>
              </div>
              <p className="text-sm font-semibold text-red-600 uppercase tracking-widest mb-6">Reactive & High Cost</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-200 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-sm font-bold">✕</div>
                  <span className="text-slate-700">Wait for illness to strike, leading to unplanned downtime.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-200 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-sm font-bold">✕</div>
                  <span className="text-slate-700">Employees take full days off to visit off-site clinics.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-200 text-red-600 flex items-center justify-center shrink-0 mt-0.5 text-sm font-bold">✕</div>
                  <span className="text-slate-700">Unmanaged NCDs driving up annual insurance premiums.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-sky-100 bg-sky-50/50 shadow-none ring-2 ring-sky-500 ring-offset-2">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="h-8 w-8 text-sky-600" />
                <h3 className="text-2xl font-bold text-slate-900">Health Partners Model</h3>
              </div>
              <p className="text-sm font-semibold text-sky-600 uppercase tracking-widest mb-6">Proactive & Zero Disruption</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-sky-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Proactive screening catches issues before they escalate.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-sky-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">On-site mobile clinics mean zero work disruption.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-sky-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Strategic NCD management lowers long-term insurance costs.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ROI & B2B PORTAL CALLOUT */}
      <section className="container px-4 max-w-6xl mx-auto">
        <Card className="border-none shadow-lg bg-primary overflow-hidden text-white">
          <CardContent className="p-0 flex flex-col md:flex-row">
            <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-4">Enterprise Procurement Portal</h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl">
                Streamline your medical equipment and pharmaceutical supply chain. Our B2B portal offers dedicated account management, transparent quoting, and ISO-certified tracking.
              </p>
              <Button className="w-fit bg-white text-primary hover:bg-slate-100 font-bold px-8">
                Access Client Portal
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="w-full md:w-2/5 bg-slate-900 p-8 md:p-12 flex flex-col justify-center border-l border-white/10">
              <h3 className="text-xl font-bold mb-6 text-white">Ready to partner?</h3>
              <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); console.log("Meeting booked"); }}>
                <input type="text" placeholder="Company Name" className="px-4 py-3 rounded bg-slate-800 border-slate-700 text-white" />
                <input type="email" placeholder="HR/Director Email" className="px-4 py-3 rounded bg-slate-800 border-slate-700 text-white" />
                <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 font-semibold">
                  Book a 15-Minute Intro
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
