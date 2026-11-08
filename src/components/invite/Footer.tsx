import floral from "@/assets/floral-corner.png";
import { useLang } from "@/lib/i18n";
import { Ornament } from "./Ornament";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-ivory-glow relative overflow-hidden px-6 pb-32 pt-20 text-center">
      <img src={floral} alt="" aria-hidden="true" className="pointer-events-none absolute -left-8 -top-8 w-36 opacity-70" width={640} height={640} loading="lazy" />
      <img src={floral} alt="" aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 w-36 -scale-x-100 opacity-70" width={640} height={640} loading="lazy" />
      <Ornament />
      <p className="mt-6 font-display text-xl italic text-muted-foreground">{t.footerLove}</p>
      <p className="mt-2 script-name text-5xl text-peacock-deep sm:text-6xl">{t.family}</p>
      <p className="mt-6 eyebrow">{t.bride} · {t.groom}</p>
    </footer>
  );
}
