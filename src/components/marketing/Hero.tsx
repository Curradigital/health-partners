import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[88svh] w-full items-center overflow-hidden">
      <Image
        src="/hero-doctor.webp"
        alt="A doctor in a white coat holding a stethoscope"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[75%_center] sm:object-center"
      />

      {/* Brand wash + depth vignette so the photo sits behind the text */}
      <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
      <div className="absolute inset-0 bg-accent/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_20%,rgba(2,6,23,0.55)_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-40 pb-20 sm:pt-44">
        <div className="max-w-2xl">
          <h1 className="mb-6 text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
            Healthcare that&rsquo;s
            <br />
            <span className="text-primary-foreground/95">right for you</span>
          </h1>
          <p className="mb-9 max-w-xl text-lg font-medium text-white/90 drop-shadow sm:text-xl">
            Licensed mobile clinics bringing occupational health screening and primary
            care directly to your workplace. Trusted, certified and accountable.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              className="h-14 w-full cursor-pointer border-none bg-primary-readable px-8 text-base font-semibold text-white shadow-lg hover:bg-accent-blue/90 sm:w-auto"
              render={<Link prefetch={false} href="/appointment" />}
            >
              Book a Visit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-14 w-full cursor-pointer border-white bg-white/5 px-8 text-base font-semibold text-white shadow-lg backdrop-blur-sm hover:bg-white hover:text-foreground sm:w-auto"
              render={<Link prefetch={false} href="/services" />}
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
