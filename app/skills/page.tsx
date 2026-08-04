import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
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
          {skillEntries.map(([category, items]) => (
            <div key={category} className="border border-line p-6">
              <h3 className="font-display text-lg text-ink">{category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border border-line bg-white px-3 py-1.5 text-xs text-slate"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <SectionHeading index="02" title="Technical & Platform Expertise" />
          <div className="grid gap-8 md:grid-cols-2">
            {techEntries.map(([category, items]) => (
              <div key={category}>
                <h3 className="font-display text-lg text-ink">{category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="border border-brass/40 px-3 py-1.5 text-xs text-navy"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
