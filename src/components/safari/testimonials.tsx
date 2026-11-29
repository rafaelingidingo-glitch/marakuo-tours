import { ArrowUpRight, Quote, UserRound } from "lucide-react";
import { SectionHeading } from "@/components/safari/section-heading";
import { siteConfig } from "@/lib/site-config";

/**
 * Honest placeholder review cards — no invented testimonials.
 * Real, verified guest stories will replace these once collected.
 */
const placeholderReviews = [
  {
    quote:
      "Your story could be the first one here. Come journey with us — then tell the world how Tanzania moved you.",
  },
  {
    quote:
      "A verified guest review is on its way. We publish only real, unedited words from our travelers.",
  },
  {
    quote:
      "Real traveler stories are being collected right now. Watch this space — or better, come make one of your own.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-white py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Guest Stories"
          title="Words From Our Travelers"
          description="We are gathering verified reviews from our recent guests — real stories will appear here soon. In the meantime, follow our journeys as they happen on Instagram."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-16">
          {placeholderReviews.map((review, index) => (
            <article
              key={index}
              data-aos="fade-up"
              data-aos-delay={String(index * 100)}
              className="rounded-2xl border border-border bg-cream/60 p-7 shadow-sm transition-shadow duration-300 hover:shadow-brand"
            >
              <Quote className="h-7 w-7 text-brand-orange" aria-hidden="true" />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                {review.quote}
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-green/10 text-brand-green">
                  <UserRound className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-snug">
                  <span className="text-sm font-medium text-charcoal">
                    Verified Guest Review
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Coming soon — Marakuo Tours &amp; Safaris
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center" data-aos="fade-up">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-green underline-offset-4 transition-colors hover:text-brand-green-dark hover:underline"
          >
            See our journeys on Instagram
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
