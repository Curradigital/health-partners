"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, MapPinned, GraduationCap, HandHeart, ClipboardCheck, Workflow } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { executiveSummary, teamSummary, whyPartnerItems } from "@/content/values";
import { trustBadges } from "@/content/trust-badges";
import { fadeInUp, fadeInUpTransition, viewportOnce } from "@/lib/motion";

const credentialIcons = [ShieldCheck, MapPinned, GraduationCap];
const whyPartnerIcons = [HandHeart, MapPinned, ClipboardCheck, Workflow];
const highlightedIndex = 1;

export function AboutContent() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex w-full flex-col items-center">
      <section className="relative flex w-full flex-col items-center overflow-hidden bg-accent py-24 text-center lg:py-32">
        <motion.div
          className="container z-10 mx-auto max-w-4xl px-4 text-center"
          initial="hidden"
          animate="visible"
          variants={fadeInUp(reduceMotion)}
          transition={fadeInUpTransition(reduceMotion)}
        >
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white lg:text-6xl">
            About <span className="text-primary">Health Partners</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-slate-300">
            {executiveSummary}
          </p>
        </motion.div>
      </section>

      <section className="flex w-full flex-col items-center bg-background py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-24 grid grid-cols-1 gap-16 md:grid-cols-2 md:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion)}
            >
              <h2 className="mb-6 text-3xl font-bold text-foreground">Our Team</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{teamSummary}</p>
            </motion.div>
            <motion.div
              className="grid grid-cols-1 gap-4 sm:grid-cols-1"
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeInUp(reduceMotion)}
              transition={fadeInUpTransition(reduceMotion, 0.15)}
            >
              {trustBadges.map((badge, index) => {
                const Icon = credentialIcons[index % credentialIcons.length];
                return (
                  <Card key={badge.label} className="border-none bg-muted shadow-sm">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-lg font-semibold text-foreground">{badge.label}</span>
                    </CardContent>
                  </Card>
                );
              })}
            </motion.div>
          </div>

          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Why Partner With Us?</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {whyPartnerItems.map((item, index) => {
              const Icon = whyPartnerIcons[index % whyPartnerIcons.length];
              const isHighlighted = index === highlightedIndex;
              return (
                <motion.div
                  key={item.slug}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInUp(reduceMotion)}
                  transition={fadeInUpTransition(reduceMotion, index * 0.15)}
                >
                  <Card
                    className={`h-full border-none shadow-sm ${
                      isHighlighted ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <CardContent className="p-8">
                      <div
                        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${
                          isHighlighted ? "bg-primary-foreground/10" : "bg-secondary"
                        }`}
                      >
                        <Icon className={`h-7 w-7 ${isHighlighted ? "text-primary-foreground" : "text-primary"}`} />
                      </div>
                      <h3 className={`mb-3 text-xl font-bold ${isHighlighted ? "text-primary-foreground" : "text-foreground"}`}>
                        {item.title}
                      </h3>
                      <p className={isHighlighted ? "text-primary-foreground/80" : "text-muted-foreground"}>{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
