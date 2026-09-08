import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Factory,
  GraduationCap,
  HardHat,
  Mountain,
  Package,
  Plane,
  ShieldCheck,
  Truck,
  Utensils,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Placeholder mode. While `true`, every industry shows a tinted icon block
 * instead of a photo. Add real photos at `public/industries/<slug>.jpg`, then
 * set this to `false` — both the home carousel and the About explorer use this
 * component, so one flip switches everything over.
 */
export const USE_INDUSTRY_PLACEHOLDER = false;

const iconBySlug: Record<string, LucideIcon> = {
  construction: HardHat,
  mining: Mountain,
  manufacturing: Factory,
  logistics: Truck,
  "food-hospitality": Utensils,
  aviation: Plane,
  education: GraduationCap,
  warehousing: Package,
  security: ShieldCheck,
  "any-business": Building2,
};

export function IndustryImage({
  slug,
  name,
  src,
  className,
  sizes = "(max-width: 1024px) 100vw, 400px",
}: {
  slug: string;
  name: string;
  src: string;
  className?: string;
  sizes?: string;
}) {
  const Icon = iconBySlug[slug] ?? Building2;

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {USE_INDUSTRY_PLACEHOLDER ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-secondary to-primary/15">
          <Icon className="h-10 w-10 text-primary/45" strokeWidth={1.5} />
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-primary/45">
            {name}
          </span>
        </div>
      ) : (
        <Image src={src} alt={`${name} workplace`} fill sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}
