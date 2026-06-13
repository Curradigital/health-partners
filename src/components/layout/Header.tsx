'use client';

import * as React from "react"
import Link from "next/link"
import { ShieldCheck, Menu, Building2, HeartPulse, Pill, Stethoscope, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto max-w-7xl px-4 h-20 flex items-center justify-between">
        {/* Logo Area */}
        <Link href="/" className="flex items-center space-x-3 shrink-0">
          <img src="/hp-logo.png" alt="Health Partners Logo" className="h-14 w-auto object-contain" />
          <div className="hidden sm:flex flex-col border-l-2 border-slate-200 pl-3">
            <span className="font-bold text-lg text-slate-900 tracking-tight leading-none">
              Health Partners (Pty) Ltd
            </span>
            <span className="text-[10px] uppercase tracking-widest text-sky-600 font-semibold mt-1">
              25 Years of Excellence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    About Us
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuTrigger>Divisions & Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <li className="row-span-3">
                      <NavigationMenuLink
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                        href="/services"
                      >
                        <Building2 className="h-6 w-6 mb-2 text-primary" />
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Enterprise Healthcare
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Comprehensive medical infrastructure and proactive care for corporate Botswana.
                        </p>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/services#equipment" title="Medical Equipment" icon={<Stethoscope className="w-4 h-4" />}>
                      Turnkey infrastructure & advanced diagnostics.
                    </ListItem>
                    <ListItem href="/services#pharma" title="Pharmaceuticals" icon={<Pill className="w-4 h-4" />}>
                      Sovereign health security and supply chain.
                    </ListItem>
                    <ListItem href="/services#corporate" title="Corporate Health" icon={<Building2 className="w-4 h-4" />}>
                      Proactive OHS & mobile wellness clinics.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/knowledge-hub" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Knowledge Hub
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/corporate-wellness" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Corporate Pitch
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Actions */}
          <div className="flex items-center space-x-3 ml-4 border-l pl-6">
            <Button variant="ghost" className="font-semibold text-slate-600">
              Client Login
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
              Partner With Us
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="lg:hidden flex items-center">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-semibold border-b pb-2">Home</Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-semibold border-b pb-2">About Us</Link>
                <Link href="/services" onClick={() => setIsOpen(false)} className="text-lg font-semibold border-b pb-2">Divisions & Services</Link>
                <Link href="/knowledge-hub" onClick={() => setIsOpen(false)} className="text-lg font-semibold border-b pb-2">Knowledge Hub</Link>
                <Link href="/corporate-wellness" onClick={() => setIsOpen(false)} className="text-lg font-semibold border-b pb-2">Corporate Wellness Pitch</Link>
                
                <div className="flex flex-col gap-3 mt-4">
                  <Button variant="outline" className="w-full justify-center">Client Login</Button>
                  <Button className="w-full justify-center bg-primary">Partner With Us</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon?: React.ReactNode }
>(({ className, title, children, icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink
        ref={ref}
        className={
          "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        }
        {...props}
      >
        <div className="text-sm font-medium leading-none flex items-center gap-2">
          {icon && <span className="text-primary">{icon}</span>}
          {title}
        </div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1">
          {children}
        </p>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
