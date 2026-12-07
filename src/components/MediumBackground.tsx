import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Medium } from "@/context/MediumContext";

interface MediumBackgroundProps {
  medium: Medium;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

interface FloatElement {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
  drift: number;
}

function generateFloats(count: number, seed: number): FloatElement[] {
  const rng = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: rng() * 100,
    top: rng() * 100,
    size: 20 + rng() * 60,
    delay: rng() * 8,
    duration: 8 + rng() * 12,
    opacity: 0.15 + rng() * 0.3,
    drift: (rng() - 0.5) * 40,
  }));
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared SVG brush-stroke texture — soft tapered stroke with bristle marks
// ─────────────────────────────────────────────────────────────────────────────

interface StrokeSpec {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  opacity: number;
  color: string;
  bristles: number;
}

function generateStrokeSpecs(count: number, seed: number, colors: string[], bristles: number): StrokeSpec[] {
  const rng = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 4 + rng() * 88,
    y: 4 + rng() * 88,
    width: 120 + rng() * 220,
    height: 16 + rng() * 30,
    rotate: (rng() - 0.5) * 70,
    opacity: 0.1 + rng() * 0.16,
    color: colors[i % colors.length],
    bristles,
  }));
}

/**
 * A single paint stroke rendered as SVG: a soft tapered body with visible
 * bristle streaks running along its length. The `wetness` prop controls
 * edge irregularity (feTurbulence displacement) — high for wet-on-wet
 * watercolor, low for creamy gouache.
 */
function PaintStroke({ spec, wetness, uid }: { spec: StrokeSpec; wetness: number; uid: string }) {
  const { width: w, height: h, color, bristles } = spec;
  const rng = seededRandom(spec.id * 977 + 13);
  const mid = h / 2;

  // Tapered body: thick in the middle, pointed at both ends
  const bodyPath = `M 0 ${mid}
    C ${w * 0.2} ${mid - h * 0.55}, ${w * 0.7} ${mid - h * 0.6}, ${w} ${mid}
    C ${w * 0.7} ${mid + h * 0.6}, ${w * 0.2} ${mid + h * 0.55}, 0 ${mid} Z`;

  // Bristle streaks: thin lines along the stroke with varied offset/opacity
  const bristleLines = Array.from({ length: bristles }, (_, i) => {
    const offset = (i / Math.max(1, bristles - 1)) * h * 0.8 + h * 0.1;
    const wob = (rng() - 0.5) * h * 0.25;
    const isLight = i % 2 === 0;
    return (
      <line
        key={i}
        x1={w * 0.04}
        y1={offset}
        x2={w * (0.86 + rng() * 0.12)}
        y2={offset + wob}
        stroke={isLight ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.28)"}
        strokeWidth={0.8 + rng() * 1.2}
        strokeLinecap="round"
        opacity={0.35 + rng() * 0.4}
      />
    );
  });

  return (
    <motion.svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      className="absolute overflow-visible"
      style={{
        left: `${spec.x}%`,
        top: `${spec.y}%`,
        opacity: spec.opacity,
        transform: `rotate(${spec.rotate}deg)`,
        filter: wetness > 0 ? `url(#${uid}-wet)` : undefined,
      }}
      animate={{ x: [0, 14, 0] }}
      transition={{ duration: 14 + (spec.id % 5) * 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <filter id={`${uid}-wet`} x="-20%" y="-150%" width="140%" height="400%">
          <feTurbulence type="fractalNoise" baseFrequency={`0.012 ${0.05 + wetness * 0.06}`} numOctaves={3} seed={spec.id * 7} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={wetness} />
        </filter>
        <linearGradient id={`${uid}-body-${spec.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="18%" stopColor={color} stopOpacity={0.85} />
          <stop offset="75%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity={0.3} />
        </linearGradient>
      </defs>
      <path d={bodyPath} fill={`url(#${uid}-body-${spec.id})`} />
      {bristleLines}
    </motion.svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Watercolor — wet-on-wet blooms, pooling pigment, excess water droplets
// ─────────────────────────────────────────────────────────────────────────────

interface WaterPool {
  id: number;
  x: number;
  y: number;
  r: number;
  points: string;
  color: string;
  delay: number;
  duration: number;
  opacity: number;
}

function generatePools(count: number, seed: number, colors: string[]): WaterPool[] {
  const rng = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    const r = 60 + rng() * 130;
    const cx = r;
    const cy = r;
    // Irregular blob: 8 anchor points jittered around a circle
    const pts = Array.from({ length: 8 }, (_, a) => {
      const angle = (a / 8) * Math.PI * 2;
      const jr = r * (0.72 + rng() * 0.5);
      return `${(cx + jr * Math.cos(angle)).toFixed(1)},${(cy + jr * Math.sin(angle)).toFixed(1)}`;
    });
    return {
      id: i,
      x: rng() * 90,
      y: rng() * 90,
      r,
      points: `M ${pts.join(" L ")} Z`,
      color: colors[i % colors.length],
      delay: rng() * 6,
      duration: 12 + rng() * 10,
      opacity: 0.14 + rng() * 0.16,
    };
  });
}

function WatercolorBackground() {
  const pools = useMemo(
    () => generatePools(7, 42, ["#7cb8c9", "#9b8cc9", "#d98ca3", "#7cab8f", "#c9a86a"]),
    []
  );
  const blooms = useMemo(() => generateFloats(6, 43), []);
  const droplets = useMemo(() => generateFloats(10, 44), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-indigo-50/40" />

      {/* Wet-on-wet pigment pools: irregular wet edges, darker rim where water carried the pigment */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <filter id="wc-pool-wet" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.026" numOctaves={4} seed={11} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={90} />
          </filter>
        </defs>
        {pools.map((p) => (
          <motion.g
            key={p.id}
            style={{ transformOrigin: "center" }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform={`translate(${(p.x / 100) * 1440 - p.r}, ${(p.y / 100) * 900 - p.r})`} filter="url(#wc-pool-wet)">
              {/* pooling body */}
              <path d={p.points} fill={p.color} opacity={p.opacity} />
              {/* darker wet edge — pigment collects where the water dries */}
              <path d={p.points} fill="none" stroke={p.color} strokeWidth={6} opacity={p.opacity * 1.4} />
            </g>
          </motion.g>
        ))}
      </svg>

      {/* Soft drifting blooms (existing softness, kept as underlayer) */}
      {blooms.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size * 3}px`,
            height: `${b.size * 3}px`,
            background: "radial-gradient(circle, #a8d5e2 0%, transparent 70%)",
            opacity: b.opacity * 0.7,
            filter: "blur(24px)",
          }}
          animate={{ x: [0, b.drift, 0], y: [0, -b.drift * 0.6, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Excess water droplets: tiny glossy beads that slide slowly */}
      {droplets.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${3 + d.size * 0.08}px`,
            height: `${4 + d.size * 0.1}px`,
            background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.9), rgba(168,213,226,0.45) 55%, rgba(140,190,210,0.25))",
            boxShadow: "0 1px 3px rgba(100,150,170,0.25)",
            opacity: 0.5,
          }}
          animate={{ y: [0, -18 - d.size * 0.3, 0], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Soft brushstroke sweeps across the wash */}
      {generateStrokeSpecs(4, 45, ["#a8d5e2", "#c5b8e8"], 6).map((s) => (
        <PaintStroke key={s.id} spec={s} wetness={26} uid={`wc-${s.id}`} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Oil Paint — impasto strokes with visible bristle ridges
// ─────────────────────────────────────────────────────────────────────────────

function OilPaintBackground() {
  const strokes = useMemo(
    () => generateStrokeSpecs(9, 137, ["#c98a52", "#b56a4a", "#8b6f47", "#a89060", "#d8b890"], 9),
    []
  );
  const underlayer = useMemo(() => generateFloats(6, 138), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50/30 to-stone-100" />

      {/* Soft underlayer washes */}
      {underlayer.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size * 3}px`,
            height: `${b.size * 3}px`,
            background: "radial-gradient(circle, #d4a574 0%, transparent 70%)",
            opacity: b.opacity * 0.6,
            filter: "blur(30px)",
          }}
          animate={{ x: [0, b.drift, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Impasto strokes: thick paint body, bristle marks, ridge highlight + shadow */}
      {strokes.map((s) => (
        <div key={s.id} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%`, opacity: s.opacity * 1.6, transform: `rotate(${s.rotate}deg)` }}>
          <PaintStroke spec={{ ...s, x: 0, y: 0 }} wetness={7} uid={`oil-${s.id}`} />
        </div>
      ))}

      {/* Impasto ridge highlights — short raised dabs catching the light */}
      <svg className="absolute inset-0 w-full h-full">
        {(() => {
          const rng = seededRandom(139);
          return Array.from({ length: 22 }, (_, i) => {
            const x = rng() * 100;
            const y = rng() * 100;
            const len = 14 + rng() * 30;
            const ang = (rng() - 0.5) * 60;
            return (
              <motion.line
                key={i}
                x1={`${x}%`}
                y1={`${y}%`}
                x2={`${x + len * 0.6}%`}
                y2={`${y}%`}
                stroke="rgba(255,255,255,0.35)"
                strokeWidth={2 + rng() * 2.5}
                strokeLinecap="round"
                transform={`rotate(${ang} ${x} ${y})`}
                animate={{ opacity: [0.25, 0.45, 0.25] }}
                transition={{ duration: 8 + rng() * 8, repeat: Infinity, ease: "easeInOut", delay: rng() * 5 }}
              />
            );
          });
        })()}
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Charcoal — dust particles and smudge gradients on warm gray
// ─────────────────────────────────────────────────────────────────────────────

function CharcoalBackground() {
  const particles = useMemo(() => generateFloats(30, 88), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-stone-100 via-gray-100 to-stone-200/60" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(60,50,45,0.04) 0%, transparent 60%)", filter: "blur(30px)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 60%, rgba(80,70,65,0.03) 0%, transparent 50%)", filter: "blur(25px)" }} />
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size * 0.15}px`,
            height: `${p.size * 0.15}px`,
            background: p.id % 3 === 0 ? "rgba(100,90,80,0.4)" : "rgba(60,55,50,0.25)",
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -p.size * 0.8, 0],
            x: [0, p.drift * 0.3, 0],
            opacity: [p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Gouache — creamy pastel blocks with pastel-style blended edges
// ─────────────────────────────────────────────────────────────────────────────

function GouacheBackground() {
  const strokes = useMemo(
    () => generateStrokeSpecs(8, 201, ["#e8a87c", "#8fc9ae", "#c3a3d8", "#e5d48a", "#a3c4e0"], 5),
    []
  );
  const blocks = useMemo(() => generateFloats(8, 202), []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 via-cream to-emerald-50/40" />

      {/* Creamy pastel blocks with blended (faded) edges */}
      {blocks.map((b, i) => {
        const colors = ["#f2c4a0", "#a8d4c0", "#d4b8e8", "#f0e0a0", "#b8d0e8"];
        const color = colors[i % colors.length];
        return (
          <motion.div
            key={b.id}
            className="absolute"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.size * 2.4}px`,
              height: `${b.size * 1.3}px`,
              borderRadius: "50%",
              background: `radial-gradient(ellipse at center, ${color} 30%, transparent 72%)`,
              opacity: b.opacity,
              filter: "blur(10px)",
            }}
            animate={{ scale: [1, 1.08, 1], opacity: [b.opacity, b.opacity * 1.3, b.opacity] }}
            transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}

      {/* Pastel-style blended strokes: soft chalky body, feathered edges */}
      {strokes.map((s) => (
        <div key={s.id} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%`, opacity: s.opacity * 1.4, transform: `rotate(${s.rotate}deg)` }}>
          <PaintStroke spec={{ ...s, x: 0, y: 0 }} wetness={0} uid={`gc-${s.id}`} />
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Digital Illustration — pixel-grid nodes and glowing connection lines
// ─────────────────────────────────────────────────────────────────────────────

function DigitalBackground() {
  const nodes = useMemo(() => generateFloats(14, 303), []);
  const nodeColors = ["#60a5fa", "#a78bfa", "#34d399", "#f472b6"];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-violet-50/30" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      {nodes.map((n) => {
        const color = nodeColors[n.id % nodeColors.length];
        return (
          <motion.div
            key={n.id}
            className="absolute rounded-full"
            style={{
              left: `${n.left}%`,
              top: `${n.top}%`,
              width: `${n.size * 0.4}px`,
              height: `${n.size * 0.4}px`,
              background: color,
              opacity: n.opacity,
              boxShadow: `0 0 ${n.size * 0.6}px ${color}`,
            }}
            animate={{
              y: [0, -n.size * 0.5, 0],
              opacity: [n.opacity, n.opacity * 2, n.opacity],
            }}
            transition={{
              duration: n.duration,
              delay: n.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
      {nodes.slice(0, 7).map((n, i) => {
        const next = nodes[(i + 1) % 7];
        return (
          <svg key={`line-${i}`} className="absolute inset-0 w-full h-full opacity-[0.06]">
            <motion.line
              x1={`${n.left}%`}
              y1={`${n.top}%`}
              x2={`${next.left}%`}
              y2={`${next.top}%`}
              stroke="#6366f1"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, delay: i * 0.3, repeat: Infinity, repeatType: "reverse" }}
            />
          </svg>
        );
      })}
    </div>
  );
}

const MEDIUM_COMPONENTS: Record<Exclude<Medium, "none">, React.FC> = {
  watercolor: WatercolorBackground,
  "oil-paint": OilPaintBackground,
  charcoal: CharcoalBackground,
  gouache: GouacheBackground,
  "digital-illustration": DigitalBackground,
};

export default function MediumBackground({ medium }: MediumBackgroundProps) {
  const ActiveBg = medium !== "none" ? MEDIUM_COMPONENTS[medium] : null;

  return (
    <AnimatePresence mode="wait">
      {ActiveBg && (
        <motion.div
          key={medium}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed inset-0 -z-10"
        >
          <ActiveBg />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
