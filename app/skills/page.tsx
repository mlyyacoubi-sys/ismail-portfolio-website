import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { skills, technicalExpertise } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Skills | Ismail Yacoubi",
  description: "Core competencies and technical platform expertise.",
};

export default function SkillsPage() {
  const skillEntries = Object.entries(skills);
  const techEntries = Object.entries(technicalExpertise);

  return (
    <div>
      <PageHero
        eyebrow="Skills"
        title="Core competencies built across regulated industries."
        description="From DFSA compliance to enterprise RPA and executive reporting — a breadth of skills grounded in real delivery."
      />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <SectionHeading index="01" title="Core Competencies & Areas of Expertise" />
        <div className="grid gap-8 md:grid-cols-2">
          {skillEntries.map(([category, items], i) => (
            <Reveal
              key={category}
              delay={i * 0.06}
              className="card-shine border border-line p-6 transition-colors duration-300 hover:border-brass/40"
            >
              <h3 className="font-display text-lg text-ink">{category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border border-line bg-white px-3 py-1.5 text-xs text-slate transition-colors hover:border-brass hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <SectionHeading index="02" title="Technical & Platform Expertise" />
          <div className="grid gap-8 md:grid-cols-2">
            {techEntries.map(([category, items], i) => (
              <Reveal key={category} delay={i * 0.06}>
                <h3 className="font-display text-lg text-ink">{category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="border border-brass/40 px-3 py-1.5 text-xs text-navy transition-colors hover:bg-brass/10"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
