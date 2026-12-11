import { Reveal } from "./Reveal";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  BriefcaseMedical,
  GraduationCap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { serviceCategories } from "@/content/services";

const icons = [ShieldCheck, Stethoscope, HeartPulse, BriefcaseMedical, GraduationCap];

const cards = serviceCategories.slice(0, 4);

export function ServicesGrid() {

  return (
    <section className="flex w-full flex-col items-center bg-background py-20 lg:py-24">
      <div className="container max-w-7xl px-5 sm:px-8">
        <Reveal
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="font-script text-2xl text-accent-blue">Our Services</p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-foreground lg:text-4xl">
            What makes Health Partners mobile clinics different
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Our fully mobile model means no travel disruptions, minimal downtime and a
            focused approach to health and safety in the industries that need it most.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((category, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal
                key={category.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                    style={{ objectPosition: category.imagePosition }}
                  />
                </div>

                <div className="relative flex flex-1 flex-col items-center px-6 pb-7 pt-12 text-center">
                  <span className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-full border border-primary/15 bg-card shadow-md">
                    <Icon className="h-7 w-7 text-primary-readable" />
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-foreground">{category.shortTitle}</h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {category.items.slice(0, 3).join(", ")}
                  </p>
                  <Link prefetch={false}
                    href={`/services#${category.slug}`}
                    className="mt-5 text-sm font-semibold text-primary-readable transition-colors hover:text-primary-readable/70"
                  >
                    Read More…
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            variant="outline"
            nativeButton={false}
            className="h-12 cursor-pointer border-border px-8 text-sm font-semibold text-primary-readable hover:bg-primary-readable hover:text-white"
            render={<Link prefetch={false} href="/services" />}
          >
            View all services
          </Button>
        </div>
      </div>
    </section>
  );
}
