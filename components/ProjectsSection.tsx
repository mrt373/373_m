import Image from "next/image";

export default function ProjectsSection() {
  const projects = [
    {
      title: "WHATBUY",
      description:
        "Inventory management for modern households. Built with React Native and Supabase.",
      tags: ["React Native", "Supabase"],
      cta: "VIEW PROJECT",
      color: "var(--neo-orange)",
      image: "/project1.jpg", // ダミー画像パス
    },
    {
      title: "TRAVEL PLANNER AI",
      description:
        "Intelligent itinerary generator using AI to suggest hidden gems.",
      tags: ["React", "OpenAI"],
      cta: "EXPLORE NOW",
      color: "var(--neo-yellow)",
      image: "/project2.jpg",
    },
    {
      title: "HEALTH PULSE",
      description:
        "Secure health monitoring app that synchronizes with wearable devices.",
      tags: ["TypeScript", "Node.js"],
      cta: "VIEW PROJECT",
      color: "var(--neo-blue)",
      image: "/project3.jpg",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 font-neo">
      {/* セクションタイトル */}
      <div className="mb-16">
        <h2 className="text-7xl font-black leading-none tracking-tighter text-neo-black md:text-9xl uppercase">
          Selected
          <br />
          <span className="text-neo-orange">Projects</span>
        </h2>
        <p className="mt-8 text-lg font-bold">
          High-energy web development powered by{" "}
          <span className="bg-neo-yellow px-2 border-2 border-neo-black">
            React
          </span>
          ,{" "}
          <span className="bg-neo-pink px-2 border-2 border-neo-black text-white">
            Next.js
          </span>
          , and{" "}
          <span className="bg-neo-blue px-2 border-2 border-neo-black">
            TypeScript
          </span>
          .
        </p>
      </div>

      {/* プロジェクトグリッド */}
      <div
        className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3"
        id="work"
      >
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="group relative flex flex-col border-4 border-neo-black bg-white transition-transform hover:-translate-x-1 hover:-translate-y-1"
            style={{ boxShadow: `10px 10px 0px 0px ${project.color}` }}
          >
            {/* 画像エリア */}
            <div className="relative h-64 border-b-4 border-neo-black bg-neo-gray/10 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>

            {/* コンテンツエリア */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-3xl font-black leading-none tracking-tighter uppercase mb-4">
                {project.title}
              </h3>
              <p className="mb-6 text-sm font-bold leading-snug text-neo-gray">
                {project.description}
              </p>

              {/* タグ */}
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

              {/* CTAボタン (下端に固定) */}
              <button
                className="mt-auto flex items-center justify-center gap-2 border-4 border-neo-black py-3 text-sm font-black uppercase transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
                style={{
                  backgroundColor: project.color,
                  boxShadow: "4px 4px 0px 0px var(--neo-black)",
                }}
              >
                {project.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
