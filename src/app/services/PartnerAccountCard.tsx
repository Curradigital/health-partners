"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function PartnerAccountCard() {
  return (
    <Card className="overflow-hidden border-none bg-primary text-primary-foreground shadow-lg">
      <CardContent className="flex flex-col p-0 md:flex-row">
        <div className="flex w-full flex-col justify-center p-8 md:w-3/5 md:p-12">
          <h2 className="mb-4 text-3xl font-bold">A Dedicated Partner Account</h2>
          <p className="mb-8 max-w-xl text-lg text-primary-foreground/80">
            Once you partner with us, your team gets a dedicated point of contact to schedule mobile clinic visits, track screening reports, and plan ongoing workplace wellness programs.
          </p>
          <Button nativeButton={false} className="w-fit cursor-pointer bg-white px-8 font-bold text-accent hover:bg-slate-100" render={<Link href="/contact" />}>
            Talk to Our Team
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="flex w-full flex-col justify-center border-l border-white/10 bg-accent p-8 text-white md:w-2/5 md:p-12">
          <h3 className="mb-6 text-xl font-bold text-white">Ready to partner?</h3>
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); console.log("Meeting booked"); }}>
            <input type="text" placeholder="Company Name" className="rounded bg-slate-800 border-slate-700 px-4 py-3 text-white" />
            <input type="email" placeholder="HR/Director Email" className="rounded bg-slate-800 border-slate-700 px-4 py-3 text-white" />
            <Button type="submit" className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/85">
              Book a 15-Minute Intro
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
