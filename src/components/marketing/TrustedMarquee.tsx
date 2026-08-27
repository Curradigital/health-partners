"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const baseLogos = [
  { src: "/logos/media__1781302694061.png", alt: "Botswana Qualifications Authority" },
  { src: "/logos/media__1781302694128.png", alt: "Senn Foods" },
  { src: "/logos/media__1781302712497.png", alt: "Ministry of Health" },
  { src: "/logos/media__1781302723065.png", alt: "Spar" },
];

// Repeated to fill ultra-wide screens twice over for the -50% marquee shift.
const logos = [...baseLogos, ...baseLogos, ...baseLogos, ...baseLogos];

export function TrustedMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex w-full flex-col items-center overflow-hidden border-y border-border bg-card py-12">
      <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Trusted by Industry Leaders
      </p>
      <div className="relative flex w-full">
        <motion.div
          className="flex w-max items-center space-x-20"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
        >
          {logos.map((logo, index) => (
            <div key={index} className="flex h-[100px] w-[200px] shrink-0 items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={80}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
