import Image from "next/image";
import { ExternalLink, FileText, Github } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const PROJECTS = [
  {
    title: "Brainwave",
    description:
      "An immersive, AI-product-style front end with a 3D-influenced interface, built to explore modern UX patterns beyond the standard SaaS template.",
    img: "/Assets/brainwave.png",
    stack: ["React", "Tailwind CSS"],
    live: "https://f43wbe.web.app/",
    code: "https://github.com/Yaksh88/Brainwave",
  },
  {
    title: "Real Estate App",
    description:
      "A full-stack listings platform with real-time chat, map search, and authentication.",
    img: "/Assets/estate.png",
    stack: ["React", "Express", "MongoDB", "JWT", "Socket.io"],
    code: "https://github.com/Yaksh88/Estate/tree/estate",
  },
  {
    title: "TravelX: Immigration Verification System",
    description:
      "A full-stack immigration verification platform with CRUD support for passenger records, built for client Vendia. Led a team of 6 through Agile sprints to deliver the MVP on time.",
    img: "/Assets/travelx.png",
    stack: ["React", "Django", "AWS", "Firebase", "Vendia"],
    doc: "/Assets/Dino_Deliverable2.pdf",
  },
  {
    title: "Airbnb Clone",
    description:
      "A multi-page, responsive front end rebuilding Airbnb's search-and-book flow, with routing and a working date picker.",
    img: "/Assets/airbnb.png",
    stack: ["React", "React Router", "CSS Flexbox"],
    live: "https://airbnb-clone-b03f4.web.app/",
    code: "https://github.com/Yaksh88/Airbnb",
  },
  {
    title: "Resume Builder",
    description:
      "A vanilla JS site that generates a formatted résumé from user input, built out of my own job-hunting needs.",
    img: "/Assets/resume.png",
    stack: ["JavaScript", "HTML/CSS"],
    live: "https://yaksh88.github.io/Resume-Builder/",
    code: "https://github.com/Yaksh88/Resume-Builder",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="02 · Things I've built" title="Projects" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i % 3) * 0.08}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-edge/60 hover:shadow-[0_16px_40px_-20px_var(--edge)]"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-ink">
                <Image
                  src={project.img}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold leading-snug text-paper transition-colors duration-200 group-hover:text-edge">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-edge/40 group-hover:text-paper"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
                    >
                      <ExternalLink size={13} />
                      Visit
                    </a>
                  )}
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1.5 font-mono text-xs font-medium text-ink transition-all hover:-translate-y-0.5"
                    >
                      <Github size={13} />
                      Code
                    </a>
                  )}
                  {project.doc && (
                    <a
                      href={project.doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
                    >
                      <FileText size={13} />
                      Documentation
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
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
