"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#top" className="group font-mono text-sm font-semibold tracking-wide text-paper">
          YP<span className="text-signal transition-transform duration-300 group-hover:scale-125 inline-block">.</span>
        </a>

        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest sm:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`group relative pb-1 transition-colors hover:text-paper ${
                active === link.id ? "text-signal" : "text-muted"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  active === link.id ? "scale-x-100" : ""
                }`}
              />
            </a>
          ))}
        </nav>

        <a
          href="/Assets/Yaksh_Patel_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-paper transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal sm:inline-block"
        >
          Résumé
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-paper sm:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col items-center gap-6 border-t border-line bg-ink py-8 font-mono text-sm uppercase tracking-widest sm:hidden">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="text-paper">
              {link.label}
            </a>
          ))}
          <a
            href="/Assets/Yaksh_Patel_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="text-signal"
          >
            Résumé
          </a>
        </nav>
      )}
    </header>
  );
}
