import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  MountainSnow,
  Shell,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { WhatsAppIcon } from "./whatsapp-icon";
import { whatsappLink } from "@/lib/site-config";

type Experience = {
  title: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  description: string;
};

const experiences: Experience[] = [
  {
    title: "Adventure Safaris",
    image: "/images/migration-2.jpg",
    alt: "Wildebeest surging across a river during the Great Migration",
    icon: MountainSnow,
    description:
      "Chase the untamed side of Tanzania across open plains and dramatic river crossings.",
  },
  {
    title: "Group Tours",
    image: "/images/jeep-3.jpg",
    alt: "Travelers on a game drive observing a leopard from an open safari jeep",
    icon: Users,
    description:
      "Share the thrill of the wild with friends, family and fellow explorers.",
  },
  {
    title: "School Trips",
    image: "/images/maasai-1.jpg",
    alt: "Maasai hosts welcoming travelers to their community",
    icon: GraduationCap,
    description:
      "Learning beyond the classroom — wildlife, culture and nature for young minds.",
  },
  {
    title: "Beach Holidays",
    image: "/images/zanzibar-3.jpg",
    alt: "Aerial view of turquoise water meeting white sand along Zanzibar's coast",
    icon: Shell,
    description:
      "Barefoot days on white sand after (or instead of) the safari dust.",
  },
];

/**
 * Experiences section: four photo cards (safaris, groups, school trips,
 * beach holidays), each with a WhatsApp "Inquire" link.
 */
export function Experiences() {
  return (
    <section
      id="experiences"
      className="scroll-mt-20 py-16 md:py-24 lg:py-28"
      aria-label="Our safari and tour experiences"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Our Experiences"
          title="Adventures for Every Traveler"
          description="From first-time explorers to seasoned adventurers — choose the way you want to experience Tanzania."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:mt-16">
          {experiences.map((experience, index) => {
            const { icon: Icon, title, image, alt, description } = experience;
            return (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={String(index * 100)}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-brand transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brand-lg"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-brand-green shadow-sm backdrop-blur">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="font-display text-xl font-semibold">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">
                      {description}
                    </p>
                    <a
                      href={whatsappLink(
                        `Hello Marakuo Tours & Safaris! I'm interested in your ${title} experience.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Inquire about ${title} via WhatsApp`}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span className="relative">
                        Inquire
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full"
                        />
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p
          className="mt-10 text-center text-sm text-muted-foreground"
          data-aos="fade-up"
        >
          Every experience is tailored on request — tell us your dates and
          interests.
        </p>
      </div>
    </section>
  );
}
