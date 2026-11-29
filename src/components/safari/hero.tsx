import Image from "next/image";
import { ChevronDown, Mountain, Camera, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink, defaultInquiryMessage } from "@/lib/site-config";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Full-screen hero with a real safari video background
 * (zebras & giraffe at a waterhole — African savanna footage),
 * dark overlay, headline and dual CTAs.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
      aria-label="Welcome to Marakuo Tours & Safaris"
    >
      {/* Video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/giraffe-2.jpg"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/giraffe-waterhole-720.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark subtle overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-32 text-center sm:px-6">
        <p
          className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/90 sm:text-sm"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          <Mountain className="h-4 w-4 text-brand-orange" aria-hidden="true" />
          Marakuo Tours &amp; Safaris — Tanzania
        </p>

        <h1
          className="mt-6 font-display text-4xl font-semibold leading-[1.12] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Discover Tanzania.
          <br />
          <span className="text-white">Experience the Wild.</span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          data-aos="fade-up"
          data-aos-delay="350"
        >
          From the endless plains of the Serengeti to the snows of Kilimanjaro
          and the white sands of Zanzibar — we craft journeys that bring you
          face to face with the wild heart of Africa.
        </p>

        <div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <Button
            asChild
            size="lg"
            className="h-13 w-full rounded-full bg-brand-orange px-8 py-6 text-base font-medium text-white shadow-lg transition-all duration-300 hover:scale-[1.03] hover:bg-brand-orange-dark sm:w-auto"
          >
            <a href="#safaris">
              <Compass className="mr-2 h-5 w-5" aria-hidden="true" />
              Explore Safaris
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 w-full rounded-full border-white/60 bg-white/10 px-8 py-6 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:bg-white hover:text-charcoal sm:w-auto"
          >
            <a
              href={whatsappLink(defaultInquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Plan Your Trip
            </a>
          </Button>
        </div>

        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-white/70 sm:text-sm"
          data-aos="fade-up"
          data-aos-delay="650"
        >
          <span className="inline-flex items-center gap-2">
            <Camera className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            Kilimanjaro Climbing
          </span>
          <span className="inline-flex items-center gap-2">
            <Compass className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            Wildlife Safaris
          </span>
          <span className="inline-flex items-center gap-2">
            <Mountain className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            Zanzibar Tours
          </span>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll down to the About section"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/85 transition-colors hover:text-white"
      >
        <span className="animate-drift flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.3em]">Explore</span>
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
