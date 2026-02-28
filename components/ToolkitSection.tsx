import { Code2, Compass, Cpu } from "lucide-react";

export default function ToolkitSection() {
  const tools = [
    {
      title: "REACT",
      description: "Building scalable components with maximum efficiency.",
      icon: <Code2 className="text-neo-orange" size={32} />,
      shadowColor: "var(--neo-orange)",
    },
    {
      title: "NEXT.JS",
      description: "The core of my full-stack web applications.",
      icon: <Compass className="text-neo-pink" size={32} />,
      shadowColor: "var(--neo-pink)",
    },
    {
      title: "TYPESCRIPT",
      description: "Type-safe code that never fails under pressure.",
      icon: <Cpu className="text-neo-yellow" size={32} />,
      shadowColor: "var(--neo-yellow)",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 font-neo">
      {/* セクションタイトル */}
      <div className="mb-12 flex items-center gap-4">
        <div className="h-6 w-12 border-4 border-neo-black bg-neo-orange" />
        <h2 className="text-4xl font-black uppercase tracking-tight text-neo-black">
          My Toolkit
        </h2>
      </div>

      {/* ツールカード一覧 */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {tools.map((tool) => (
          <div
            key={tool.title}
            className="group relative border-4 border-neo-black bg-white p-8 transition-transform hover:-translate-x-1 hover:-translate-y-1"
            style={{
              // インラインスタイルで各カード固有の影の色を指定
              boxShadow: `8px 8px 0px 0px ${tool.shadowColor}`,
            }}
          >
            <div className="mb-6 flex items-center gap-3">
              {tool.icon}
              <h3 className="text-2xl font-black uppercase">{tool.title}</h3>
            </div>
            <p className="text-sm font-bold leading-relaxed text-neo-gray">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
