import SectionHeader from "@/components/sections/SectionHeader";
import Reveal from "@/components/Reveal";

const COURSEWORK = [
  "Data Structures & Algorithm Analysis",
  "Computer Software Engineering",
  "Object-Oriented Computer Graphics Programming",
  "Database Management Systems",
  "Software Engineering Project Management",
];

const FIELDS = [
  { label: "Range", value: "Jan 2020 — Dec 2024" },
  { label: "Institution", value: "California State University, Sacramento" },
  { label: "Degree", value: "B.S., Computer Science" },
];

export default function Education() {
  return (
    <section id="education" className="border-b border-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="04 · Where I studied" title="Education" />

        <Reveal className="bracket-card mt-14 rounded-lg border border-line bg-panel p-6 sm:p-8">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-3">
            {FIELDS.map((field) => (
              <div key={field.label}>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-edge">{field.label}</dt>
                <dd className="mt-1.5 text-paper">{field.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border-t border-line pt-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-edge">Coursework</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {COURSEWORK.map((course) => (
                <span
                  key={course}
                  className="cursor-default rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/60 hover:text-paper"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
