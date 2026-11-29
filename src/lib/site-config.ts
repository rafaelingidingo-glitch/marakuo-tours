export const siteConfig = {
  name: "Marakuo Tours & Safaris",
  shortName: "Marakuo",
  tagline: "Tanzania Tours & Safaris",
  description:
    "Marakuo Tours & Safaris is a Tanzania-based tour operator offering Mount Kilimanjaro climbing, wildlife safaris, Zanzibar tours, culture excursions and day trips.",
  url: "https://www.instagram.com/marakuotours/",
  instagram: {
    url: "https://www.instagram.com/marakuotours/",
    handle: "@marakuotours",
  },
  // NOTE: Placeholder contact details. Replace with the company's real
  // phone number(s) once provided. The wa.me link only works with digits.
  contact: {
    whatsappNumber: "255XXXXXXXXX", // PLACEHOLDER — e.g. 2557XXXXXXXX
    phoneDisplay: "+255 7XX XXX XXX", // PLACEHOLDER display string
    email: null as string | null,
    location: "Tanzania, East Africa",
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Safaris", href: "#safaris" },
    { label: "Destinations", href: "#destinations" },
    { label: "Experiences", href: "#experiences" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    "Mount Kilimanjaro Climbing",
    "Wildlife Safaris",
    "Zanzibar Tours",
    "Culture & Day Trips",
  ],
} as const;

/**
 * Builds a WhatsApp deep link with a pre-filled inquiry message.
 *
 * While the placeholder number is in place (no real digits provided yet),
 * the link falls back to WhatsApp's generic send flow, where the visitor
 * picks the company from their contacts. Once a real number is set in
 * siteConfig.contact.whatsappNumber, links point directly to that chat.
 */
export function whatsappLink(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const query = `?text=${encodeURIComponent(message)}`;
  // A real Tanzanian number has at least 9 digits beyond the country code.
  const isPlaceholder = digits.length < 12;
  return isPlaceholder
    ? `https://api.whatsapp.com/send${query}`
    : `https://wa.me/${digits}${query}`;
}

/** Default inquiry message used by most CTAs. */
export const defaultInquiryMessage =
  "Hello Marakuo Tours & Safaris! I would like to plan a trip to Tanzania. Please share more details about your safaris.";
