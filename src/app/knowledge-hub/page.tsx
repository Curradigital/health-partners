'use client';

import { motion } from 'framer-motion';
import { Search, ChevronRight, UserRound, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function KnowledgeHub() {
  return (
    <div className="w-full flex flex-col items-center pb-24">
      {/* HEADER */}
      <section className="w-full bg-[#0F172A] py-24 text-center border-b">
        <div className="container px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Empowering Botswana Through <span className="text-primary">Health Literacy</span>
          </h1>
          <div className="relative max-w-2xl mx-auto mt-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <Input 
              type="text" 
              placeholder="Search health topics, corporate wellness, or maternal care..." 
              className="w-full pl-12 pr-4 py-6 text-lg rounded-full bg-slate-800 border-slate-700 text-white focus-visible:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* FEATURED PILLAR */}
      <section className="container px-4 max-w-6xl mx-auto -mt-10 mb-20 z-10">
        <Card className="border-none shadow-xl overflow-hidden">
          <CardContent className="p-0 flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 relative min-h-[300px] bg-slate-100">
              <img 
                src="/knowledge-hub-featured.jpg" 
                alt="Corporate Wellness Health Assessment" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Featured Pillar</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                The Invisible Cost: How Unmanaged Hypertension Impacts Productivity in the Botswana Workforce
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                A deep dive into systemic corporate health strategies and why proactive screening is more cost-effective than reactive treatment.
              </p>
              <Button className="w-fit" variant="outline">
                Read Full Report
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CATEGORIZED GRID */}
      <section className="container px-4 max-w-6xl mx-auto mb-20">
        <h3 className="text-2xl font-bold text-slate-900 mb-8">Browse by Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-xl border-b pb-2">Corporate Health/OHS</h4>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">Ergonomic Assessments Guide</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">Reducing Absenteeism via Audits</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">OHS Compliance Checklist</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-xl border-b pb-2">Chronic Disease Prevention</h4>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">Managing NCDs in the Workplace</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">Cardiology Supply Chain Protocols</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-xl border-b pb-2">Maternal/Child Wellness</h4>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">The First 1,000 Days Framework</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
            <a href="#" className="flex items-center justify-between group py-2">
              <span className="text-slate-600 group-hover:text-primary transition-colors">Midwifery Excellence Standards</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-primary" />
            </a>
          </div>
        </div>
      </section>

      {/* ASK AN FNP WIDGET */}
      <section className="container px-4 max-w-3xl mx-auto">
        <Card className="border border-slate-200 shadow-sm bg-primary/5">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg">
              <UserRound className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ask an FNP</h3>
            <p className="text-slate-600 mb-8">
              Submit an anonymous health or workplace safety question. Our Advanced Family Nurse Practitioners are here to provide evidence-based guidance.
            </p>
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); console.log("FNP Question submitted"); }}>
              <Input type="text" placeholder="Topic (e.g., Ergonomics, Hypertension)" className="bg-white" />
              <textarea 
                className="flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Type your question here..."
              ></textarea>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                Submit Anonymously
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
