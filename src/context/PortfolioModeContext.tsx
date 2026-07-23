"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ExploreMode =
  | "default"
  | "agents"
  | "rag"
  | "voice"
  | "multimodal"
  | "recruiter";

type StoredMode = {
  exploreMode: ExploreMode;
  recruiterMode: boolean;
  forceReducedMotion: boolean;
  seenPicker: boolean;
};

const STORAGE_KEY = "rija-portfolio-mode";

const defaults: StoredMode = {
  exploreMode: "default",
  recruiterMode: false,
  forceReducedMotion: false,
  seenPicker: false,
};

function loadStored(): StoredMode {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...(JSON.parse(raw) as Partial<StoredMode>) };
  } catch {
    return defaults;
  }
}

function saveStored(value: StoredMode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // ignore
  }
}

type PortfolioModeContextValue = {
  exploreMode: ExploreMode;
  setExploreMode: (mode: ExploreMode) => void;
  recruiterMode: boolean;
  setRecruiterMode: (value: boolean) => void;
  rolePickerOpen: boolean;
  setRolePickerOpen: (value: boolean) => void;
  assistantOpen: boolean;
  setAssistantOpen: (value: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: (value: boolean) => void;
  forceReducedMotion: boolean;
  setForceReducedMotion: (value: boolean) => void;
  effectiveReducedMotion: boolean;
};

const PortfolioModeContext = createContext<PortfolioModeContextValue | null>(null);

export function PortfolioModeProvider({
  children,
  prefersReducedMotion,
}: {
  children: React.ReactNode;
  prefersReducedMotion: boolean;
}) {
  const [exploreMode, setExploreModeState] = useState<ExploreMode>("default");
  const [recruiterMode, setRecruiterModeState] = useState(false);
  const [forceReducedMotion, setForceReducedMotionState] = useState(false);
  const [rolePickerOpen, setRolePickerOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = loadStored();
      setExploreModeState(stored.exploreMode);
      setRecruiterModeState(stored.recruiterMode);
      setForceReducedMotionState(stored.forceReducedMotion);
      setRolePickerOpen(!stored.seenPicker);
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveStored({
      exploreMode,
      recruiterMode,
      forceReducedMotion,
      seenPicker: true,
    });
  }, [exploreMode, recruiterMode, forceReducedMotion, hydrated]);

  const setExploreMode = useCallback((mode: ExploreMode) => {
    setExploreModeState(mode);
    setRecruiterModeState(mode === "recruiter");
    setRolePickerOpen(false);
  }, []);

  const setRecruiterMode = useCallback((value: boolean) => {
    setRecruiterModeState(value);
    setExploreModeState((prev) => {
      if (value) return "recruiter";
      return prev === "recruiter" ? "default" : prev;
    });
  }, []);

  const setForceReducedMotion = useCallback((value: boolean) => {
    setForceReducedMotionState(value);
  }, []);

  const value = useMemo(
    () => ({
      exploreMode,
      setExploreMode,
      recruiterMode,
      setRecruiterMode,
      rolePickerOpen,
      setRolePickerOpen,
      assistantOpen,
      setAssistantOpen,
      commandOpen,
      setCommandOpen,
      forceReducedMotion,
      setForceReducedMotion,
      effectiveReducedMotion: prefersReducedMotion || forceReducedMotion,
    }),
    [
      exploreMode,
      setExploreMode,
      recruiterMode,
      setRecruiterMode,
      rolePickerOpen,
      assistantOpen,
      commandOpen,
      forceReducedMotion,
      setForceReducedMotion,
      prefersReducedMotion,
    ],
  );

  return (
    <PortfolioModeContext.Provider value={value}>{children}</PortfolioModeContext.Provider>
  );
}

export function usePortfolioMode() {
  const ctx = useContext(PortfolioModeContext);
  if (!ctx) throw new Error("usePortfolioMode must be used within PortfolioModeProvider");
  return ctx;
}
