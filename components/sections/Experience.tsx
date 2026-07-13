import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const PRODUCTS = [
  {
    name: "Meridian",
    tagline: "Enterprise AI Knowledge Assistant",
    detail: "Multi-tenant RAG platform with hybrid vector + knowledge-graph retrieval.",
    stack: ["Python", "FastAPI", "LangGraph", "Graphiti", "pgvector", "Neo4j", "Qdrant", "React", "TypeScript"],
    bullets: [
      "Hybrid RAG pipeline running parallel vector search (pgvector/Qdrant) and Neo4j graph traversal via asyncio.gather, with reranking, conditional routing, LLM relevance grading, and automatic query rewriting.",
      "LLM-powered knowledge-graph construction with Graphiti — auto-extracting entities and temporal relationships with cross-document dedup and idempotent re-ingestion.",
      "Provider-agnostic LLM layer (OpenAI, Anthropic, Groq, Gemini) with multi-source ingestion from Drive, Confluence, Gmail, OneDrive, SharePoint, and Trello.",
      "Real-time SSE streaming, JWT + Google OAuth, per-user ACLs, and human-in-the-loop approval gates in a ~10K LOC async FastAPI microservice.",
    ],
  },
  {
    name: "Lumino",
    tagline: "AI-Powered Wealth Management Platform",
    detail: "7-service fintech platform: mobile app, web app, serverless backend, agentic AI insight engine.",
    stack: ["Python", "FastAPI", "LangGraph", "React Native", "MongoDB", "AWS Lambda", "Terraform", "Plaid"],
    bullets: [
      "Agentic financial-insight engine built from scratch with LangGraph — a 3-phase ReAct workflow (triage → investigation → selection) over ~15 constrained tools, reasoning on computed evidence to avoid hallucinated claims.",
      "Serverless backend (FastAPI + MongoDB on AWS Lambda, 50+ endpoints) with Plaid bank sync, Terraform IaC, and HMAC-signed webhooks.",
      "Cross-platform React Native app (31K LOC, 17 feature areas) with biometric unlock, push notifications, and optimistic caching via TanStack Query.",
      "Real-time sync infrastructure replacing legacy 24-hour batch jobs — 33K+ events processed per day.",
    ],
  },
];

const ROLES = [
  {
    range: "Oct 2025 — Present",
    company: "Kaizen Software Systems",
    title: "Software Engineer",
    lead: "Building two production AI products end-to-end — an enterprise RAG knowledge assistant and an agentic fintech wealth platform — owning full-stack architecture from mobile and web through AI pipelines and cloud infra.",
    products: PRODUCTS,
  },
  {
    range: "Jan 2025 — Dec 2025",
    company: "Fuel AI",
    title: "Founding Software Engineer",
    lead: null,
    bullets: [
      "Replaced a 24-hour batch sync with real-time webhook infrastructure processing 33K+ events per day.",
      "Built retry-safe APIs with exponential backoff to absorb 50+ monthly Firebase outages without downtime.",
      "Shipped a client-facing Panel Bot (Node.js/Express, Firebase) for instant data delivery to partners.",
      "Deployed microservices to GCP Cloud Run and App Engine, tuned for low cold-start latency under load.",
    ],
  },
  {
    range: "Dec 2024 — Apr 2025",
    company: "Nutriverse AI",
    title: "Full Stack Engineer Intern",
    lead: null,
    bullets: [
      "Built an AI nutrition assistant (React, React Native, Flask, Firebase, Hugging Face) with GPT-driven meal suggestions.",
      "Integrated OpenAI GPT for NLP-based interactions and the Google Places API for nearby-location suggestions.",
      "Applied prompt engineering and LLM orchestration patterns to personalize outputs.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="01 · Where I've worked" title="Experience" />

        <div className="mt-14 flex flex-col gap-16">
          {ROLES.map((role, i) => (
            <Reveal
              key={role.company}
              delay={i * 0.08}
              className="grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{role.range}</p>
                <p className="mt-2 text-lg font-semibold text-paper">{role.company}</p>
                <p className="text-sm text-edge">{role.title}</p>
              </div>

              <div>
                {role.lead && <p className="max-w-2xl leading-relaxed text-muted">{role.lead}</p>}

                {role.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-edge" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                {role.products && (
                  <div className="mt-8 flex flex-col gap-6">
                    {role.products.map((product) => (
                      <div
                        key={product.name}
                        className="group rounded-lg border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-edge/60 hover:shadow-[0_12px_32px_-16px_var(--edge)]"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-mono text-base font-semibold text-paper">{product.name}</h3>
                          <span className="text-sm text-edge">{product.tagline}</span>
                        </div>
                        <p className="mt-1 text-sm text-muted">{product.detail}</p>

                        <ul className="mt-4 flex flex-col gap-2.5">
                          {product.bullets.map((b) => (
                            <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                              {b}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {product.stack.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-edge/40 group-hover:text-paper"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
