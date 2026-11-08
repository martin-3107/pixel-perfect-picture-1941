import { CalendarPlus, Copy, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { googleCalendarUrl, icsContent, WEDDING } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function ShareSave() {
  const { t } = useLang();

  const url = () => window.location.origin + window.location.pathname;

  const onCopy = async () => {
    if (await copyText(url())) toast.success(t.copied);
    else toast.error(t.copyFail);
  };

  const onShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: WEDDING.siteTitle, text: t.shareText, url: url() });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    await onCopy();
  };

  const onIcs = () => {
    const blob = new Blob([icsContent()], { type: "text/calendar;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = "Pinal-Smit-Wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 4000);
  };

  return (
    <section className="bg-motif px-5 py-20 sm:py-24">
      <Reveal>
        <SectionHeading eyebrow={t.shareEyebrow} title={t.shareTitle} />
      </Reveal>
      <Reveal delay={120} className="mx-auto mt-10 flex max-w-md flex-col items-stretch gap-3">
        <Button variant="royal" size="xl" onClick={onShare}>
          <Share2 aria-hidden="true" />
          {t.share}
        </Button>
        <Button variant="ivory" size="xl" onClick={onCopy}>
          <Copy aria-hidden="true" />
          {t.copy}
        </Button>
        <div className="gold-frame mt-4 rounded-2xl bg-card/90 p-4 text-center">
          <p className="flex items-center justify-center gap-2 font-display text-lg font-semibold text-peacock-deep">
            <CalendarPlus className="size-5 text-gold-deep" aria-hidden="true" />
            {t.calendar}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Button asChild variant="ivory" size="lg">
              <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">
                {t.googleCal}
              </a>
            </Button>
            <Button variant="ivory" size="lg" onClick={onIcs}>
              {t.appleCal}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
