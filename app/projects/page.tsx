import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import { projects } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Ismail Yacoubi",
  description: "Case studies in enterprise transformation, compliance, and digital banking.",
};

export default function ProjectsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Projects"
        title="Case studies in regulated transformation."
        description="A selection of enterprise initiatives spanning payroll modernization, ITSM governance, executive reporting, and digital banking."
      />

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <div className="space-y-14">
          {projects.map((project, i) => (
            <article key={project.title} className="border border-line">
              <div className="grid gap-8 p-8 lg:grid-cols-[1fr_1fr] lg:p-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-brass">
                    {String(i + 1).padStart(2, "0")} &middot; {project.company}
                  </p>
                  <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                    {project.title}
                  </h2>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line px-3 py-1 text-xs uppercase tracking-[0.05em] text-slate"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-brass">Challenge</p>
                    <p className="mt-2 text-sm text-slate">{project.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-brass">Approach</p>
                    <p className="mt-2 text-sm text-slate">{project.approach}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-brass">Results</p>
                    <ul className="mt-2 space-y-1">
                      {project.results.map((result) => (
                        <li key={result} className="text-sm font-medium text-navy">
                          &rarr; {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
