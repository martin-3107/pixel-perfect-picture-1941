import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { getTimeLeft, type TimeLeft } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Countdown() {
  const { t, num } = useLang();
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setLeft(getTimeLeft(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells: { label: string; value: number | null }[] = [
    { label: t.days, value: left?.days ?? null },
    { label: t.hours, value: left?.hours ?? null },
    { label: t.minutes, value: left?.minutes ?? null },
    { label: t.seconds, value: left?.seconds ?? null },
  ];

  return (
    <section className="bg-motif relative px-5 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={t.countdownEyebrow} title={t.countdownTitle} />
      </Reveal>
      <Reveal delay={150}>
        {left?.done ? (
          <p className="mt-10 text-center font-display text-2xl text-maroon">{t.countdownDone}</p>
        ) : (
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-3 sm:gap-6">
            {cells.map((c) => {
              const v = c.value === null ? "--" : String(c.value).padStart(2, "0");
              return (
                <div
                  key={c.label}
                  className="gold-frame flex flex-col items-center rounded-2xl [outline-offset:3px] bg-card/90 px-1 py-4 shadow-soft sm:py-6"
                >
                  <span className="relative h-10 overflow-hidden sm:h-14">
                    <span
                      key={v}
                      className="animate-tick block font-display text-[2.1rem] font-semibold leading-10 text-peacock-deep tabular-nums sm:text-5xl sm:leading-[3.5rem]"
                    >
                      {num(v)}
                    </span>
                  </span>
                  <span className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-gold-deep sm:text-xs">
                    {c.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Reveal>
    </section>
  );
}
