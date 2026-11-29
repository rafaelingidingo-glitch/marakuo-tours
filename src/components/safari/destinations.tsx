import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { whatsappLink } from "@/lib/site-config";

type Destination = {
  name: string;
  image: string;
  alt: string;
  tagline: string;
  message: string;
  featured?: boolean;
};

const destinations: Destination[] = [
  {
    name: "Serengeti National Park",
    image: "/images/serengeti-3.jpg",
    alt: "Wildebeest herds grazing on the Serengeti plains beneath distant mountains",
    tagline: "Endless plains of the Great Migration",
    message: "Hello! I'm interested in a safari to Serengeti National Park.",
    featured: true,
  },
  {
    name: "Ngorongoro Crater",
    image: "/images/ngorongoro-2.jpg",
    alt: "Aerial view over the rim of Ngorongoro Crater",
    tagline: "A caldera teeming with life",
    message: "Hello! I'm interested in a safari to Ngorongoro Crater.",
  },
  {
    name: "Tarangire National Park",
    image: "/images/tarangire-3.jpg",
    alt: "Elephants standing in the shade of an acacia tree in Tarangire",
    tagline: "Land of giants and ancient baobabs",
    message: "Hello! I'm interested in a safari to Tarangire National Park.",
  },
  {
    name: "Mount Kilimanjaro",
    image: "/images/kilimanjaro-1.jpg",
    alt: "Climbers on the snowy summit of Mount Kilimanjaro",
    tagline: "The roof of Africa",
    message: "Hello! I'm interested in a Mount Kilimanjaro climbing trip.",
  },
  {
    name: "Zanzibar",
    image: "/images/zanzibar-2.jpg",
    alt: "Palm-fringed beach with boats along the Zanzibar coast",
    tagline: "White sands, turquoise seas",
    message: "Hello! I'm interested in a Zanzibar beach holiday.",
  },
];

/**
 * Destinations section: a 4x2 mosaic of five WhatsApp-linked destination
 * cards, led by a double-height Serengeti feature card.
 */
export function Destinations() {
  return (
    <section
      id="destinations"
      className="scroll-mt-20 bg-white py-16 md:py-24 lg:py-28"
      aria-label="Popular destinations in Tanzania"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Popular Destinations"
          title="Icons of the Wild & the Spice Island"
          description="Five legendary places, each with its own rhythm — from the Great Migration to the reefs of Zanzibar."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:grid-rows-2">
          {destinations.map((destination, index) => {
            const { name, image, alt, tagline, message, featured } = destination;
            return (
              <a
                key={name}
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Plan a trip to ${name} via WhatsApp`}
                data-aos="fade-up"
                data-aos-delay={String(index * 100)}
                className={cn(
                  "group relative overflow-hidden rounded-3xl shadow-brand transition-shadow duration-300 hover:shadow-brand-lg",
                  featured
                    ? "h-[420px] sm:h-[480px] lg:col-span-2 lg:row-span-2 lg:h-[620px]"
                    : "h-72 sm:h-80 lg:h-[300px]"
                )}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-charcoal/5"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3
                    className={cn(
                      "font-display font-semibold",
                      featured ? "text-3xl" : "text-2xl"
                    )}
                  >
                    {name}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">{tagline}</p>
                  <span className="mt-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-brand-orange px-4 py-2 text-xs font-medium uppercase tracking-wider text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    Plan this trip
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
