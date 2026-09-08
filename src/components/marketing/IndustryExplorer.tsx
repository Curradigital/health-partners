"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronRight, Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { industries, type Industry } from "@/content/industries";
import { IndustryImage } from "./IndustryImage";

const microLabel = "text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

function DetailImage({ industry, className }: { industry: Industry; className?: string }) {
  return (
    <IndustryImage
      slug={industry.slug}
      name={industry.name}
      src={industry.image}
      sizes="(max-width: 1024px) 100vw, 620px"
      className={cn("rounded-xl", className)}
    />
  );
}

function HazardRun({ hazards }: { hazards: string[] }) {
  return (
    <p className="text-xs uppercase leading-relaxed tracking-[0.15em] text-foreground/70">
      {hazards.join("  ·  ")}
    </p>
  );
}

function ScreeningList({ screenings }: { screenings: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {screenings.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function IndustryExplorer() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  // `active` can be -1 when every mobile accordion row is collapsed; the desktop
  // panel falls back to the first sector in that case.
  const current = industries[active] ?? industries[0];

  return (
    <div>
      {/* Desktop: index rail + detail panel */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(240px,300px)_1fr] lg:gap-12">
        <ul className="border-y border-border">
          {industries.map((industry, index) => {
            const isActive = index === active;
            return (
              <li key={industry.slug} className={cn(index > 0 && "border-t border-border")}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={isActive}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 py-3.5 pr-2 pl-4 text-left text-[15px] transition-colors",
                    "border-l-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted",
                    isActive
                      ? "border-l-primary font-semibold text-primary"
                      : "border-l-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {industry.name}
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-all",
                      isActive ? "translate-x-0 text-primary opacity-100" : "-translate-x-1 opacity-0",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="min-h-[26rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <DetailImage industry={current} className="aspect-[16/10] w-full" />

              <h3 className="mt-6 text-2xl font-bold text-foreground">{current.name}</h3>

              <div className="mt-3">
                <span className={cn(microLabel, "block")}>Key hazards</span>
                <div className="mt-1.5">
                  <HazardRun hazards={current.hazards} />
                </div>
              </div>

              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{current.description}</p>

              <div className="mt-6">
                <span className={cn(microLabel, "block")}>On-site screenings</span>
                <div className="mt-3">
                  <ScreeningList screenings={current.screenings} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: accordion */}
      <ul className="border-y border-border lg:hidden">
        {industries.map((industry, index) => {
          const isOpen = index === active;
          const panelId = `industry-panel-${industry.slug}`;
          return (
            <li key={industry.slug} className={cn(index > 0 && "border-t border-border")}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActive(isOpen ? -1 : index)}
                className="flex w-full items-start justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
              >
                <span>
                  <span className={cn("block text-base font-semibold", isOpen ? "text-primary" : "text-foreground")}>
                    {industry.name}
                  </span>
                  <span className="mt-1.5 block">
                    <HazardRun hazards={industry.hazards} />
                  </span>
                </span>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-primary">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
                    exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6">
                      <DetailImage industry={industry} className="aspect-[16/10] w-full" />
                      <p className="mt-4 leading-relaxed text-muted-foreground">{industry.description}</p>
                      <span className={cn(microLabel, "mt-5 block")}>On-site screenings</span>
                      <div className="mt-3">
                        <ScreeningList screenings={industry.screenings} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
