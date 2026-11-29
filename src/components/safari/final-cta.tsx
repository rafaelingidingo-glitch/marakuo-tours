import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./whatsapp-icon";
import { whatsappLink, defaultInquiryMessage } from "@/lib/site-config";

/**
 * Full-bleed closing CTA over real wildebeest grazing footage,
 * with WhatsApp inquiry and safari exploration actions.
 */
export function FinalCta() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[70vh] scroll-mt-20 items-center justify-center overflow-hidden py-20 md:py-28"
      aria-label="Start planning your Tanzania adventure"
    >
      {/* Video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/safari-wild-720.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/70 to-brand-green-dark/70"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p
          className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand-orange md:text-sm"
          data-aos="fade-up"
        >
          <span className="h-px w-8 bg-brand-orange/70" aria-hidden="true" />
          Start Planning
          <span className="h-px w-8 bg-brand-orange/70" aria-hidden="true" />
        </p>

        <h2
          className="mt-6 font-display text-3xl font-semibold leading-tight text-cream sm:text-5xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Your Tanzania Adventure Starts Here.
        </h2>

        <p
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Tell us where your dreams point — the crater rim, the summit, the
          migration or the shore — and we will help you get there.
        </p>

        <div
          className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full bg-brand-green px-8 py-6 text-white transition-all duration-300 hover:scale-[1.03] hover:bg-brand-green-dark"
          >
            <a
              href={whatsappLink(defaultInquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Inquire on WhatsApp
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-white/50 bg-white/10 px-8 py-6 text-white backdrop-blur transition-all duration-300 hover:scale-[1.03] hover:bg-white hover:text-charcoal"
          >
            <a href="#safaris">Explore Safaris</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
