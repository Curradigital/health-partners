"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Accessibility, ShieldCheck, HeartHandshake, ClipboardCheck, Check } from "lucide-react";

import { AboutHome } from "@/components/marketing/AboutHome";
import { IndustryExplorer } from "@/components/marketing/IndustryExplorer";
import { industriesIntro } from "@/content/industries";
import { trustBadges } from "@/content/trust-badges";
import {
  aboutHero,
  whoWeAre,
  visionMission,
  aboutGoals,
  aboutObjectives,
  aboutValues,
  whyMobileHealth,
} from "@/content/about";
import { fadeInUp, fadeInUpTransition, viewportOnce } from "@/lib/motion";

const valueIcons = [Accessibility, ShieldCheck, HeartHandshake, ClipboardCheck];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-script text-2xl text-accent-blue">{children}</p>;
}

export function AboutContent() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex w-full flex-col items-center">
      {/* Hero */}
      <section className="relative isolate flex min-h-[85svh] w-full items-center overflow-hidden">
        <Image src="/hero-cover.webp" alt="A Health Partners clinician preparing for a workplace visit" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-primary/55 mix-blend-multiply" />
        <div className="absolute inset-0 bg-slate-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_20%,rgba(2,6,23,0.6)_100%)]" />
        <motion.div
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-16 sm:px-10"
          initial="hidden"
          animate="visible"
          variants={fadeInUp(reduceMotion)}
          transition={fadeInUpTransition(reduceMotion)}
        >
          <h1 className="text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
            About <span className="text-primary-foreground/90">Us</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-white/90 drop-shadow sm:text-xl">
            {aboutHero.subtitle}
          </p>
        </motion.div>
      </section>

      {/* Who We Are */}
      <section className="flex w-full flex-col items-center bg-background py-20 lg:py-24">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <motion.div
              className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-lg lg:mx-0"
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion)}
            >
              <Image
                src="/who-we-are.webp"
                alt="A Health Partners clinician updating patient records at a workplace clinic"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion, 0.12)}
            >
              <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
              <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">{whoWeAre.heading}</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                {whoWeAre.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {trustBadges.map((badge) => (
                  <li key={badge.label} className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {badge.label}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Goals & Objectives */}
      <section className="flex w-full flex-col items-center bg-card py-20 lg:py-24">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {[visionMission.vision, visionMission.mission, aboutGoals].map((block, index) => (
              <motion.div
                key={block.heading}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeInUp(reduceMotion)}
                transition={fadeInUpTransition(reduceMotion, index * 0.1)}
                className="border-l-4 border-primary pl-6"
              >
                <Eyebrow>{block.eyebrow}</Eyebrow>
                <h2 className="mt-2 text-2xl font-bold text-foreground lg:text-3xl">{block.heading}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{block.body}</p>
              </motion.div>
            ))}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion, 0.3)}
              className="border-l-4 border-primary pl-6"
            >
              <Eyebrow>{aboutObjectives.eyebrow}</Eyebrow>
              <h2 className="mt-2 text-2xl font-bold text-foreground lg:text-3xl">{aboutObjectives.heading}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{aboutObjectives.lead}</p>
              <ul className="mt-4 space-y-2.5">
                {aboutObjectives.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="relative isolate flex w-full flex-col items-center overflow-hidden py-20 lg:py-24">
        <Image src="/services/wellness.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-background/92" />
        <div className="container relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp(reduceMotion)}
            transition={fadeInUpTransition(reduceMotion)}
          >
            <Eyebrow>{aboutValues.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">{aboutValues.heading}</h2>
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {aboutValues.items.map((item, index) => {
                const Icon = valueIcons[index % valueIcons.length];
                return (
                  <div key={item.title} className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-primary">{item.title}</h3>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Health Partners Mobile Medical Services */}
      <AboutHome showButtons={false} singleImage hideBadge />

      {/* Why Choose Mobile Health */}
      <section className="flex w-full flex-col items-center bg-card py-20 lg:py-24">
        <div className="container mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion)}
            >
              <Eyebrow>{whyMobileHealth.eyebrow}</Eyebrow>
              <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">{whyMobileHealth.heading}</h2>
              <ul className="mt-6 space-y-3.5">
                {whyMobileHealth.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 text-base text-foreground">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="font-semibold">{item.label}:</strong> {item.body}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">{whyMobileHealth.closing}</p>
            </motion.div>

            <motion.div
              className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-lg lg:mx-0 lg:ml-auto"
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion, 0.12)}
            >
              <Image
                src="/why-choose-us.webp"
                alt="Two business partners shaking hands outside an office building"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section id="industries" className="flex w-full scroll-mt-24 flex-col items-center bg-muted py-20 lg:py-24">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            className="mx-auto mb-14 max-w-3xl text-center"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp(reduceMotion)}
            transition={fadeInUpTransition(reduceMotion)}
          >
            <Eyebrow>Industries</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">Who We Serve</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{industriesIntro}</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp(reduceMotion)}
            transition={fadeInUpTransition(reduceMotion)}
          >
            <IndustryExplorer />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
