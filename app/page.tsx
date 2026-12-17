import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import ProcessSection from "@/components/home/ProcessSection";
import WorkSection from "@/components/home/WorkSection";
import StorySection from "@/components/home/StorySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import Footer from "@/components/chrome/Footer";

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <StorySection />
      <TestimonialsSection />
      <FaqSection />
      <Footer cta={false} />
    </main>
  );
}
