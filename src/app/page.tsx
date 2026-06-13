'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Stethoscope, BriefcaseMedical, ArrowRight, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const baseLogos = [
    { src: '/logos/media__1781302694061.png', alt: 'Botswana Qualifications Authority' },
    { src: '/logos/media__1781302694128.png', alt: 'Senn Foods' },
    { src: '/logos/media__1781302712497.png', alt: 'Ministry of Health' },
    { src: '/logos/media__1781302723065.png', alt: 'Spar' },
  ];
  // Repeat enough times to fill ultra-wide screens twice over for -50% shift
  const logos = [...baseLogos, ...baseLogos, ...baseLogos, ...baseLogos];

  return (
    <div className="w-full flex flex-col items-center">
      {/* HERO SECTION */}
      <section className="relative w-full py-24 lg:py-40 overflow-hidden flex flex-col items-center text-center min-h-[85vh] justify-center">
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 z-0 bg-slate-900/60"></div>
        
        <div className="container px-4 z-10 max-w-5xl">
          <motion.div initial="initial" animate="animate" variants={fadeIn}>
            <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-8 backdrop-blur-md border border-white/20">
              <ShieldCheck className="h-4 w-4" />
              <span>Celebrating 25 Years of Excellence</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-lg">
              Bridging the Gaps in <br className="hidden lg:block"/>
              <span className="text-sky-400">African Healthcare</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Led by advanced Family Nurse Practitioners and Public Health experts, we evolved from pioneering mobile wellness to becoming a premier supplier of international-grade medical technology and proactive corporate healthcare.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold border-none shadow-lg">
                Partner With Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-slate-900 font-semibold backdrop-blur-sm bg-white/5 shadow-lg">
                Book a Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <section className="w-full border-y border-slate-200 bg-white py-12 overflow-hidden flex flex-col items-center">
        <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8 text-center">Trusted by Industry Leaders</p>
        <div className="flex w-full relative">
          <motion.div
            className="flex space-x-20 items-center w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 35
            }}
          >
            {logos.map((logo, index) => (
              <div key={index} className="flex items-center justify-center shrink-0 w-[200px] h-[100px]">
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="max-w-full max-h-full object-contain transition-all duration-300 cursor-pointer" 
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY NURSE-LED BENTO GRID */}
      <section className="w-full py-24 bg-slate-50 flex flex-col items-center">
        <div className="container px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Nurse-Led?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our unique foundation in advanced clinical expertise allows us to design systemic wellness strategies that go beyond surface-level care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              className="md:col-span-2"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full border-none shadow-md bg-white overflow-hidden group">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Stethoscope className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">Advanced FNP Clinical Expertise</h3>
                    <p className="text-slate-600 text-lg">
                      Bridging the gap between primary care and specialized medical intervention. Our Family Nurse Practitioners bring rigorous diagnostic capability and holistic patient management to the corporate and private sector.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              className="md:col-span-1"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full border-none shadow-md bg-sky-600 text-white overflow-hidden group">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="bg-sky-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <HeartPulse className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Midwifery Excellence</h3>
                    <p className="text-sky-50 text-lg">
                      Specialized care for the first 1,000 days. Ensuring maternal and child wellness from pre-conception through early childhood.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              className="md:col-span-3"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="border-none shadow-md bg-slate-900 text-white overflow-hidden group">
                <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                  <div className="bg-slate-800 p-6 rounded-3xl shrink-0 group-hover:bg-primary transition-colors">
                    <BriefcaseMedical className="h-12 w-12 text-slate-300 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Master of Public Health (MPH) Strategy</h3>
                    <p className="text-slate-300 text-lg max-w-3xl">
                      We don't just treat symptoms; we analyze population health data to design systemic wellness strategies. Our public health expertise translates into lower absenteeism, reduced insurance premiums, and a productive national workforce.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
