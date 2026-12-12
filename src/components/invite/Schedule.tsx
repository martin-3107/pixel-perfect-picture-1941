import { CalendarHeart, Clock } from "lucide-react";
import { DICTS, useLang } from "@/lib/i18n";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";
import { OmIcon, RITUAL_ICONS } from "./RitualIcons";

export function Schedule() {
  const { t, lang, num } = useLang();
  const other = DICTS[lang === "en" ? "gu" : "en"];

  return (
    <section className="bg-motif relative px-5 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={t.scheduleEyebrow} title={t.scheduleTitle} />
        <p className="mx-auto mt-5 flex max-w-md items-start justify-center gap-2 text-center text-sm leading-relaxed text-muted-foreground">
          <CalendarHeart className="mt-0.5 size-4 shrink-0 text-maroon" aria-hidden="true" />
          <span>{t.scheduleNote}</span>
        </p>
      </Reveal>

      <ol className="relative mx-auto mt-12 max-w-2xl">
        <span
          className="absolute bottom-6 left-7 top-6 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0 sm:left-1/2"
          aria-hidden="true"
        />
        {t.rituals.map((r, i) => {
          const Icon = RITUAL_ICONS[i % RITUAL_ICONS.length] ?? OmIcon;
          const right = i % 2 === 1;
          return (
            <li key={i} className="relative mb-6 last:mb-0">
              <Reveal delay={60 * i}>
                <div className="flex items-center gap-4 sm:justify-between sm:gap-0">
                  <div className="relative z-10 shrink-0 sm:order-2">
                    <div className="bg-peacock-gradient flex size-14 items-center justify-center rounded-full text-gold-soft shadow-soft ring-2 ring-gold ring-offset-2 ring-offset-background">
                      <Icon className="size-7" />
                    </div>
                  </div>
                  <div
                    className={`gold-frame flex-1 rounded-2xl bg-card/95 p-4 shadow-soft sm:w-[calc(50%-3rem)] sm:flex-none ${
                      right ? "sm:order-3 sm:text-left" : "sm:order-1 sm:text-right"
                    }`}
                  >
                    <p className="text-[0.65rem] tracking-[0.25em] text-gold-deep">
                      {num(String(i + 1).padStart(2, "0"))}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug text-peacock-deep sm:text-2xl">
                      {r.name}
                    </h3>
                    <p className="font-display text-base italic text-maroon/90">{other.rituals[i]?.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.meaning}</p>
                    <p
                      className={`mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink ${
                        right ? "" : "sm:flex-row-reverse"
                      }`}
                    >
                      <Clock className="size-3.5 text-gold-deep" aria-hidden="true" />
                      {r.time}
                    </p>
                  </div>
                  <div
                    className={`hidden sm:block sm:w-[calc(50%-3rem)] ${right ? "sm:order-1" : "sm:order-3"}`}
                    aria-hidden="true"
                  />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
