import { Navbar } from "@/components/safari/navbar";
import { Hero } from "@/components/safari/hero";
import { About } from "@/components/safari/about";
import { Experiences } from "@/components/safari/experiences";
import { Destinations } from "@/components/safari/destinations";
import { FeaturedSafaris } from "@/components/safari/featured-safaris";
import { WhyChooseUs } from "@/components/safari/why-choose-us";
import { BeachHolidays } from "@/components/safari/beach-holidays";
import { Testimonials } from "@/components/safari/testimonials";
import { InstagramGallery } from "@/components/safari/instagram-gallery";
import { FinalCta } from "@/components/safari/final-cta";
import { Footer } from "@/components/safari/footer";
import { WhatsAppFloat } from "@/components/safari/whatsapp-float";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experiences />
        <Destinations />
        <FeaturedSafaris />
        <WhyChooseUs />
        <BeachHolidays />
        <Testimonials />
        <InstagramGallery />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
