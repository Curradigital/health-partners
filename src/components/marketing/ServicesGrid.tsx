"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  BriefcaseMedical,
  GraduationCap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { serviceCategories } from "@/content/services";

const icons = [ShieldCheck, Stethoscope, HeartPulse, BriefcaseMedical, GraduationCap];
const edgeFadeStyle = {
  WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
  maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
};

export function ServicesGrid() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setActive(index);
          }
        });
      },
      { root: track, threshold: 0, rootMargin: "0px -49% 0px -49%" }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(serviceCategories.length - 1, index));
    cardRefs.current[clamped]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section className="flex w-full flex-col items-center bg-background py-20 lg:py-24">
      <div className="container max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">What we provide</p>
          <h2 className="mb-5 text-4xl font-bold leading-tight text-foreground lg:text-5xl">Care for healthier, safer workplaces</h2>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Occupational health, primary care, and wellness services delivered on-site, wherever your workforce is.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous service"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {serviceCategories.map((category, index) => (
              <button
                key={category.slug}
                type="button"
                aria-label={`Go to ${category.shortTitle}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all",
                  index === active ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next service"
            onClick={() => goTo(active + 1)}
            disabled={active === serviceCategories.length - 1}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative w-full overflow-hidden" style={edgeFadeStyle}>
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-7 overflow-x-auto px-[max(20px,calc(50%-180px))]"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {serviceCategories.map((category, index) => {
            const Icon = icons[index % icons.length];
            const isActive = index === active;
            return (
              <Link
                key={category.slug}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-index={index}
                href={`/services#${category.slug}`}
                className={cn("block w-[calc(100vw-40px)] max-w-[360px] shrink-0 cursor-pointer", isActive && "z-10")}
                style={{ scrollSnapAlign: "center" }}
              >
                <motion.div
                  animate={{ scale: isActive ? 1.08 : 1 }}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
                >
                  <Card className="h-full border-none shadow-md transition-shadow hover:shadow-xl">
                    <CardContent className="flex h-full flex-col p-8">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="mb-3 text-2xl font-semibold leading-snug text-foreground">{category.shortTitle}</h3>
                      <p className="mb-7 flex-1 text-base leading-relaxed text-muted-foreground">{category.description}</p>
                      <span className="inline-flex items-center gap-1.5 text-base font-semibold text-primary">
                        Learn more
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
