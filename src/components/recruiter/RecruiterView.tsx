"use client";

import { brand } from "@/data/brand";
import { caseStudies } from "@/data/case-studies";
import { education, experience, profile, skillCategories } from "@/data/resume";
import { LinkButton } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { Download, Mail, X } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";

export function RecruiterView() {
  const { recruiterMode, setRecruiterMode } = usePortfolioMode();
  if (!recruiterMode) return null;

  const featured = caseStudies.filter((c) => c.featured);
  const coreSkills = skillCategories.flatMap((c) => c.technologies).slice(0, 18);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#020617]">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brand.photoPath}
              alt={brand.photoAlt}
              className="h-16 w-16 rounded-2xl border border-cyan-300/30 object-cover shadow-[0_0_24px_rgba(34,211,238,0.2)]"
            />
            <div>
              <p className="text-xs tracking-[0.24em] text-cyan-300/80 uppercase">
                Recruiter Mode
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-white">
                {profile.name}
              </h1>
              <p className="text-slate-300">{profile.title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRecruiterMode(false)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-slate-200 hover:bg-white/5"
          >
            <X size={16} /> Exit recruiter mode
          </button>
        </div>

        <GlassPanel className="mb-5 p-5 sm:p-6">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Summary
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {profile.summary}
          </p>
          <p className="mt-3 text-sm text-cyan-100/90">{brand.positioning}</p>
        </GlassPanel>

        <div className="mb-5 grid gap-5 lg:grid-cols-2">
          <GlassPanel className="p-5">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
              Core skills
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {coreSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </GlassPanel>

          <GlassPanel className="p-5">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
              Education
            </h2>
            <p className="mt-3 font-medium text-white">
              {education.degree}, {education.school}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {education.dates} · {education.classification}
            </p>
            <p className="mt-2 text-sm text-slate-400">{education.ielts}</p>
          </GlassPanel>
        </div>

        <GlassPanel className="mb-5 p-5">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Experience
          </h2>
          <ol className="mt-4 space-y-4">
            {experience.map((job) => (
              <li key={job.id} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <p className="text-xs text-cyan-300/80">{job.dates}</p>
                <p className="mt-1 font-medium text-white">{job.role}</p>
                <p className="text-sm text-slate-400">
                  {job.company} · {job.location}
                </p>
                <p className="mt-2 text-sm text-slate-300">{job.condensed[0]}</p>
              </li>
            ))}
          </ol>
        </GlassPanel>

        <GlassPanel className="mb-5 p-5">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">
            Top three projects
          </h2>
          <ul className="mt-4 space-y-4">
            {featured.map((study) => (
              <li key={study.slug}>
                <a
                  href={`/projects/${study.slug}`}
                  className="font-medium text-cyan-200 hover:text-cyan-100"
                >
                  {study.title}
                </a>
                <p className="mt-1 text-sm text-slate-400">{study.summary}</p>
                <p className="mt-1 text-sm text-slate-300">{study.outcomes[0]}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>

        <div className="flex flex-wrap gap-3">
          <LinkButton href={profile.resumePath} download target="_blank" rel="noopener noreferrer">
            <Download size={16} /> View résumé
          </LinkButton>
          <LinkButton href={`mailto:${profile.email}`} variant="ghost">
            <Mail size={16} /> {profile.email}
          </LinkButton>
          <LinkButton
            href={profile.linkedin}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon size={16} /> LinkedIn
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
