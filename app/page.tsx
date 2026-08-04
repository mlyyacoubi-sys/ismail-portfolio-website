import Link from "next/link";
import { ArrowUpRight, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { personal, summary, heroStats, experiences, projects, languages } from "./data/portfolio";
import Reveal from "./components/Reveal";
import Marquee from "./components/Marquee";
import { Monogram } from "./components/Logo";
import TiltPortrait from "./components/TiltPortrait";
import Counter from "./components/Counter";
import ParallaxLayer from "./components/ParallaxLayer";
import SplitText from "./components/SplitText";
import MagneticButton from "./components/MagneticButton";
import GoldParticles from "./components/GoldParticles";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const heroSummary = summary.split(". ").slice(0, 2).join(". ").replace(/\.*$/, ".");

  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #c9a24f 1px, transparent 1px), linear-gradient(to bottom, #c9a24f 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <ParallaxLayer
          speed={70}
          className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] lg:-right-16 lg:top-1/2 lg:-translate-y-1/2"
        >
          <Monogram ring={false} className="h-[26rem] w-[26rem] text-paper/[0.035]" />
        </ParallaxLayer>
        <GoldParticles count={22} />

        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:px-10 lg:py-28">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-brass-light">
                <span className="h-px w-8 bg-brass-light/60" />
                {personal.location} &middot; Available for Senior Roles
              </p>
            </Reveal>
            <h1 className="mt-7 font-display text-4xl uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <SplitText text={personal.name} delay={0.1} />
            </h1>
            <Reveal delay={0.5}>
              <p className="text-shimmer mt-4 text-sm uppercase tracking-[0.3em]">
                {personal.tagline}
              </p>
            </Reveal>
            <Reveal delay={0.58}>
              <p className="mt-6 max-w-lg text-paper/70">{heroSummary}</p>
            </Reveal>
            <Reveal delay={0.66}>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton>
                  <Link href="/contact" className="btn-ghost btn-ghost-light">
                    Get in Touch
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link href="/experience" className="btn-ghost btn-ghost-brass">
                    View Experience
                  </Link>
                </MagneticButton>
              </div>
            </Reveal>

            <Reveal delay={0.74}>
              <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-paper/10 pt-8 sm:grid-cols-4">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl text-paper sm:text-3xl">
                      <Counter value={stat.value} />
                    </p>
                    <p className="mt-1 text-[0.65rem] uppercase leading-relaxed tracking-[0.12em] text-paper/50">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={0} className="lg:mt-14">
            <TiltPortrait
              src="/images/ismail-yacoubi-portrait.png"
              alt={personal.name}
              caption="CBAP® · PMP® Certified"
            />
          </Reveal>
        </div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal className="card-shine flex gap-4 border border-line p-6 transition-colors duration-300 hover:border-brass/40">
            <ShieldCheck className="mt-1 shrink-0 text-brass" size={28} />
            <div>
              <h3 className="font-display text-lg uppercase tracking-wide text-ink">Regulatory Excellence</h3>
              <p className="mt-2 text-sm text-slate">
                DFSA compliance, KYC/AML governance, and banking regulation across regulated financial institutions with zero compliance incidents.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card-shine flex gap-4 border border-line p-6 transition-colors duration-300 hover:border-brass/40">
            <TrendingUp className="mt-1 shrink-0 text-brass" size={28} />
            <div>
              <h3 className="font-display text-lg uppercase tracking-wide text-ink">Measurable Transformation</h3>
              <p className="mt-2 text-sm text-slate">
                $2.1M+ in annual savings, 90% error reduction, and enterprise RPA/AI deployments across banking, fintech, and government.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="card-shine flex gap-4 border border-line p-6 transition-colors duration-300 hover:border-brass/40">
            <Users className="mt-1 shrink-0 text-brass" size={28} />
            <div>
              <h3 className="font-display text-lg uppercase tracking-wide text-ink">Executive Alignment</h3>
              <p className="mt-2 text-sm text-slate">
                Board-level reporting infrastructure and stakeholder leadership across 3+ directorates and 2+ VP portfolios.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.35em] text-brass-light">Trilingual Delivery</p>
              <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">
                One point of accountability, three languages deep.
              </h2>
              <p className="mt-6 max-w-md text-paper/70">
                Stakeholder workshops, executive briefings, and regulatory documentation, delivered natively — no translation layer between the boardroom and the build.
              </p>
            </Reveal>

            <div className="grid grid-cols-3 divide-x divide-paper/10 border-y border-paper/10">
              {languages.map((lang, i) => (
                <Reveal key={lang.name} delay={i * 0.1} className="px-4 py-8 text-center sm:px-8">
                  <p className="text-shimmer font-display text-4xl sm:text-5xl">
                    {lang.name.slice(0, 2).toUpperCase()}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.15em] text-paper">{lang.name}</p>
                  <p className="mt-1 text-[0.7rem] leading-relaxed text-paper/45">{lang.level}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
          <Reveal className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-brass">Selected Work</p>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Case studies in regulated transformation.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal
                key={project.title}
                delay={i * 0.1}
                className="card-shine group border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl hover:shadow-ink/5"
              >
                <div className="border-t-2 border-ink pt-6 transition-colors group-hover:border-brass">
                  <p className="text-xs uppercase tracking-[0.15em] text-brass">
                    {project.company}
                  </p>
                  <h3 className="mt-3 font-display text-xl text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate">{project.challenge}</p>
                  <ul className="mt-4 space-y-1">
                    {project.results.slice(0, 2).map((result) => (
                      <li key={result} className="text-sm font-medium text-ink">
                        &rarr; {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <MagneticButton>
              <Link href="/projects" className="btn-ghost btn-ghost-dark">
                All Projects
                <ArrowUpRight size={14} />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <Reveal className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-brass">Career Path</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            14+ Years, Three Countries.
          </h2>
        </Reveal>
        <div className="mt-14 space-y-8">
          {experiences.map((exp, i) => (
            <Reveal
              key={exp.company}
              delay={i * 0.08}
              className="flex flex-col justify-between gap-2 border-b border-line pb-6 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-display text-xl text-ink">{exp.company}</p>
                <p className="text-sm text-slate">{exp.role}</p>
              </div>
              <p className="text-sm uppercase tracking-[0.1em] text-brass">
                {exp.period}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
