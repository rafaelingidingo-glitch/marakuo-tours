import Image from "next/image";
import { ArrowUpRight, Compass, Mountain, Users, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { WhatsAppIcon } from "./whatsapp-icon";
import {
  defaultInquiryMessage,
  siteConfig,
  whatsappLink,
} from "@/lib/site-config";

const highlights = [
  {
    icon: Mountain,
    title: "Mount Kilimanjaro Climbing",
    description: "Trekking expeditions to the roof of Africa.",
  },
  {
    icon: Compass,
    title: "Wildlife Safaris",
    description: "Game drives through Tanzania's renowned national parks.",
  },
  {
    icon: Waves,
    title: "Zanzibar Tours",
    description: "Island escapes of white sand and turquoise water.",
  },
  {
    icon: Users,
    title: "Culture & Day Trips",
    description: "Local encounters and excursions to round out your journey.",
  },
];

/**
 * About section: editorial photo collage (Serengeti + lodge) on the left,
 * welcome copy, the four core services and WhatsApp / Instagram CTAs on the right.
 */
export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 md:py-24 lg:py-28"
      aria-label="About Marakuo Tours & Safaris"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Photo collage */}
          <div className="group relative" data-aos="fade-right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-brand">
              <Image
                src="/images/serengeti-1.jpg"
                alt="Baobab trees silhouetted against a golden sunset over the savanna"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 aspect-square w-1/2 overflow-hidden rounded-2xl shadow-brand-lg ring-4 ring-white sm:-right-6">
              <Image
                src="/images/lodge-2.jpg"
                alt="Campfire glowing at dusk at a safari camp"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="A Tanzanian Welcome to the Wild"
              description="Marakuo Tours & Safaris is a Tanzania-based operator welcoming travelers to the country's remarkable landscapes, wildlife and coastline. From the plains of the Serengeti to the beaches of Zanzibar, we share the places we know and love with genuine local care."
            />

            <div data-aos="fade-left">
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether it is your first safari or your next great adventure,
                every journey is shaped around the way you like to travel.
                Itineraries and pricing are prepared on request — just tell us
                how you like to travel.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-green/10 text-brand-green">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-medium text-charcoal">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {description}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <Button
                  asChild
                  size="lg"
                  className="h-13 rounded-full bg-brand-green px-8 text-white transition-all duration-300 hover:bg-brand-green-dark hover:shadow-md"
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
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Marakuo Tours & Safaris on Instagram"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-green underline-offset-4 hover:underline"
                >
                  Follow {siteConfig.instagram.handle}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
