import { createContext, useContext, useState, type ReactNode } from "react";

export type CritiqueDepth = "fast" | "normal" | "detailed" | "ultra";

export const CRITIQUE_DEPTH_LABELS: Record<CritiqueDepth, string> = {
  fast: "Fast",
  normal: "Normal",
  detailed: "Detailed",
  ultra: "Ultra",
};

export const CRITIQUE_DEPTH_DESCRIPTIONS: Record<CritiqueDepth, string> = {
  fast: "A quick snapshot of what works and one thing to improve",
  normal: "A balanced critique covering composition, technique, and next steps",
  detailed: "In-depth analysis with technique breakdowns and study suggestions",
  ultra: "Every microscopic detail examined — edges, values, color temperature, anatomy, and more",
};

const STORAGE_KEY = "atelier_critique_depth_v1";

interface CritiqueDepthContextValue {
  depth: CritiqueDepth;
  setDepth: (d: CritiqueDepth) => void;
}

const CritiqueDepthContext = createContext<CritiqueDepthContextValue | null>(null);

export function CritiqueDepthProvider({ children }: { children: ReactNode }) {
  const [depth, setDepthState] = useState<CritiqueDepth>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved in CRITIQUE_DEPTH_LABELS) return saved as CritiqueDepth;
    } catch {
      // ignore
    }
    return "normal";
  });

  const setDepth = (d: CritiqueDepth) => {
    setDepthState(d);
    try {
      localStorage.setItem(STORAGE_KEY, d);
    } catch {
      // ignore
    }
  };

  return (
    <CritiqueDepthContext.Provider value={{ depth, setDepth }}>
      {children}
    </CritiqueDepthContext.Provider>
  );
}

export function useCritiqueDepth() {
  const ctx = useContext(CritiqueDepthContext);
  if (!ctx) throw new Error("useCritiqueDepth must be used within CritiqueDepthProvider");
  return ctx;
}
