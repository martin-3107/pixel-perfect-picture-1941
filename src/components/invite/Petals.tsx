import { useMemo } from "react";
import { cn } from "@/lib/utils";

const PETAL_FILLS = ["fill-ivory", "fill-peacock-pale", "fill-gold-soft", "fill-card"];

export function PetalShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 28" className={className} aria-hidden="true">
      <path
        d="M10 1C15 6 18 12 18 17a8 8 0 0 1-16 0C2 12 5 6 10 1z"
        className="stroke-gold/60"
        strokeWidth="0.8"
      />
    </svg>
  );
}

/** Gentle ambient petals — few elements to stay light on phones */
export function AmbientPetals({ count = 10, className }: { count?: number; className?: string }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        size: 10 + ((i * 7) % 10),
        dur: 9 + ((i * 13) % 8),
        delay: -((i * 1.7) % 9),
        drift: ((i % 2 ? 1 : -1) * (30 + ((i * 11) % 50))).toFixed(0),
        fill: PETAL_FILLS[i % PETAL_FILLS.length],
      })),
    [count],
  );
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="animate-petal-loop absolute top-0 opacity-80"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        >
          <PetalShape className={cn("h-auto w-full", p.fill)} />
        </span>
      ))}
    </div>
  );
}
