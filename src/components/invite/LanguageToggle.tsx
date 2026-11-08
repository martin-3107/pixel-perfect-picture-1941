import { Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function LanguageToggle() {
  const { t, toggle, lang } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.langSwitchLabel}
      className="fixed right-4 top-4 z-[60] flex h-9 items-center gap-1.5 rounded-full border border-gold/70 bg-card/85 px-3.5 text-sm font-semibold text-peacock-deep shadow-gold backdrop-blur transition-transform active:scale-95"
      style={{ fontFamily: lang === "en" ? '"Hind Vadodara", sans-serif' : '"Mulish", sans-serif' }}
    >
      <Languages className="size-4 text-gold-deep" aria-hidden="true" />
      {t.langSwitch}
    </button>
  );
}
