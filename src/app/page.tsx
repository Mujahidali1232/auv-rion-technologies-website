import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { TechSection } from "@/components/sections/TechSection";
import { WhySection } from "@/components/sections/WhySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <WorkSection />
      <TechSection />
      <WhySection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
