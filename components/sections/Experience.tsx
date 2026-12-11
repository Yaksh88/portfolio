import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const PRODUCTS = [
  {
    name: "Lumino",
    tagline: "Wealth management platform",
    detail: "luminowealth.ai, live on iOS and Android with 300+ users.",
    stack: ["TypeScript", "React Native", "React", "Python", "FastAPI", "AWS Lambda", "MongoDB", "Terraform", "Plaid", "LangGraph"],
    bullets: [
      "Built a fintech app for iOS, Android and web that links bank accounts through Plaid and gives users daily budgets, net worth tracking, goals, debt and monthly reports.",
      "Built an AI alert system with 25+ detectors that flags fraud, duplicate charges and subscription price hikes, using a LangGraph agent with a quality gate, delivered by push and email.",
      "Built an AI assistant that answers money questions by calling read-only tools over live transaction data, with user identity injected server-side so one user can never reach another's.",
      "Designed a serverless AWS backend (Lambda, SQS, EventBridge) with 25+ REST modules that processes bank webhooks idempotently and runs scheduled daily insights.",
      "Secured the API with OAuth, JWT and rotating refresh tokens, verifying Plaid webhook signatures and Apple purchase receipts server-side.",
      "Migrated hand-built AWS infrastructure for dev and prod to Terraform with zero downtime, and built a cost dashboard that cut cloud and LLM spend by 20%.",
    ],
  },
  {
    name: "Meridian",
    tagline: "Enterprise AI platform",
    detail: "Workplace search, an AI assistant and agents, grounded in a company's internal data and permissions.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Neo4j", "Qdrant", "LangGraph", "Docker"],
    bullets: [
      "Built the ingestion pipeline that pulls documents from six work tools (Google Drive, Confluence, Gmail, SharePoint, OneDrive, Trello), chunks and embeds them into a vector store, and deduplicates on content so re-syncing never duplicates data.",
      "Designed retrieval that runs vector search and a Neo4j knowledge graph in parallel, so the assistant answers relationship questions (who owns what, how things connect) that similarity search alone misses, with caching that skips the model on high-confidence matches.",
      "Enforced per-user permissions at query time, so restricted documents never enter the retrieval path.",
    ],
  },
];

const ROLES = [
  {
    range: "Oct 2025 — Nov 2026",
    company: "Kaizen Software Systems",
    title: "Software Engineer",
    lead: "Product studio shipping enterprise and consumer software. I owned the APIs, AWS infrastructure and the AI systems on both products below.",
    products: PRODUCTS,
  },
  {
    range: "Jan 2025 — Dec 2025",
    company: "Fuel AI",
    title: "Founding Software Engineer",
    lead: "Data marketplace connecting model builders with a global network of data collectors.",
    bullets: [
      "Replaced 24-hour batch jobs with a webhook-driven pipeline processing 33K+ events a day, cutting delivery from a full day to near real time.",
      "Kept delivery running through 50+ upstream outages a month with retries and error monitoring, without manual intervention.",
      "Deployed containerized services to GCP Cloud Run with automated CI/CD, tuned for low cold-start latency and autoscaling.",
      "Shipped a status service giving partner teams live visibility into the pipeline.",
    ],
  },
  {
    range: "Dec 2024 — Apr 2025",
    company: "Nutriverse AI",
    title: "Full Stack Engineer Intern",
    lead: null,
    bullets: [
      "Built a mobile nutrition assistant on React Native, Flask and Firebase that generates personalized meal plans from user dietary profiles.",
      "Added location-aware restaurant suggestions through the Google Places API.",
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
