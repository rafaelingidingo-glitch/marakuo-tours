import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { WhatsAppIcon } from "./whatsapp-icon";
import { whatsappLink } from "@/lib/site-config";

const safaris = [
  {
    title: "Great Migration Safaris",
    image: "/images/migration-1.jpg",
    tag: "Serengeti",
    description:
      "Follow the great herds across the Serengeti plains and witness one of nature's most remarkable spectacles.",
    alt: "Vast wildebeest herds spread across a valley in the Serengeti",
  },
  {
    title: "Big Five Wildlife Safaris",
    image: "/images/lion-1.jpg",
    tag: "Northern Circuit",
    description:
      "Track lions, elephants, leopards and more in their natural habitat across Tanzania's celebrated parks.",
    alt: "Close portrait of a male lion in the Tanzanian grasslands",
  },
  {
    title: "Kilimanjaro Climbing",
    image: "/images/kilimanjaro-2.jpg",
    tag: "Mount Kilimanjaro",
    description:
      "Trek the roof of Africa with experienced mountain crews, careful pacing and honest guidance.",
    alt: "Mount Kilimanjaro silhouetted against a warm sunset sky",
  },
  {
    title: "Ngorongoro Crater Safari",
    image: "/images/ngorongoro-3.jpg",
    tag: "Ngorongoro",
    description:
      "Descend into the world's largest intact caldera, where wildlife gathers in remarkable density.",
    alt: "Forested highlands on the rim of Ngorongoro Crater",
  },
  {
    title: "Tarangire Elephant Safari",
    image: "/images/tarangire-2.jpg",
    tag: "Tarangire",
    description:
      "Walk among great elephant herds beneath giant baobabs in Tarangire's golden bush.",
    alt: "A herd of elephants moving through golden grass in Tarangire",
  },
  {
    title: "Cultural & Day Trips",
    image: "/images/maasai-2.jpg",
    tag: "Community Experience",
    description:
      "Meet the communities, traditions and everyday Tanzania that live beyond the game drives.",
    alt: "Portrait of a Maasai woman in traditional beaded dress",
  },
];

/**
 * Featured safari experiences: six white cards on a contrasting
 * white band, each with a photo, location tag and WhatsApp inquiry CTA.
 */
export function FeaturedSafaris() {
  return (
    <section id="safaris" className="scroll-mt-20 bg-white py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Featured Safari Experiences"
          title="Signature Journeys, Crafted for You"
          description="Every itinerary is tailored on request — tell us your travel style and we will shape the journey around it."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {safaris.map((safari, index) => (
            <article
              key={safari.title}
              data-aos="fade-up"
              data-aos-delay={String((index % 3) * 100)}
              className="group overflow-hidden rounded-2xl border border-border bg-white shadow-brand transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brand-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={safari.image}
                  alt={safari.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-green shadow-sm backdrop-blur">
                  {safari.tag}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  {safari.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {safari.description}
                </p>
                <footer className="mt-5">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full rounded-full border-brand-green/40 text-brand-green hover:border-brand-green hover:bg-brand-green hover:text-white"
                  >
                    <a
                      href={whatsappLink(
                        `Hello Marakuo Tours & Safaris! I'm interested in your ${safari.title}. Please share more details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Inquire about ${safari.title} on WhatsApp`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Inquire on WhatsApp
                    </a>
                  </Button>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <p
          className="mt-10 text-center text-sm text-muted-foreground"
          data-aos="fade-up"
        >
          Itineraries and pricing are prepared on request — no two Marakuo
          journeys are the same.
        </p>
      </div>
    </section>
  );
}
