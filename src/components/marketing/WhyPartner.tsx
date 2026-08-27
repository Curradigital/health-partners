"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HandHeart, MapPinned, ClipboardCheck, Workflow } from "lucide-react";

import { whyPartnerItems } from "@/content/values";

const icons = [HandHeart, MapPinned, ClipboardCheck, Workflow];

function IconBadge({ index }: { index: number }) {
  const Icon = icons[index % icons.length];
  return (
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md">
      <Icon className="h-8 w-8 text-primary" />
    </div>
  );
}

export function WhyPartner() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex w-full flex-col items-center bg-background py-20 lg:py-24">
      <div className="container max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <div className="mb-5 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">Why Health Partners</p>
            <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-foreground lg:text-5xl">Healthcare that works around your business</h2>
          </div>
          <p className="mx-auto mb-16 max-w-3xl text-center text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We bring licensed clinical care to your premises, helping employees access care while your business keeps moving.
          </p>

          {/* Desktop: single row, icons pop out over the box's top edge */}
          <div className="hidden lg:block">
            <div className="relative z-10 -mb-10 grid grid-cols-4 gap-x-8 px-10">
              {whyPartnerItems.map((item, index) => (
                <IconBadge key={item.slug} index={index} />
              ))}
            </div>
            <div className="rounded-3xl bg-primary px-10 pb-14 pt-16 text-left text-primary-foreground">
              <div className="grid grid-cols-4 gap-x-8">
                {whyPartnerItems.map((item) => (
                  <div key={item.slug}>
                    <h3 className="mb-3 text-lg font-semibold leading-snug">{item.title}</h3>
                    <p className="text-base leading-relaxed text-primary-foreground/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/tablet: icon + title + description stacked together, fully inside the box */}
          <div className="rounded-[2rem] bg-primary px-8 py-14 text-center text-primary-foreground lg:hidden">
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-8">
              {whyPartnerItems.map((item, index) => (
                <div key={item.slug} className="flex flex-col items-center text-center">
                  <div className="mb-5">
                    <IconBadge index={index} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mx-auto max-w-sm text-base leading-relaxed text-primary-foreground/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
