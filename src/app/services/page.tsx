'use client';

import { motion } from 'framer-motion';
import { Stethoscope, Pill, Building2, HeartPulse, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Services() {
  const divisions = [
    {
      id: "equipment",
      title: "Medical Equipment & Turnkey Infrastructure",
      subtitle: "Engineering the Hospitals of Tomorrow",
      description: "We provide comprehensive solutions from advanced surgical theatres to state-of-the-art diagnostic technology. Our turnkey infrastructure services include ISO-certified training and maintenance protocols.",
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      action: "Request a Quote",
      color: "bg-slate-50"
    },
    {
      id: "pharma",
      title: "Pharmaceutical Supply Chain",
      subtitle: "Sovereign Health Security",
      description: "Ensuring an uninterrupted supply of critical medications. We focus heavily on Cardiology, Oncology, and Non-Communicable Diseases (NCDs) serving both institutional hospitals and the retail sector.",
      icon: <Pill className="h-8 w-8 text-white" />,
      action: "Procurement Portal",
      color: "bg-slate-900 text-white"
    },
    {
      id: "corporate",
      title: "Corporate Health & OHS (Mobile Health)",
      subtitle: "Proactive Care for a Productive Nation",
      description: "Our BOTA-accredited mobile clinics deliver executive health audits and ergonomic assessments directly to your worksite, dramatically reducing absenteeism and insurance overheads.",
      icon: <Building2 className="h-8 w-8 text-primary" />,
      action: "Calculate Savings",
      color: "bg-slate-50"
    },
    {
      id: "clinical",
      title: "Clinical & Maternal Services",
      subtitle: "The First 1,000 Days & Beyond",
      description: "Delivering primary care with tight NCD clinical management and Midwifery excellence. We ensure robust foundations for maternal and child wellness, securing the future of our nation.",
      icon: <HeartPulse className="h-8 w-8 text-white" />,
      action: "Book Consultation",
      color: "bg-sky-600 text-white"
    }
  ];

  return (
    <div className="w-full flex flex-col items-center pb-24">
      <section className="w-full bg-slate-50 py-24 text-center border-b">
        <div className="container px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Divisions & Services
          </h1>
          <p className="text-xl text-slate-600">
            A multi-disciplinary approach to healthcare.
          </p>
        </div>
      </section>

      <section className="container px-4 max-w-5xl mx-auto -mt-10">
        <div className="flex flex-col gap-6">
          {divisions.map((division, index) => (
            <motion.div
              key={division.id}
              id={division.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full"
            >
              <Card className={`border-none shadow-lg overflow-hidden group ${division.color}`}>
                <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                  <div className={`p-6 rounded-2xl shrink-0 ${division.color === 'bg-slate-50' ? 'bg-primary/10' : 'bg-white/10'}`}>
                    {division.icon}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className={`text-sm font-bold uppercase tracking-wider mb-2 ${division.color === 'bg-slate-50' ? 'text-primary' : 'text-white/70'}`}>
                      {division.subtitle}
                    </h4>
                    <h2 className="text-3xl font-bold mb-4">{division.title}</h2>
                    <p className={`text-lg mb-8 ${division.color === 'bg-slate-50' ? 'text-slate-600' : 'text-white/80'}`}>
                      {division.description}
                    </p>
                    <Button 
                      variant={division.color === 'bg-slate-50' ? 'default' : 'secondary'} 
                      className={`font-semibold ${division.color === 'bg-sky-600 text-white' ? 'text-sky-700 hover:text-sky-800' : ''}`}
                    >
                      {division.action}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
