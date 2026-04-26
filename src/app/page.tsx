import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { siteContent } from "@/data/siteContent";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection hero={siteContent.hero} social={siteContent.social} />
      <main className="relative">
        <AboutSection about={siteContent.about} />
        <ProjectsSection projects={siteContent.projects} />
        <ContactSection social={siteContent.social} />
      </main>
      <footer className="border-t border-border py-8">
        <div className="container-shell flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Designed in Figma. Built with Next.js.</p>
          <p>{new Date().getFullYear()} Ali Shahwaiz</p>
        </div>
      </footer>
    </div>
  );
}
