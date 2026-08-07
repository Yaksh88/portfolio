import Reveal from "@/components/Reveal";

const STATS = [
  { value: "33K+", label: "sync events / day handled by the webhook infra I built at Fuel AI" },
  { value: "50+", label: "API endpoints in Lumino's serverless FastAPI backend" },
  { value: "~10K", label: "lines of async FastAPI powering Meridian's retrieval service" },
  { value: "7", label: "services composing the Lumino wealth-management platform" },
];

export default function Impact() {
  return (
    <section aria-label="Impact at a glance" className="border-b border-line px-6 py-10 sm:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <p className="font-mono text-3xl font-semibold text-paper sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
