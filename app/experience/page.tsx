import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { experiences } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Experience | Ismail Yacoubi",
  description: "Professional experience across Desjardins, Cofomo, and Solingesa.",
};

export default function ExperiencePage() {
  return (
    <div>
      <PageHero
        eyebrow="Experience"
        title="A career built on regulated, high-stakes transformation."
        description="14+ years across Canada and Morocco, delivering measurable outcomes in banking, fintech, and government sectors."
      />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <div className="space-y-16">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.1} className="grid gap-8 lg:grid-cols-[280px_1fr]">
              <div>
                <p className="font-display text-2xl text-ink">{exp.company}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate">
                  <MapPin size={14} className="text-brass" />
                  {exp.location}
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.1em] text-brass">
                  {exp.period}
                </p>
                <p className="mt-4 font-medium text-ink">{exp.role}</p>
                {exp.subtitle && (
                  <p className="mt-1 text-sm text-slate">{exp.subtitle}</p>
                )}
              </div>

              <ul className="space-y-4 border-l border-line pl-8">
                {exp.achievements.map((achievement, j) => (
                  <li key={j} className="relative text-slate">
                    <span className="absolute -left-8 top-1.5 h-2 w-2 rounded-full bg-brass" />
                    {achievement}
                  </li>
                ))}
              </ul>

              {i < experiences.length - 1 && (
                <div className="lg:col-span-2">
                  <div className="mt-4 border-b border-line" />
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
