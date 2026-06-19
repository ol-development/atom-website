import Hero from "@/components/home/Hero";
import HeadlineSection from "@/components/home/HeadlineSection";
import BrandsMarquee from "@/components/home/BrandsMarquee";
import NotableWorks from "@/components/home/NotableWorks";
import AtomEcosystem from "@/components/home/AtomEcosystem";
import BlogsSection from "@/components/home/BlogsSection";
import FAQSection from "@/components/home/FAQSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <HeadlineSection />
      <BrandsMarquee />
      <NotableWorks />
      <AtomEcosystem />
      <BlogsSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
