"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { industries } from "@/content/industries";
import { IndustryImage } from "./IndustryImage";

const edgeFadeStyle = {
  WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
  maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
};

export function IndustriesServed() {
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
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { root: track, threshold: 0, rootMargin: "0px -49% 0px -49%" },
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(industries.length - 1, index));
    cardRefs.current[clamped]?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section className="flex w-full flex-col items-center bg-background py-20 lg:py-24">
      <div className="container max-w-7xl px-5 sm:px-8">
        <Reveal
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <p className="font-script text-2xl text-accent-blue">Industries</p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-foreground lg:text-4xl">Who We Serve</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Every sector carries its own occupational risks. Our mobile clinics are built
            around them. Here is where we work most.
          </p>
        </Reveal>

        <div className="mb-8 flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Previous industry"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 max-w-[240px] flex-wrap items-center justify-center">
            {industries.map((industry, index) => (
              <button
                key={industry.slug}
                type="button"
                aria-label={`Go to ${industry.name}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className="flex h-6 w-6 items-center justify-center rounded-full cursor-pointer"
              >
                <span aria-hidden="true" className={cn('h-2 rounded-full transition-all', index === active ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/30')} />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next industry"
            onClick={() => goTo(active + 1)}
            disabled={active === industries.length - 1}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative w-full overflow-hidden" style={edgeFadeStyle}>
        <div
          ref={trackRef}
          className="no-scrollbar flex items-stretch gap-5 overflow-x-auto px-[max(20px,calc(50%-150px))] py-10"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {industries.map((industry, index) => {
            const isActive = index === active;
            return (
              <Link prefetch={false}
                key={industry.slug}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-index={index}
                href="/about#industries"
                className={cn("block w-[300px] shrink-0 cursor-pointer", isActive && "z-10")}
                style={{ scrollSnapAlign: "center" }}
              >
                <article
                  style={{ transform: isActive ? 'scale(1.04)' : 'scale(1)' }}
                  className={cn(
                    "flex h-full flex-col overflow-hidden rounded-2xl border transition-[transform,background-color] duration-300 motion-reduce:transition-none",
                    isActive
                      ? "border-primary-readable bg-primary-readable text-primary-foreground shadow-xl shadow-primary/25"
                      : "border-border bg-card hover:border-primary/40",
                  )}
                >
                  <IndustryImage
                    slug={industry.slug}
                    name={industry.name}
                    src={industry.image}
                    sizes="300px"
                    className="aspect-[16/10] w-full shrink-0"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold leading-snug">{industry.name}</h3>
                      <ArrowUpRight
                        className={cn("mt-0.5 h-5 w-5 shrink-0", isActive ? "text-primary-foreground" : "text-primary-readable")}
                      />
                    </div>

                    <span
                      className={cn("mt-3 block h-px w-10", isActive ? "bg-primary-foreground/40" : "bg-primary")}
                    />

                    <p
                      className={cn(
                        "mt-4 flex-1 text-sm leading-relaxed",
                        isActive ? "text-primary-foreground" : "text-muted-foreground",
                      )}
                    >
                      {industry.hook}
                    </p>

                    <span
                      className={cn(
                        "mt-6 inline-flex items-center gap-1.5 text-sm font-semibold",
                        isActive ? "text-primary-foreground" : "text-primary-readable",
                      )}
                    >
                      Explore this sector
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
