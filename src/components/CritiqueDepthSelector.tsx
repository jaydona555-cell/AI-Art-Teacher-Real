import { Zap, Gauge, Microscope, Gem } from "lucide-react";
import { motion } from "framer-motion";
import {
  useCritiqueDepth,
  CRITIQUE_DEPTH_LABELS,
  CRITIQUE_DEPTH_DESCRIPTIONS,
  type CritiqueDepth,
} from "@/context/CritiqueDepthContext";

const DEPTHS: { value: CritiqueDepth; icon: typeof Zap }[] = [
  { value: "fast", icon: Zap },
  { value: "normal", icon: Gauge },
  { value: "detailed", icon: Microscope },
  { value: "ultra", icon: Gem },
];

export default function CritiqueDepthSelector({ variant = "light" }: { variant?: "light" | "dark" }) {
  const { depth, setDepth } = useCritiqueDepth();
  const active = DEPTHS.find((d) => d.value === depth);
  const ActiveIcon = active?.icon ?? Gauge;

  return (
    <div className="relative group">
      {/* Current selection pill */}
      <div
        className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3.5 py-2 transition-all cursor-default ${
          variant === "dark"
            ? "bg-white/20 text-cream"
            : "bg-white/60 text-deep-earth border border-sand/40"
        }`}
      >
        <ActiveIcon size={14} className="text-accent-amber-deep" />
        <span className="hidden sm:inline">{active?.label} critique</span>
        <span className="sm:hidden">{active?.label}</span>
      </div>

      {/* Hover dropdown */}
      <div className="absolute right-0 top-full mt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 pointer-events-none group-hover:pointer-events-auto">
        <div className="bg-white rounded-2xl border border-sand/40 shadow-card-warm p-2 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-brown px-2 pt-1 pb-1">
            Critique Depth
          </p>
          {DEPTHS.map(({ value, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setDepth(value)}
              className={`w-full text-left rounded-xl px-3 py-2 transition-all flex items-start gap-2.5 ${
                depth === value
                  ? "bg-gradient-to-r from-pastel-amber/60 to-pastel-coral/40"
                  : "hover:bg-sand/30"
              }`}
            >
              <Icon size={15} className={`mt-0.5 flex-shrink-0 ${depth === value ? "text-accent-amber-deep" : "text-muted-brown"}`} />
              <span>
                <span className={`block text-xs font-bold ${depth === value ? "text-deep-earth" : "text-deep-earth/80"}`}>
                  {CRITIQUE_DEPTH_LABELS[value]}
                </span>
                <span className="block text-[11px] text-muted-brown leading-snug mt-0.5">
                  {CRITIQUE_DEPTH_DESCRIPTIONS[value]}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
