'use client';

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Mail, MapPin, Clock, Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig, primaryNav, contactInfo } from "@/content/site";

const navLinks = [{ label: "Home", href: "/" }, ...primaryNav];

const telHref = `tel:${contactInfo.phonePrimary.replace(/\s+/g, "")}`;

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  // Routes whose page starts with a full-bleed hero the header sits transparently over.
  const isHome = pathname === "/" || pathname === "/about";

  return (
    <header
      className={cn(
        "z-50 w-full",
        isHome ? "absolute inset-x-0 top-0" : "sticky top-0 bg-card shadow-sm",
      )}
    >
      {/* Top contact bar */}
      <div className="hidden bg-primary-readable text-primary-foreground md:block">
        <div className="mx-auto flex h-11 max-w-7xl items-center gap-8 px-6 text-[13px] font-medium">
          <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
              <Mail className="h-3.5 w-3.5" />
            </span>
            {contactInfo.email}
          </a>
          <span className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            {contactInfo.addressShort}
          </span>
          <span className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
              <Clock className="h-3.5 w-3.5" />
            </span>
            {contactInfo.businessHours}
          </span>
        </div>
      </div>

      {/* Main nav row */}
      <div
        className={cn(
          "w-full",
          isHome ? "text-white" : "border-b border-border text-foreground",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
          <Link prefetch={false} href="/" className="flex shrink-0 items-center" aria-label={siteConfig.legalName}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5">
              <Image
                src="/health-partners-logo.webp"
                alt={siteConfig.legalName}
                width={56}
                height={56}
                className="h-full w-full object-contain"
                priority
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link prefetch={false}
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-[15px] font-medium transition-colors",
                    isHome ? "hover:text-white/80" : "hover:text-primary",
                    active && "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={telHref} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                <Phone className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className={cn("text-xs font-medium", isHome ? "text-white/80" : "text-muted-foreground")}>
                  Get In Touch
                </span>
                <span className="text-base font-bold">{contactInfo.phonePrimary}</span>
              </span>
            </a>
          </div>

          {/* Mobile */}
          <div className="flex items-center lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("cursor-pointer", isHome && "text-white hover:bg-white/10 hover:text-white")}
                  />
                }
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw] max-w-[360px] bg-card p-6">
                <Link prefetch={false} href="/" onClick={() => setIsOpen(false)} className="mt-1 flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-black/5">
                    <Image src="/health-partners-logo.webp" alt={siteConfig.legalName} width={40} height={40} className="h-full w-full object-contain" />
                  </span>
                  <span className="text-base font-bold uppercase tracking-tight text-foreground">{siteConfig.name}</span>
                </Link>

                <div className="mt-8 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link prefetch={false}
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="border-b border-border py-3 text-lg font-semibold text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <a
                    href={telHref}
                    className="mt-5 flex items-center gap-3 rounded-xl bg-secondary px-4 py-3"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs text-muted-foreground">Get In Touch</span>
                      <span className="font-bold">{contactInfo.phonePrimary}</span>
                    </span>
                  </a>
                  <Button nativeButton={false} className="mt-3 h-11 w-full cursor-pointer justify-center font-semibold" render={<Link prefetch={false} href="/appointment" onClick={() => setIsOpen(false)} />}>
                    Book a Visit
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
