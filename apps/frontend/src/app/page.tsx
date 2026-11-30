import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection, CertificatesSection, ExperienceSection, SkillsSection, ContactSection } from "@/components/sections";


export default function HomePage() {
  return (
    <>
      <HeroSection />

      <ProjectsSection />

      <AboutSection />

      <ExperienceSection />

      <CertificatesSection />

      <SkillsSection />

      <ContactSection />
    </>
  );
}
