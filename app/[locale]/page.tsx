import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ToolkitSection from "@/components/ToolkitSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  return (
    <div>
      <main>
        <Hero />
        <AboutSection locale={locale} />
        <ToolkitSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ContactSection />
      </main>
    </div>
  );
}
