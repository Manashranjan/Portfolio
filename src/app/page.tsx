import { Hero } from "@/components/sections/hero";
import { ResearchSection } from "@/components/sections/research-section";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { SkillsSection } from "@/components/sections/skills-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { EducationSection } from "@/components/sections/education-section";
import { ContactCta } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ResearchSection />
      <ExperienceSection />
      <EducationSection />
      <FeaturedProjects />
      <SkillsSection />
      <ContactCta />
    </>
  );
}
