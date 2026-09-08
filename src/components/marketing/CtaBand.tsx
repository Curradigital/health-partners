"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="flex w-full flex-col items-center bg-primary py-20 text-center text-primary-foreground">
      <div className="container max-w-4xl px-4">
        <h2 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
          Bring on-site healthcare to your workplace
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-white">
          Talk to our team about a mobile clinic visit tailored to your industry and workforce.
        </p>
        <div className="flex items-center justify-center">
          <Button
            size="lg"
            variant="secondary"
            nativeButton={false}
            className="h-14 w-full cursor-pointer px-8 text-lg font-semibold text-accent sm:w-auto"
            render={<Link prefetch={false} href="/contact" />}
          >
            Partner With Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
