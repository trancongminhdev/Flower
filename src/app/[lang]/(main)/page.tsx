import { SiteHeader } from "@/components/common/SiteHeader";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import PromoBannerSection from "@/components/home/PromoBannerSection";
import NewArrivalsSection from "@/components/home/NewArrivalsSection";
import AboutSection from "@/components/home/AboutSection";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import InstagramSection from "@/components/home/InstagramSection";
import FAQSection from "@/components/home/FAQSection";
import Newsletter from "@/components/home/Newsletter";
import ContactSection from "@/components/home/ContactSection";
import { SiteFooter } from "@/components/common/SiteFooter";

export default async function HomePage() {
  return (
    <main
      id="top"
      className="floral-backdrop relative flex min-h-dvh w-full flex-col overflow-x-clip"
    >
      <SiteHeader />
      <HeroSection />
      <CategoriesSection />
      <FeaturedCollections />
      <PromoBannerSection />
      <NewArrivalsSection />
      <AboutSection />
      <HowItWorks />
      <Testimonials />
      <InstagramSection />
      <FAQSection />
      <Newsletter />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
