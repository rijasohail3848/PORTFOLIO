import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/data/brand";
import { caseStudies } from "@/data/case-studies";
import { education, experience, profile } from "@/data/resume";
import { LinkButton } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Why hire me",
  description:
    "One-page summary of why Rija Sohail is a strong fit for Generative AI Engineer roles.",
};

export default function WhyHireMePage() {
  const featured = caseStudies.filter((study) => study.featured);

  return (
    <div className="min-h-screen bg-[#020617] px-5 py-12 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-cyan-300 hover:text-cyan-200">
          ← Back to portfolio
        </Link>
        <h1 className="mt-8 font-display text-4xl font-semibold text-white">
          Why hire {profile.name}?
        </h1>
        <p className="mt-4 text-lg text-slate-300">{brand.positioning}</p>

        <GlassPanel className="mt-8 p-6">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Fit for AI Engineer roles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {profile.summary}
          </p>
          <ul className="mt-4 space-y-2">
            {brand.principles.map((principle) => (
              <li key={principle} className="text-sm text-slate-400">
                • {principle}
              </li>
            ))}
          </ul>
        </GlassPanel>

        <GlassPanel className="mt-5 p-6">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Proof points
          </h2>
          <ul className="mt-4 space-y-3">
            {featured.map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/projects/${study.slug}`}
                  className="font-medium text-cyan-200 hover:text-cyan-100"
                >
                  {study.title}
                </Link>
                <p className="mt-1 text-sm text-slate-400">{study.outcomes[0]}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>

        <GlassPanel className="mt-5 p-6">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Current trajectory
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            {experience[0].role} at {experience[0].company} ({experience[0].dates})
          </p>
          <p className="mt-2 text-sm text-slate-400">
            {education.degree}, {education.school} · {education.classification}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Preferred roles: {brand.preferredRoles.join(" · ")}
          </p>
          <p className="mt-2 text-sm text-slate-400">{profile.availability}</p>
        </GlassPanel>

        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={`mailto:${profile.email}`}>Email me</LinkButton>
          <LinkButton
            href={profile.resumePath}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download résumé
          </LinkButton>
          <LinkButton
            href={profile.linkedin}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
