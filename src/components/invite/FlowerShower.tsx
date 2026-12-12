import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { PetalShape } from "./Petals";

const EMOJIS = ["🌸", "🌺", "🌼", "💮", "🌸", "🏵️"];
const PETAL_FILLS = ["fill-ivory", "fill-peacock-pale", "fill-gold-soft", "fill-card"];

interface Flower {
  id: number;
  left: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  spin: number;
  emoji: string | undefined;
  fill: string | undefined;
}

let nextId = 1;

function makeBurst(count: number): Flower[] {
  return Array.from({ length: count }, () => {
    const isEmoji = Math.random() < 0.6;
    return {
      id: nextId++,
      left: Math.random() * 100,
      size: isEmoji ? 18 + Math.random() * 16 : 12 + Math.random() * 12,
      dur: 3.6 + Math.random() * 2.8,
      delay: Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 160,
      spin: (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360),
      emoji: isEmoji ? EMOJIS[Math.floor(Math.random() * EMOJIS.length)] : undefined,
      fill: isEmoji ? undefined : PETAL_FILLS[Math.floor(Math.random() * PETAL_FILLS.length)],
    };
  });
}

export function FlowerShower({ autoTrigger = false }: { autoTrigger?: boolean }) {
  const { t } = useLang();
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [pop, setPop] = useState(0);
  const timers = useRef<number[]>([]);
  const autoTimer = useRef<number | null>(null);
  const hasAutoShowered = useRef(false);

  useEffect(() => () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
  }, []);

  const shower = useCallback(() => {
    const small = window.matchMedia("(max-width: 640px)").matches;
    const burst = makeBurst(small ? 34 : 56);
    setFlowers((f) => [...f, ...burst].slice(-160));
    setPop((p) => p + 1);
    const ids = new Set(burst.map((b) => b.id));
    timers.current.push(
      window.setTimeout(() => setFlowers((f) => f.filter((x) => !ids.has(x.id))), 7800),
    );
  }, []);

  // A single celebratory shower follows the invitation reveal; manual flower taps remain available.
  useEffect(() => {
    if (!autoTrigger || hasAutoShowered.current) return;
    hasAutoShowered.current = true;
    autoTimer.current = window.setTimeout(shower, 1900);
    return () => {
      if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
    };
  }, [autoTrigger, shower]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
        {flowers.map((f) => (
          <span
            key={f.id}
            className="animate-petal absolute top-0 select-none leading-none"
            style={
              {
                left: `${f.left}%`,
                fontSize: f.size,
                width: f.emoji ? undefined : f.size,
                "--dur": `${f.dur}s`,
                "--delay": `${f.delay}s`,
                "--drift": `${f.drift}px`,
                "--spin": `${f.spin}deg`,
                opacity: 0,
              } as React.CSSProperties
            }
          >
            {f.emoji ?? <PetalShape className={cn("h-auto w-full", f.fill)} />}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={shower}
        aria-label={t.flowersLabel}
        title={t.flowersLabel}
        className="fixed bottom-5 left-4 z-40 flex size-11 items-center justify-center rounded-full border border-gold/70 bg-card/85 text-xl shadow-gold backdrop-blur transition-transform hover:scale-110 active:scale-95"
      >
        <span key={pop} className={cn("inline-block", pop > 0 && "animate-in zoom-in-50 spin-in-12 duration-500")}>
          🌸
        </span>
      </button>
    </>
  );
}
