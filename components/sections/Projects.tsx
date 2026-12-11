import Image from "next/image";
import { FileText, Github, Tag } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

type Project = {
  name: string;
  tagline: string;
  summary: string;
  img: string;
  imgAlt: string;
  proof: { value: string; label: string };
  bullets: string[];
  stack: string[];
  code: string;
  release: string;
};

const PROJECTS: Project[] = [
  {
    name: "Switchboard",
    tagline: "Self-hosted LLM gateway",
    summary:
      "One OpenAI-compatible API in front of OpenAI, Anthropic and self-hosted models. Point any OpenAI SDK at it by changing base_url; it handles routing, failover, caching, rate limits, budgets and cost tracking.",
    img: "/Assets/projects/switchboard.jpg",
    imgAlt: "Switchboard dashboard showing request traffic, latency and cost over time",
    proof: { value: "10 of 50", label: "concurrent requests admitted against a rate-limit bucket of 10: exactly the limit" },
    bullets: [
      "Routes each model alias through an ordered list of providers, with retries, exponential backoff, failover and per-target circuit breakers.",
      "Enforces per-key rate limits and monthly budgets with an atomic Redis Lua token bucket.",
      "Exact and semantic response caching with per-request cost tracking; request logs go through a bounded async queue so Postgres stays off the hot path.",
      "Handles streaming edge cases: client disconnects log as 499 with no partial cache writes, and mid-stream errors are reported in-band.",
      "Tool calling through the Anthropic adapter, translating OpenAI tools and tool_calls both ways, streamed responses included.",
      "A CI eval harness fails the build when a prompt or model change makes answers worse; 162 tests run against real Redis and Postgres, with mypy --strict.",
    ],
    stack: ["Python", "FastAPI", "Redis", "PostgreSQL", "React", "Prometheus", "Docker"],
    code: "https://github.com/Yaksh88/switchboard",
    release: "https://github.com/Yaksh88/switchboard/releases",
  },
  {
    name: "Strand",
    tagline: "Durable workflow engine for TypeScript",
    summary:
      "Write a multi-step process as an ordinary async function. Strand records each step's result, so a run survives crashes, deploys and restarts, can sleep for days, wait for an outside event, retry with backoff and run on a cron schedule. Postgres is the only dependency.",
    img: "/Assets/projects/strand.jpg",
    imgAlt: "Strand dashboard run timeline showing a handover after a worker stopped responding",
    proof: { value: "1,000 / 1,000", label: "runs completed while workers were killed and frozen mid-flight" },
    bullets: [
      "Workers claim runs with FOR UPDATE SKIP LOCKED under a lease; every state change is checked against a per-claim fencing token, so a stalled worker can never overwrite the one that took over.",
      "Durable sleep, buffered signals with timeouts, per-step timeouts, and cron schedules fired by one leader elected with a Postgres advisory lock.",
      "A chaos test kills workers with SIGKILL and freezes others past their lease, then audits the database. Remove the fencing check and none of the 1,000 runs complete.",
      "Drains about 2,700 runs (8,100 steps) a second with four workers on a laptop; 178 tests, with the race tests mutation-checked.",
      "REST API, Prometheus metrics and a React dashboard with a run timeline that shows retries, sleeps, signal waits and worker handovers.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React", "Prometheus", "Docker"],
    code: "https://github.com/Yaksh88/strand",
    release: "https://github.com/Yaksh88/strand/releases",
  },
];

type EarlierProject = {
  title: string;
  context: string;
  description: string;
  img: string;
  stack: string[];
  code?: string;
  doc?: string;
};

const EARLIER: EarlierProject[] = [
  {
    title: "TravelX",
    context: "Immigration verification system, built for Vendia",
    description:
      "A full-stack immigration verification platform with create, read, update and delete support for passenger records, built for the client Vendia. I led a team of six through Agile sprints and delivered the MVP on time.",
    img: "/Assets/travelx.png",
    stack: ["React", "Django", "AWS", "Firebase", "Vendia"],
    doc: "/Assets/Dino_Deliverable2.pdf",
  },
  {
    title: "Real estate listings",
    context: "Full-stack marketplace",
    description:
      "A listings platform with map search, real-time chat between buyers and sellers over Socket.io, and JWT authentication.",
    img: "/Assets/estate.png",
    stack: ["React", "Express", "MongoDB", "Socket.io", "JWT"],
    code: "https://github.com/Yaksh88/Estate/tree/estate",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="02 · Things I've built" title="Projects" />
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Two open-source infrastructure projects, MIT licensed, built and released through pull
          requests with CI on every change, followed by earlier full-stack work.
        </p>

        <div className="mt-14 flex flex-col gap-20">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.name}
              className="grid grid-cols-1 gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-lg border border-line bg-ink transition-colors hover:border-edge/60"
                >
                  <div className="relative aspect-[1440/666] w-full">
                    <Image
                      src={project.img}
                      alt={project.imgAlt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </a>

                <div className="mt-6 border-l-2 border-signal pl-4">
                  <p className="font-mono text-2xl font-semibold text-paper">{project.proof.value}</p>
                  <p className="mt-1 text-sm leading-snug text-muted">{project.proof.label}</p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-paper">{project.name}</h3>
                <p className="mt-1 text-edge">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {project.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-signal px-4 py-1.5 font-mono text-xs font-medium text-ink transition-all hover:-translate-y-0.5"
                  >
                    <Github size={13} />
                    View code
                  </a>
                  <a
                    href={project.release}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
                  >
                    <Tag size={13} />
                    Releases
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 border-t border-line pt-10">
          <h3 className="text-xl font-semibold tracking-tight text-paper">Earlier full-stack work</h3>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EARLIER.map((project) => (
              <Reveal
                key={project.title}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-panel"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-ink">
                  <Image
                    src={project.img}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="text-lg font-semibold text-paper">{project.title}</h4>
                  <p className="text-sm text-edge">{project.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
                      >
                        <Github size={13} />
                        View code
                      </a>
                    )}
                    {project.doc && (
                      <a
                        href={project.doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
                      >
                        <FileText size={13} />
                        Project document
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-10 flex items-center gap-2 text-sm text-muted">
          <Github size={16} />
          More work lives at{" "}
          <a
            href="https://github.com/Yaksh88"
            target="_blank"
            rel="noopener noreferrer"
            className="text-edge hover:underline"
          >
            github.com/Yaksh88
          </a>
        </p>
      </div>
    </section>
  );
}
