import Reveal from "./Reveal";
import GoldParticles from "./GoldParticles";
import { Monogram } from "./Logo";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink text-paper">
      <Monogram
        ring={false}
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 text-paper/[0.035] sm:h-96 sm:w-96"
      />
      <GoldParticles count={12} />

      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-brass-light">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-paper/70">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
