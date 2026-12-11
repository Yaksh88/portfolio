"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import NodeGraph from "@/components/NodeGraph";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line px-6 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-edge"
        >
          Software Engineer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-7xl"
        >
          Yaksh Patel
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          I take ideas from prototype to production systems people actually use. Most
          recently I shipped a fintech app live on the App Store and Google Play and an
          enterprise AI platform, owning everything from REST APIs and AWS infrastructure to
          the AI systems running on top.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="/Assets/Yaksh_Patel_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-2.5 font-mono text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--signal)]"
          >
            View Résumé
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="mailto:yakshp008@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-2.5 font-mono text-sm text-paper transition-all hover:-translate-y-0.5 hover:border-edge hover:text-edge"
          >
            <Mail size={15} />
            Email
          </a>
          <a
            href="https://github.com/Yaksh88"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted transition-all hover:-translate-y-0.5 hover:text-paper"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/yakshpatel8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted transition-all hover:-translate-y-0.5 hover:text-paper"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto mt-14 max-w-6xl sm:mt-16"
      >
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
          // what I build with<span className="hidden sm:inline"> — hover to explore</span>
        </p>
        <NodeGraph />
      </motion.div>
    </section>
  );
}
