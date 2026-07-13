import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const CATEGORIES = [
  { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "GraphQL", "Elixir"] },
  { label: "Backend", items: ["FastAPI", "Express.js", "Flask", "Django", "Spring", "React.js", "EJS", "Bootstrap"] },
  {
    label: "Frontend / Mobile",
    items: ["React", "React Native", "TypeScript", "Vite", "Tailwind CSS", "Radix UI", "TanStack Query", "Recharts"],
  },
  {
    label: "AI & Agents",
    items: [
      "LangGraph",
      "LangChain",
      "LLM Agents (ReAct)",
      "RAG",
      "Graphiti",
      "GPT-4o",
      "Claude",
      "Groq",
      "Gemini",
      "Langfuse",
    ],
  },
  {
    label: "Databases & ORMs",
    items: ["PostgreSQL", "pgvector", "MongoDB", "Neo4j", "Qdrant", "Firebase", "Redis", "SQLite"],
  },
  {
    label: "DevOps & Cloud",
    items: ["AWS Lambda", "SQS", "EventBridge", "S3", "GCP Cloud Run", "App Engine", "Docker", "Terraform", "GitHub Actions"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="03 · What I work with" title="Skills" />

        <div className="mt-14 flex flex-col">
          {CATEGORIES.map((cat, i) => (
            <Reveal
              key={cat.label}
              delay={i * 0.05}
              className="grid grid-cols-1 gap-3 border-t border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-6"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-edge">{cat.label}</p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="cursor-default rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/60 hover:text-paper"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
