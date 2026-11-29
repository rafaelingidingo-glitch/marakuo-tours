import Image from "next/image";
import { Landmark, Palmtree, Sailboat, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { WhatsAppIcon } from "./whatsapp-icon";
import { whatsappLink } from "@/lib/site-config";

const highlights = [
  { icon: Palmtree, label: "White-sand beaches" },
  { icon: Waves, label: "Turquoise waters" },
  { icon: Landmark, label: "Stone Town heritage" },
  { icon: Sailboat, label: "Dhow sunset sails" },
];

/**
 * Zanzibar beach escape: editorial split with text on the left and
 * an overlapping two-photo collage on the right.
 */
export function BeachHolidays() {
  return (
    <section id="beach" className="scroll-mt-20 py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <div data-aos="fade-left">
            <SectionHeading
              align="left"
              eyebrow="Beach Holidays"
              title="Zanzibar — The Spice Island Escape"
              description="When the safari dust settles, trade boots for barefoot sand. Turquoise water, dhow sails at dusk and the stone lanes of old Stone Town await."
            />

            <div
              className="mt-8 flex flex-wrap gap-3"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              {highlights.map((highlight) => (
                <span
                  key={highlight.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-sm text-charcoal shadow-sm"
                >
                  <highlight.icon
                    className="h-4 w-4 text-brand-orange"
                    aria-hidden="true"
                  />
                  {highlight.label}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Zanzibar can be woven into the final days of a safari or enjoyed
              as a standalone island escape. Tell us how you like to unwind,
              and we will shape the beach days around it.
            </p>

            <div className="mt-8">
              <Button
                asChild
                className="rounded-full bg-brand-green px-6 py-6 text-white shadow-sm transition-all duration-300 hover:bg-brand-green-dark hover:shadow-md"
              >
                <a
                  href={whatsappLink(
                    "Hello Marakuo Tours & Safaris! I would like to plan a Zanzibar beach holiday."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Plan My Zanzibar Holiday
                </a>
              </Button>
            </div>
          </div>

          {/* Photo collage */}
          <div className="group relative" data-aos="fade-right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-brand">
              <Image
                src="/images/zanzibar-2.jpg"
                alt="Palm-lined Zanzibar beach with traditional boats resting on turquoise water"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 aspect-[3/4] w-2/5 overflow-hidden rounded-2xl shadow-brand-lg ring-4 ring-white sm:-left-6">
              <Image
                src="/images/zanzibar-4.jpg"
                alt="A couple walking along a white sandbank in Zanzibar"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
