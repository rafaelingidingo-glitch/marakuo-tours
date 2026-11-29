import Image from "next/image";
import { Compass, HeartHandshake, Smile, Sparkles } from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    icon: Compass,
    title: "Experienced Local Guides",
    description:
      "Born-and-raised Tanzanian guides who read the land, the light and the wildlife.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Experiences",
    description:
      "Every journey is shaped around your pace, interests and travel dreams.",
  },
  {
    icon: Sparkles,
    title: "Memorable Adventures",
    description:
      "From sunrise game drives to Kilimanjaro summits — moments you will retell for life.",
  },
  {
    icon: Smile,
    title: "Customer-Focused Service",
    description:
      "Responsive and honest from your first message to your final goodbye.",
  },
];

/**
 * Full-bleed dark trust band: lodge photograph with a brand-green
 * accent square, plus a 2x2 grid of reasons to travel with Marakuo.
 */
export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="scroll-mt-20 bg-charcoal py-16 text-cream md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Photo with decorative accent */}
          <div className="relative" data-aos="zoom-in">
            <span
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 hidden h-28 w-28 rounded-2xl bg-brand-green sm:block"
            />
            <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-3xl shadow-brand-lg">
              <Image
                src="/images/lodge-1.jpg"
                alt="Safari lodge at sunset with a giraffe silhouetted against the sky"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Reasons grid */}
          <div data-aos="fade-left">
            <SectionHeading
              align="left"
              tone="dark"
              eyebrow="Why Choose Us"
              title="Travel with People Who Call Tanzania Home"
              description="We keep our groups small, our guides local and our focus on you — so every day in Tanzania feels personal, safe and unforgettable."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-start">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-orange">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-medium text-cream">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
