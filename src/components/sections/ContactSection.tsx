"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/resume";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { LinkButton } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-5 py-24 pb-32 sm:px-8 lg:px-12"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's Build Intelligent Systems"
          description="Open to remote AI engineering roles across agents, RAG, voice AI, and production backends."
          align="center"
        />

        <GlassPanel className="mx-auto p-6 sm:p-8 md:p-10">
          <div className="text-center">
            <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {profile.name}
            </p>
            <p className="mt-2 text-slate-400">{profile.title}</p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <Mail size={18} className="text-cyan-300" aria-hidden />
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <LinkedInIcon size={18} className="text-cyan-300" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <GitHubIcon size={18} className="text-cyan-300" />
                GitHub
              </a>
            </li>
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
              <MapPin size={18} className="text-cyan-300" aria-hidden />
              {profile.location}
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-transparent px-5 py-2.5 text-sm text-slate-100 transition hover:border-cyan-300/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={16} aria-hidden />
                  Email copied
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden />
                  Copy email
                </>
              )}
            </button>
            <LinkButton
              href={profile.resumePath}
              variant="primary"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} aria-hidden />
              Download Résumé
            </LinkButton>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
