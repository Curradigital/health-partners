"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Stethoscope, HeartPulse, BriefcaseMedical, GraduationCap } from "lucide-react";

import { serviceCategories, type ServiceCategory } from "@/content/services";
import { cn } from "@/lib/utils";
import { fadeInUp, fadeInUpTransition, viewportOnce } from "@/lib/motion";

const icons = [ShieldCheck, Stethoscope, HeartPulse, BriefcaseMedical, GraduationCap];

export function ServicesShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex w-full flex-col items-center bg-background py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Our Core Services
          </span>
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl">Comprehensive, on-site care</h2>
        </div>

        <div className="flex flex-col gap-20 lg:gap-28">
          {serviceCategories.map((category, index) => (
            <ShowcaseRow
              key={category.slug}
              category={category}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseRow({
  category,
  index,
  reduceMotion,
}: {
  category: ServiceCategory;
  index: number;
  reduceMotion: boolean | null;
}) {
  const Icon = icons[index % icons.length];
  const isEven = index % 2 === 0;

  return (
    <div id={category.slug} className="scroll-mt-28">
      <motion.div
        className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeInUp(reduceMotion)}
        transition={fadeInUpTransition(reduceMotion)}
      >
        <div className={cn(isEven ? "lg:order-1" : "lg:order-2")}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className={cn(isEven ? "lg:order-2" : "lg:order-1")}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
            <Icon className="h-7 w-7 text-primary" />
          </div>
          <h3 className="mb-3 text-2xl font-bold text-foreground">{category.title}</h3>
          <p className="mb-6 text-muted-foreground">{category.description}</p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {category.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
