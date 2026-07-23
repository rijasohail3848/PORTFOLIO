import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { ArchitectureDiagram } from "@/components/case-study/ArchitectureDiagram";
import { DemoPlayer } from "@/components/case-study/DemoPlayer";
import { LinkButton } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study" };
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/#projects"
          className="text-sm text-cyan-300 hover:text-cyan-200"
        >
          ← Back to projects
        </Link>

        <p className="mt-8 text-xs tracking-[0.24em] text-cyan-300/80 uppercase">
          {study.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-400">{study.summary}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <GlassPanel className="p-5">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
              The problem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.problem}</p>
          </GlassPanel>
          <GlassPanel className="p-5">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
              Exact role
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.role}</p>
          </GlassPanel>
        </div>

        <div className="mt-6">
          <ArchitectureDiagram nodes={study.architecture} title={study.title} />
        </div>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-white">
            Key technical decisions
          </h2>
          <ul className="mt-4 space-y-3">
            {study.decisions.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-white">
            Challenges and solutions
          </h2>
          <div className="mt-4 space-y-3">
            {study.challenges.map((item) => (
              <GlassPanel key={item.challenge} className="p-4">
                <p className="text-sm font-medium text-cyan-100">{item.challenge}</p>
                <p className="mt-2 text-sm text-slate-400">{item.solution}</p>
              </GlassPanel>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-white">
            Measurable outcomes
          </h2>
          <ul className="mt-4 space-y-2">
            {study.outcomes.map((item) => (
              <li key={item} className="text-sm text-slate-300">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-white">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-cyan-300/20 px-3 py-1.5 text-sm text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 font-display text-2xl font-semibold text-white">Demo</h2>
          <DemoPlayer {...study.demo} />
        </section>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-white">
            Lessons learned
          </h2>
          <ul className="mt-4 space-y-2">
            {study.lessons.map((item) => (
              <li key={item} className="text-sm text-slate-300">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/#contact" variant="primary">
            Contact Rija
          </LinkButton>
          <LinkButton href="/why-hire-me" variant="ghost">
            Why hire me
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
