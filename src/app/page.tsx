import { AboutPreview } from "@/components/sections/AboutPreview";
import { CtaSection } from "@/components/sections/CtaSection";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { HeroSection } from "@/components/sections/HeroSection";
import { RegionsServed } from "@/components/sections/RegionsServed";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { getCmsHomeHero } from "@/lib/cms/queries";
import { hero } from "@/lib/homepage-content";
import { marketingImages } from "@/lib/marketing-images";

export default async function HomePage() {
  const homeHero = await getCmsHomeHero({
    eyebrow: "Imperial Facilities Management",
    headline: hero.headline,
    description:
      "Integrated facilities services with dependable teams, transparent reporting, and measurable outcomes.",
    primaryCtaLabel: "Request a Quote",
    primaryCtaHref: "/contact#request-quote",
    secondaryCtaLabel: "Explore services",
    secondaryCtaHref: "/services",
    sliderImages: [
      marketingImages.hero,
      marketingImages.cleaning,
      marketingImages.teamTrust,
    ],
  });

  return (
    <div className="flex flex-1 flex-col">
      <HeroSection content={homeHero} />
      <ServicesPreview />
      <FeaturedProducts />
      <AboutPreview />
      <WhyChooseUs />
      <RegionsServed />
      <Testimonials />
      <CtaSection />
    </div>
  );
}
