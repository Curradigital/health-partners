"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeIn = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6 },
  };

  return (
    <section className="relative w-full px-4 pb-10 pt-2 sm:px-6 lg:px-8">
      <div className="relative isolate flex min-h-[72dvh] items-center overflow-hidden rounded-3xl lg:min-h-[76dvh]">
        <Image
          src="/hero-cover.jpg"
          alt="A team of colleagues celebrating together with raised arms in a bright open-plan office"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Faint overlay: flat tint + subtle edge vignette so the photo sits behind the text */}
        <div className="absolute inset-0 bg-slate-950/68" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,6,23,0.5)_100%)]" />

        <div className="container relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <motion.div className="mx-auto max-w-3xl text-center" initial="initial" animate="animate" variants={fadeIn}>
            <h1 className="mx-auto mb-10 max-w-3xl text-5xl font-bold leading-[1.04] text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              Healthcare that&rsquo;s right for you.
            </h1>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                className="h-14 w-full cursor-pointer border-none px-8 text-lg font-semibold shadow-lg sm:w-auto"
                render={<Link href="/contact" />}
              >
                Plan a workplace visit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="h-14 w-full cursor-pointer border-white bg-white/5 px-8 text-lg font-semibold text-white shadow-lg backdrop-blur-sm hover:bg-white hover:text-accent sm:w-auto"
                render={<Link href="/services" />}
              >
                Explore our services
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
