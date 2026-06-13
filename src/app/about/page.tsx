'use client';

import { motion } from 'framer-motion';
import { Award, Target, Users, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutUs() {
  const stats = [
    { value: "25+", label: "Years of Excellence" },
    { value: "100%", label: "Citizen Owned" },
    { value: "50+", label: "Corporate Partners" },
    { value: "1M+", label: "Lives Impacted" },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      <section className="relative w-full bg-[#0F172A] py-24 lg:py-32 overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="container px-4 z-10 max-w-4xl text-center">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Global Standards, <span className="text-primary">Local Expertise.</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A 25-year legacy of 100% citizen-owned innovation, addressing the evolving medical landscape in Africa with multi-disciplinary power.
          </p>
        </div>
      </section>

      <section className="w-full py-24 bg-white flex flex-col items-center">
        <div className="container px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-medium text-slate-600 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Evolution</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Health Partners began as a pioneering mobile wellness initiative, recognizing early on that proactive care was the missing link in Botswana's corporate sector. 
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Over 25 years, we have grown into a multi-disciplinary powerhouse, leveraging advanced Family Nurse Practitioner (FNP) clinical expertise and Master of Public Health (MPH) strategy to deliver international-grade medical technology and systemic wellness solutions.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="bg-slate-50 border-none shadow-sm">
                <CardContent className="p-6">
                  <ShieldCheck className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-bold text-xl mb-2">Integrity</h3>
                  <p className="text-slate-600">Uncompromising adherence to international medical standards.</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-50 border-none shadow-sm translate-y-0 sm:translate-y-8">
                <CardContent className="p-6">
                  <Target className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-bold text-xl mb-2">Proactivity</h3>
                  <p className="text-slate-600">Preventing illness before it disrupts lives and operations.</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-50 border-none shadow-sm">
                <CardContent className="p-6">
                  <Award className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-bold text-xl mb-2">Excellence</h3>
                  <p className="text-slate-600">Delivering premier infrastructure and turnkey solutions.</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-50 border-none shadow-sm translate-y-0 sm:translate-y-8">
                <CardContent className="p-6">
                  <Users className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-bold text-xl mb-2">Community</h3>
                  <p className="text-slate-600">Rooted in Botswana, building a healthier nation.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
