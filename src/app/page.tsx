import { Hero } from "@/components/Hero";
import { AboutPreview } from "@/components/AboutPreview";
import { SkillsSection } from "@/components/SkillsSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { CyberAiSection } from "@/components/CyberAiSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsSection />
      <FeaturedProjects />
      <CyberAiSection />
      <ExperienceSection />
      
      <ContactSection />
    </>
  );
}
