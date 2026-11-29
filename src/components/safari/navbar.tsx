"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig, whatsappLink, defaultInquiryMessage } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Minimal sticky navbar: transparent over the hero, then a clean
 * white bar with a soft shadow once the user scrolls.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out",
        scrolled
          ? "border-b border-border/70 bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-gradient-to-b from-black/50 to-transparent"
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-3"
          aria-label={`${siteConfig.name} — back to top`}
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-white/25 md:h-11 md:w-11">
            <Image
              src="/marakuo-logo.jpg"
              alt={`${siteConfig.name} logo`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-lg font-bold tracking-wide transition-colors md:text-xl",
                scrolled ? "text-charcoal" : "text-white"
              )}
            >
              Marakuo
            </span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-[0.22em] transition-colors md:text-[11px]",
                scrolled ? "text-brand-orange" : "text-brand-orange"
              )}
            >
              Tours &amp; Safaris
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "group relative text-sm font-medium tracking-wide transition-colors md:text-[15px]",
                  scrolled
                    ? "text-charcoal/80 hover:text-brand-green"
                    : "text-white/85 hover:text-white"
                )}
              >
                {link.label}
                <span
                  className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-brand-orange transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            className="rounded-full bg-brand-green px-5 text-white shadow-sm transition-all duration-300 hover:bg-brand-green-dark hover:shadow-md"
          >
            <a
              href={whatsappLink(defaultInquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="mr-1 h-4 w-4" />
              Plan Your Trip
            </a>
          </Button>
        </div>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              className={cn(
                "h-11 w-11 rounded-full lg:hidden",
                scrolled
                  ? "text-charcoal hover:bg-muted"
                  : "text-white hover:bg-white/15"
              )}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm border-border bg-white p-0">
            <SheetHeader className="border-b border-border px-6 py-5 text-left">
              <SheetTitle className="flex items-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-xl">
                  <Image
                    src="/marakuo-logo.jpg"
                    alt={`${siteConfig.name} logo`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-bold text-charcoal">
                    Marakuo
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-brand-orange">
                    Tours &amp; Safaris
                  </span>
                </span>
              </SheetTitle>
            </SheetHeader>
            <ul className="flex flex-col gap-1 px-4 py-4">
              {siteConfig.navLinks.map((link, i) => (
                <li key={link.href}>
                  <SheetClose asChild>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-charcoal/85 transition-colors hover:bg-muted hover:text-brand-green"
                      style={{ transitionDelay: `${i * 20}ms` }}
                    >
                      {link.label}
                      <span className="text-brand-orange" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-8 pt-2">
              <SheetClose asChild>
                <Button
                  asChild
                  className="w-full rounded-full bg-brand-green py-6 text-white hover:bg-brand-green-dark"
                >
                  <a
                    href={whatsappLink(defaultInquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="mr-2 h-4 w-4" />
                    Plan Your Trip
                  </a>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
