import floral from "@/assets/floral-corner.png";
import feather from "@/assets/peacock-feather.png";
import ganesha from "@/assets/ganesha.png";
import { useLang } from "@/lib/i18n";
import { Ornament } from "./Ornament";
import { AmbientPetals } from "./Petals";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="bg-ivory-glow relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-24">
      {/* Florals & feathers */}
      <img src={floral} alt="" aria-hidden="true" className="pointer-events-none absolute -left-6 -top-6 w-44 opacity-90 sm:w-72" width={640} height={640} />
      <img src={floral} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 w-44 rotate-180 opacity-90 sm:w-72" width={640} height={640} />
      <img
        src={feather}
        alt=""
        aria-hidden="true"
        className="animate-float-soft pointer-events-none absolute -right-4 top-20 w-16 opacity-70 sm:right-10 sm:w-24"
        style={{ "--r": "18deg" } as React.CSSProperties}
        width={384}
        height={672}
      />
      <img
        src={feather}
        alt=""
        aria-hidden="true"
        className="animate-float-soft pointer-events-none absolute -left-4 bottom-24 w-14 -scale-x-100 opacity-60 sm:left-10 sm:w-20"
        style={{ "--r": "-14deg", animationDelay: "-3s" } as React.CSSProperties}
        width={384}
        height={672}
      />
      <AmbientPetals count={7} />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <img src={ganesha} alt="Lord Ganesha" className="mx-auto h-20 w-20 sm:h-24 sm:w-24" width={640} height={640} />
        <p className="mt-2 font-display text-sm tracking-[0.2em] text-maroon">{t.shlok}</p>
        <p className="mt-3 font-display text-lg italic text-peacock">{t.blessing}</p>

        <h1 className="mt-8 flex flex-col items-center text-peacock-deep">
          <span className="script-name whitespace-nowrap px-2 text-[4.25rem] sm:text-8xl">{t.bride}</span>
          <span className="my-1 font-display text-3xl italic text-gold-deep sm:text-4xl">{t.and}</span>
          <span className="script-name text-[4.75rem] sm:text-[6.5rem]">{t.groom}</span>
        </h1>

        <Ornament className="mt-6" />
        <p className="mx-auto mt-5 max-w-sm font-display text-xl leading-relaxed text-ink sm:text-2xl">
          {t.inviteLine}
        </p>

        <div className="mx-auto mt-8 inline-flex flex-col items-center gap-1 rounded-full border border-gold/60 px-6 py-3">
          <span className="eyebrow text-[0.65rem]">{t.celebrations}</span>
          <span className="font-display text-base font-semibold text-maroon">{t.mainDay}</span>
        </div>
      </div>
    </section>
  );
}
