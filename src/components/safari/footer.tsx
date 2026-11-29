import Image from "next/image";
import { Instagram, MapPin } from "lucide-react";
import { siteConfig, whatsappLink, defaultInquiryMessage } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Site footer: brand, quick links, services and contact columns,
 * plus a slim copyright bar. Only verified facts are stated.
 */
export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-xl">
                <Image
                  src="/marakuo-logo.jpg"
                  alt="Marakuo Tours & Safaris logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold text-cream">
                  Marakuo
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-brand-orange">
                  Tours &amp; Safaris
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              A Tanzania-based operator for Mount Kilimanjaro climbing, wildlife
              safaris, Zanzibar tours, culture excursions and day trips.
              Itineraries and pricing are prepared on request.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-cream transition-colors hover:bg-brand-green hover:text-white"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink(defaultInquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-cream transition-colors hover:bg-brand-green hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/60 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2 text-cream/60"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-brand-orange"
                    aria-hidden="true"
                  />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-2 text-cream/60">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-orange"
                  aria-hidden="true"
                />
                {siteConfig.contact.location}
              </li>
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-brand-orange" />
                <a
                  href={whatsappLink(defaultInquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 transition-colors hover:text-brand-orange"
                >
                  Chat with us on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram
                  className="h-4 w-4 shrink-0 text-brand-orange"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 transition-colors hover:text-brand-orange"
                >
                  {siteConfig.instagram.handle}
                </a>
              </li>
              <li className="mt-2 text-xs text-cream/40">
                We usually reply fastest on WhatsApp.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-cream/50 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Marakuo Tours &amp; Safaris. All
            rights reserved.
          </p>
          <p>Tanzania Tours &amp; Safaris — Karibu!</p>
        </div>
      </div>
    </footer>
  );
}
