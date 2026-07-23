"use client";

import { motion } from "framer-motion";
import { ChevronDown, Download, Mail, Sparkles } from "lucide-react";
import { brand } from "@/data/brand";
import { heroTechRing, profile } from "@/data/resume";
import { LinkButton } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LabTerminal } from "@/components/sections/LabTerminal";
import { usePortfolioMode } from "@/context/PortfolioModeContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const { setAssistantOpen, setRecruiterMode, setRolePickerOpen } = usePortfolioMode();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center px-5 pb-24 pt-28 sm:px-8 lg:px-12"
      aria-labelledby="hero-name"
    >
      <div className="relative z-20 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate max-w-2xl"
        >
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-cyan-300/30 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.photoPath}
                alt={brand.photoAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[rgba(6,12,24,0.72)] px-3 py-1.5 backdrop-blur-md">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan-400/15 font-display text-sm font-semibold text-cyan-200">
                {brand.monogram}
              </span>
              <span className="text-xs font-semibold tracking-[0.22em] text-cyan-300/85 uppercase">
                Generative AI Laboratory
              </span>
            </div>
          </div>

          <h1
            id="hero-name"
            className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-slate-200 sm:text-2xl">{profile.title}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {brand.positioning}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {profile.focus.join(" · ")}
          </p>
          <p className="mt-4 text-sm text-slate-400">
            {profile.location} · {profile.availability}
          </p>

          <div className="relative z-30 mt-8 flex flex-wrap gap-3 rounded-2xl bg-[rgba(2,6,23,0.55)] p-1 backdrop-blur-sm">
            <LinkButton href="#projects" variant="primary">
              Explore My Work
            </LinkButton>
            <LinkButton
              href={profile.resumePath}
              variant="ghost"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} aria-hidden />
              Download Résumé
            </LinkButton>
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <Sparkles size={16} aria-hidden />
              Ask Rija’s AI
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <button
              type="button"
              onClick={() => setRecruiterMode(true)}
              className="rounded-full border border-cyan-300/25 px-3 py-1.5 text-cyan-200 hover:bg-cyan-400/10"
            >
              Recruiter Mode
            </button>
            <button
              type="button"
              onClick={() => setRolePickerOpen(true)}
              className="rounded-full border border-white/15 px-3 py-1.5 text-slate-300 hover:bg-white/5"
            >
              Choose focus
            </button>
            <a
              href="/why-hire-me"
              className="rounded-full border border-white/15 px-3 py-1.5 text-slate-300 hover:bg-white/5"
            >
              Why hire me
            </a>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-slate-500">
              Press Ctrl/⌘ K
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-300"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={18} />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-300"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-300"
              aria-label={`Email ${profile.email}`}
            >
              <Mail size={18} aria-hidden />
              Email
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
            {heroTechRing.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-[rgba(6,12,24,0.65)] px-3 py-1 text-xs text-slate-300 backdrop-blur-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="relative z-20 hidden lg:block">
          <LabTerminal />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-slate-400 uppercase transition hover:text-cyan-300"
      >
        Scroll
        <ChevronDown className="animate-bounce" size={18} aria-hidden />
      </a>
    </section>
  );
}
