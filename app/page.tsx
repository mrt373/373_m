import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ToolkitSection from "@/components/ToolkitSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div>
      <main>
        <Hero />
        <AboutSection />
        <ToolkitSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}
