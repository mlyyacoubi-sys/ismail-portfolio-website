import type { Metadata } from "next";
import { GraduationCap, Award, Languages as LanguagesIcon } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { summary, education, certifications, languages } from "../data/portfolio";

export const metadata: Metadata = {
  title: "About | Ismail Yacoubi",
  description: "Executive summary, education, certifications, and languages of Ismail Yacoubi.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About"
        title="A trilingual transformation leader trusted with regulated financial infrastructure."
        description="14+ years scaling digital transformation, regulatory compliance, and RPA/AI innovation across banking, fintech, and government."
      />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <SectionHeading index="01" title="Executive Summary" />
        <p className="max-w-3xl text-lg leading-relaxed text-slate">{summary}</p>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <SectionHeading index="02" title="Education" />
          <div className="grid gap-6 md:grid-cols-3">
            {education.map((item, i) => (
              <Reveal
                key={item.degree}
                delay={i * 0.08}
                className="card-shine border border-line p-6 transition-colors duration-300 hover:border-brass/40"
              >
                <GraduationCap className="text-brass" size={24} />
                <p className="mt-4 font-display text-lg text-ink">{item.degree}</p>
                <p className="mt-2 text-sm text-slate">{item.institution}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.1em] text-brass">{item.year}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <SectionHeading index="03" title="Certifications & Affiliations" />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal
              key={cert.name}
              delay={i * 0.08}
              className="card-shine flex items-start gap-4 border border-line p-6 transition-colors duration-300 hover:border-brass/40"
            >
              <Award className="mt-1 shrink-0 text-brass" size={24} />
              <div>
                <p className="font-display text-lg text-ink">{cert.name}</p>
                <p className="mt-1 text-sm text-slate">{cert.issuer}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.1em] text-brass">{cert.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <SectionHeading index="04" title="Languages & Cultural Competencies" />
          <div className="grid gap-6 sm:grid-cols-3">
            {languages.map((lang, i) => (
              <Reveal
                key={lang.name}
                delay={i * 0.08}
                className="card-shine flex items-start gap-3 border border-line p-6 transition-colors duration-300 hover:border-brass/40"
              >
                <LanguagesIcon className="mt-1 shrink-0 text-brass" size={22} />
                <div>
                  <p className="font-display text-lg text-ink">{lang.name}</p>
                  <p className="mt-1 text-sm text-slate">{lang.level}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate">
            Multicultural team leadership and stakeholder management across Canada, Morocco, and the UAE.
          </p>
        </div>
      </section>
    </div>
  );
}
