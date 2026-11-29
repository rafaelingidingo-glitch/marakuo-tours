"use client";

import { whatsappLink, defaultInquiryMessage } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Floating WhatsApp action button, always reachable on every scroll position.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(defaultInquiryMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Marakuo Tours & Safaris on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-brand-lg transition-transform duration-300 hover:scale-110 animate-wa-pulse"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-charcoal px-4 py-2 text-xs font-medium text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
      >
        Chat with us
      </span>
    </a>
  );
}
