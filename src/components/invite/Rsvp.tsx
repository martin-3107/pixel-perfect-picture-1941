import { MessageCircleHeart } from "lucide-react";
import feather from "@/assets/peacock-feather.png";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { WEDDING, whatsappRsvpUrl } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Rsvp() {
  const { t, lang, num } = useLang();
  return (
    <section className="bg-peacock-gradient relative overflow-hidden px-6 py-20 sm:py-28">
      <img src={feather} alt="" aria-hidden="true" className="pointer-events-none absolute -left-6 top-6 w-20 rotate-[-20deg] opacity-30" width={384} height={672} loading="lazy" />
      <img src={feather} alt="" aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-6 w-20 rotate-[160deg] opacity-30" width={384} height={672} loading="lazy" />
      <Reveal>
        <SectionHeading eyebrow={t.rsvpEyebrow} title={t.rsvpTitle} tone="light" />
      </Reveal>
      <Reveal delay={120} className="mx-auto mt-6 max-w-md text-center">
        <p className="font-display text-xl leading-relaxed text-ivory/90">{t.rsvpText}</p>
        <Button asChild variant="gold" size="xl" className="mt-8">
          <a href={whatsappRsvpUrl(lang)} target="_blank" rel="noopener noreferrer">
            <MessageCircleHeart aria-hidden="true" />
            {t.rsvpButton}
          </a>
        </Button>
        <p className="mt-4 text-sm tracking-wider text-gold-soft">{num(WEDDING.whatsappDisplay)}</p>
      </Reveal>
    </section>
  );
}
