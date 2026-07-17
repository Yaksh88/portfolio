import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24 sm:px-10 sm:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-edge">04 · Get in touch</p>
        <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
          Let&apos;s build something that ships.
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
          Open to software engineering roles across the stack - frontend, backend, infra, or
          AI-adjacent systems. I reply within a day.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:yakshp008@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-2.5 font-mono text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--signal)]"
          >
            <Mail size={16} />
            yakshp008@gmail.com
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <a
            href="https://github.com/Yaksh88"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-all hover:-translate-y-0.5 hover:text-paper"
          >
            <Github size={17} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yakshpatel8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-all hover:-translate-y-0.5 hover:text-paper"
          >
            <Linkedin size={17} />
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
