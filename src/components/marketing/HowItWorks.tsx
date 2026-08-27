"use client";

import { motion, useReducedMotion } from "framer-motion";

import { howItWorksSteps } from "@/content/values";

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex w-full flex-col items-center bg-accent py-24 text-white">
      <div className="container max-w-6xl px-4">
        <div className="mb-20 text-center">
          <h2 className="mb-4 text-4xl font-bold">
            Tailored occupational health, in three steps
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/80">
            From first call to a full wellness plan for your workforce.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
          <div
            aria-hidden
            className="absolute top-8 left-0 right-0 hidden h-px bg-white/20 md:block"
          />
          {howItWorksSteps.map((item, index) => (
            <motion.div
              key={item.step}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.15 }}
            >
              <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/30 bg-accent text-2xl font-bold">
                {item.step}
              </div>
              <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
              <p className="text-white/80">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
