import Image from "next/image";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/safari/section-heading";
import { siteConfig } from "@/lib/site-config";

const galleryImages = [
  {
    src: "/images/serengeti-4.jpg",
    alt: "Giraffes standing beside a safari jeep on the Serengeti plains",
  },
  {
    src: "/images/lion-3.jpg",
    alt: "A lioness resting in tall golden grass",
  },
  {
    src: "/images/migration-3.jpg",
    alt: "A dense wildebeest herd during the Great Migration",
  },
  {
    src: "/images/giraffe-1.jpg",
    alt: "Giraffe silhouettes against an orange sunset sky",
  },
  {
    src: "/images/maasai-2.jpg",
    alt: "Portrait of a Maasai woman in traditional beaded dress",
  },
  {
    src: "/images/lodge-2.jpg",
    alt: "A safari camp firepit glowing at dusk",
  },
  {
    src: "/images/zanzibar-4.jpg",
    alt: "A couple standing on a white sandbar off the Zanzibar coast",
  },
  {
    src: "/images/kilimanjaro-2.jpg",
    alt: "Mount Kilimanjaro silhouetted at sunset",
  },
];

/**
 * Eight-tile Instagram strip linking to @marakuotours.
 * Every tile opens the official profile in a new tab.
 */
export function InstagramGallery() {
  return (
    <section id="instagram" className="scroll-mt-20 py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Instagram"
          title="Follow the Adventure"
          description={`Daily moments from our journeys are posted on our official Instagram — ${siteConfig.instagram.handle}.`}
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-16">
          {galleryImages.map((image, index) => (
            <a
              key={image.src}
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${siteConfig.name} on Instagram — photo ${index + 1}`}
              data-aos="zoom-in"
              data-aos-delay={String((index % 4) * 80)}
              className="group relative aspect-square overflow-hidden rounded-xl shadow-sm transition-all duration-300 hover:shadow-brand sm:rounded-2xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width:640px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/40"
                aria-hidden="true"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram className="h-6 w-6 text-white" />
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center" data-aos="fade-up">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-brand-green/40 text-brand-green transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
          >
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow {siteConfig.instagram.handle}
            </a>
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            Images shown are representative safari photography from Tanzania.
          </p>
        </div>
      </div>
    </section>
  );
}
