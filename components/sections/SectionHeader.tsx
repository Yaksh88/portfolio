import Reveal from "@/components/Reveal";

export default function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-edge">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-paper sm:text-4xl">{title}</h2>
    </Reveal>
  );
}
