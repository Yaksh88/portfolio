import { Braces, Server, Smartphone, Cpu, Database, Cloud } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const CATEGORIES = [
  {
    label: "Languages",
    icon: Braces,
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C++"],
  },
  {
    label: "Backend & APIs",
    icon: Server,
    items: ["FastAPI", "Express", "Django", "Flask", "REST", "GraphQL", "OAuth 2.0", "JWT", "Webhooks", "Event-driven architecture"],
  },
  {
    label: "Frontend / Mobile",
    icon: Smartphone,
    items: ["React", "React Native", "Vite", "Tailwind CSS", "TanStack Query"],
  },
  {
    label: "AI Engineering",
    icon: Cpu,
    items: [
      "LangGraph",
      "LangChain",
      "Agents (ReAct)",
      "Tool calling",
      "RAG",
      "Vector search",
      "Knowledge graphs",
      "LLM cost control",
      "Evals",
      "OpenAI / Anthropic / Groq / Gemini",
    ],
  },
  {
    label: "Data",
    icon: Database,
    items: ["PostgreSQL", "pgvector", "MongoDB", "Redis", "Neo4j", "Qdrant", "Firestore", "SQLite"],
  },
  {
    label: "Cloud & DevOps",
    icon: Cloud,
    items: ["AWS Lambda", "SQS", "EventBridge", "API Gateway", "S3", "GCP Cloud Run", "Docker", "Terraform", "CI/CD", "Prometheus"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="03 · What I work with" title="Skills" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal
                key={cat.label}
                delay={i * 0.05}
                className="bracket-card group rounded-lg border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-edge/60 hover:shadow-[0_12px_32px_-16px_var(--edge)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line-strong text-edge transition-colors duration-300 group-hover:border-edge/60">
                    <Icon size={15} strokeWidth={1.75} />
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-mono text-xs uppercase tracking-widest text-paper">{cat.label}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
