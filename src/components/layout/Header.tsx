'use client';

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig, primaryNav } from "@/content/site";

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 rounded-full border border-border bg-card/80 px-5 shadow-lg backdrop-blur-md">
        <Link href="/" className="flex shrink-0 items-center cursor-pointer">
          <Image src="/hp-logo.png" alt={siteConfig.legalName} width={160} height={56} className="h-12 w-auto object-contain" priority />
        </Link>

        <div className="hidden items-center space-x-3 lg:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {primaryNav.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href={link.href} />}>
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ml-1 flex items-center space-x-2 border-l border-border pl-4">
            <Button variant="ghost" nativeButton={false} className="cursor-pointer font-semibold" render={<Link href="/sign-in" />}>
              Client Login
            </Button>
            <Button nativeButton={false} className="cursor-pointer font-semibold" render={<Link href="/contact" />}>
              Partner With Us
            </Button>
          </div>
        </div>

        <div className="flex items-center lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="cursor-pointer md:hidden" />}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="mt-6 flex flex-col gap-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="border-b border-border pb-2 text-lg font-semibold">
                  Home
                </Link>
                {primaryNav.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="border-b border-border pb-2 text-lg font-semibold"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-4 flex flex-col gap-3">
                  <Button variant="outline" nativeButton={false} className="w-full cursor-pointer justify-center" render={<Link href="/sign-in" />}>
                    Client Login
                  </Button>
                  <Button nativeButton={false} className="w-full cursor-pointer justify-center" render={<Link href="/contact" />}>
                    Partner With Us
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
