import Reveal from "@/components/Reveal";

const COURSEWORK = [
  "Data Structures & Algorithm Analysis",
  "Computer Software Engineering",
  "Object-Oriented Computer Graphics Programming",
  "Database Management Systems",
  "Software Engineering Project Management",
];

export default function Education() {
  return (
    <section id="education" className="border-b border-line px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-[200px_1fr]">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Jan 2020 — Dec 2024</p>
          <div>
            <p className="text-lg font-semibold text-paper">California State University, Sacramento</p>
            <p className="text-sm text-edge">Bachelor of Science, Computer Science</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {COURSEWORK.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-muted"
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
