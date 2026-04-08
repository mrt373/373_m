import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ScrollRevealContainer, ScrollRevealItem } from "./ScrollReveal";

interface ProjectsSectionProps {
  locale: string;
}

export default async function ProjectsSection({
  locale,
}: ProjectsSectionProps) {
  const t = await getTranslations({ locale, namespace: "ProjectsSection" });

  const projects = [
    {
      title: t("projects.whatbuy.title"),
      description: t("projects.whatbuy.description"),
      tags: ["React Native", "Supabase"],
      cta: t("projects.whatbuy.cta"),
      color: "var(--neo-orange)",
      image: "/NoImage.png",
    },
    {
      title: t("projects.travel_ai.title"),
      description: t("projects.travel_ai.description"),
      tags: ["aa", "bb"],
      cta: t("projects.travel_ai.cta"),
      color: "var(--neo-yellow)",
      image: "/NoImage.png",
    },
    {
      title: t("projects.health_pulse.title"),
      description: t("projects.health_pulse.description"),
      tags: ["cc", "dd"],
      cta: t("projects.health_pulse.cta"),
      color: "var(--neo-blue)",
      image: "/NoImage.png",
    },
  ];

  return (
    <ScrollRevealContainer className="mx-auto max-w-6xl px-6 py-24 font-neo">
      <div className="mb-16">
        <h2 className="text-7xl font-black leading-none tracking-tighter text-neo-black md:text-9xl uppercase">
          {t("title_1")}
          <br />
          <span className="text-neo-orange">{t("title_2")}</span>
        </h2>
        <p className="mt-8 text-lg font-bold">{t("intro")}</p>
      </div>
      <div
        className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3"
        id="work"
      >
        {projects.map((project) => (
          <ScrollRevealItem
            key={project.title}
            className="group relative flex flex-col border-4 border-neo-black bg-white transition-transform hover:-translate-x-1 hover:-translate-y-1"
            style={{ boxShadow: `10px 10px 0px 0px ${project.color}` }}
          >
            <div className="relative h-64 border-b-4 border-neo-black bg-neo-gray/10 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-3xl font-black leading-none tracking-tighter uppercase mb-4">
                {project.title}
              </h3>
              <p className="mb-6 text-sm font-bold leading-snug text-neo-gray">
                {project.description}
              </p>

              <div className="mb-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-neo-black px-2 py-0.5 text-[10px] font-black uppercase bg-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                className="mt-auto flex items-center justify-center gap-2 border-4 border-neo-black py-3 text-sm font-black uppercase transition-all active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
                style={{
                  backgroundColor: project.color,
                  boxShadow: "4px 4px 0px 0px var(--neo-black)",
                }}
              >
                {project.cta}
              </button>
            </div>
          </ScrollRevealItem>
        ))}
      </div>
    </ScrollRevealContainer>
  );
}
