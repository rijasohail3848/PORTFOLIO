"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { AskRijaAssistant } from "@/components/assistant/AskRijaAssistant";
import { Navigation } from "@/components/layout/Navigation";
import { Preloader } from "@/components/layout/Preloader";
import { RolePicker } from "@/components/layout/RolePicker";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { StickyActions } from "@/components/layout/StickyActions";
import { ScrollRevealProvider } from "@/components/motion/ScrollRevealProvider";
import { RecruiterView } from "@/components/recruiter/RecruiterView";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DemoPlayer } from "@/components/case-study/DemoPlayer";
import { UniverseFallback } from "@/components/canvas/UniverseFallback";
import { PortfolioModeProvider, usePortfolioMode } from "@/context/PortfolioModeContext";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SceneCanvas = dynamic(() => import("@/components/canvas/SceneCanvas"), {
  ssr: false,
  loading: () => null,
});

function PortfolioShell() {
  const tier = useDeviceTier();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { effectiveReducedMotion, recruiterMode } = usePortfolioMode();
  const [progress, setProgress] = useState(0.05);
  const [ready, setReady] = useState(false);
  const [bootDone, setBootDone] = useState(false);

  const onProgress = useCallback((value: number) => {
    setProgress((prev) => Math.max(prev, value));
  }, []);

  const handleReady = useCallback(() => {
    setProgress(1);
    setReady(true);
  }, []);

  useEffect(() => {
    const fallback = window.setTimeout(() => {
      setProgress(1);
      setReady(true);
    }, 1800);
    return () => window.clearTimeout(fallback);
  }, []);

  // Only hide WebGL in recruiter mode — otherwise keep the universe alive
  const showUniverse = !recruiterMode;

  return (
    <ScrollRevealProvider>
      {!bootDone ? (
        <Preloader
          progress={progress}
          ready={ready}
          onComplete={() => setBootDone(true)}
        />
      ) : null}

      <Navigation />
      <RolePicker />
      <CommandPalette />
      <RecruiterView />
      <AskRijaAssistant />
      <StickyActions />

      {showUniverse ? (
        <SceneCanvas
          tier={tier}
          reducedMotion={effectiveReducedMotion || prefersReducedMotion}
          onProgress={onProgress}
          onReady={handleReady}
        />
      ) : (
        <UniverseFallback denser />
      )}

      <main className="relative z-10">
        <HeroSection />
        <div data-reveal>
          <AboutSection />
        </div>
        <div data-reveal>
          <SkillsSection />
        </div>
        <div data-reveal>
          <ExperienceSection />
        </div>
        <div data-reveal>
          <ProjectsSection />
        </div>
        <div data-reveal>
          <ImpactDashboard />
        </div>
        <div data-reveal>
          <section className="px-5 py-16 sm:px-8 lg:px-12" aria-labelledby="demos-heading">
            <div className="mx-auto max-w-6xl">
              <SectionHeading
                id="demos-heading"
                eyebrow="Product demos"
                title="Walkthroughs in action"
                description="LinkedIn demos for Financial Analyst and role-based HRMS."
              />
              <div className="grid gap-5 lg:grid-cols-2">
                <DemoPlayer
                  title="Financial Analyst demo"
                  embedSrc="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7476270008160055296?compact=1"
                  caption="Financial Analyst agent demo — LinkedIn walkthrough"
                />
                <DemoPlayer
                  title="HRMS demo"
                  embedSrc="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7475094215115337728?compact=1"
                  caption="Role-based HRMS demo — LinkedIn walkthrough"
                />
              </div>
            </div>
          </section>
        </div>
        <div data-reveal>
          <ResearchSection />
        </div>
        <div data-reveal>
          <AchievementsSection />
        </div>
        <div data-reveal>
          <ContactSection />
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Rija Sohail · Generative AI Engineer · Press Ctrl/⌘ K
      </footer>
    </ScrollRevealProvider>
  );
}

export function PortfolioExperience() {
  const prefersReducedMotion = usePrefersReducedMotion();
  return (
    <PortfolioModeProvider prefersReducedMotion={prefersReducedMotion}>
      <PortfolioShell />
    </PortfolioModeProvider>
  );
}
