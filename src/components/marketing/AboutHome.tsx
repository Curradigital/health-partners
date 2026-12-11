import { Reveal } from "./Reveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { aboutHome } from "@/content/values";

export function AboutHome({
  showButtons = true,
  singleImage = false,
  hideBadge = false,
  imageSrc = "/photos/clinical-screening.webp",
  imageAlt = "A clinician checking a worker's oxygen saturation with a fingertip pulse oximeter",
}: {
  showButtons?: boolean;
  /** Drop the overlapping second photo and show the primary image full-width. */
  singleImage?: boolean;
  /** Hide the "100% Citizen-owned" stat badge. */
  hideBadge?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}) {

  return (
    <section className="flex w-full flex-col items-center bg-card py-20 lg:py-24">
      <div className="container max-w-7xl px-5 sm:px-8">
        <Reveal
        >
          <p className="font-script text-2xl text-accent-blue">{aboutHome.eyebrow}</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold leading-tight text-foreground lg:text-4xl">
            {aboutHome.heading}
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {aboutHome.intro}
          </p>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Photo(s) + stat badge */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div
                className={cn(
                  "relative aspect-[3/4] overflow-hidden rounded-2xl shadow-lg",
                  singleImage ? "w-full" : "w-[82%]",
                )}
              >
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
              {!singleImage && (
                <div className="absolute bottom-0 right-0 aspect-[3/4] w-[52%] overflow-hidden rounded-2xl border-4 border-card shadow-xl">
                  <Image
                    src="/photos/hearing-screening.webp"
                    alt="A clinician conducting a worker's hearing test with headphones and an audiometer"
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
              )}
              {!hideBadge && (
                <div className="absolute -bottom-6 left-0 flex h-32 w-32 flex-col items-center justify-center rounded-xl bg-accent-blue p-3 text-center text-accent-blue-foreground shadow-xl sm:h-36 sm:w-36">
                  <span className="text-4xl font-extrabold leading-none sm:text-5xl">{aboutHome.badgeValue}</span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-wide">{aboutHome.badgeLabel}</span>
                </div>
              )}
            </div>

            {/* Offer list */}
            <div>
              <h3 className="text-lg font-bold text-foreground">{aboutHome.offerHeading}</h3>
              <ul className="mt-5 space-y-3">
                {aboutHome.offerItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-foreground">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{aboutHome.closing}</p>

              {showButtons && (
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Button
                    nativeButton={false}
                    className="h-12 w-full cursor-pointer bg-primary px-7 text-sm font-semibold text-white hover:bg-primary/90 sm:w-auto"
                    render={<Link prefetch={false} href="/appointment" />}
                  >
                    Book a Visit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    nativeButton={false}
                    className="h-12 w-full cursor-pointer border-border px-7 text-sm font-semibold text-primary-readable hover:bg-primary-readable hover:text-white sm:w-auto"
                    render={<Link prefetch={false} href="/about" />}
                  >
                    About Health Partners
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
