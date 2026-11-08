import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { mapEmbedUrl, WEDDING } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Venue() {
  const { t } = useLang();
  return (
    <section className="relative bg-cream/60 px-5 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={t.venueEyebrow} title={t.venueTitle} />
      </Reveal>
      <Reveal delay={120} className="mx-auto mt-10 max-w-2xl">
        <div className="gold-frame overflow-hidden rounded-3xl bg-card shadow-soft">
          <div className="px-6 pb-6 pt-8 text-center">
            <MapPin className="mx-auto size-7 text-maroon" aria-hidden="true" />
            <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-peacock-deep">
              {t.venueName}
            </h3>
            <p className="mt-1.5 text-base text-muted-foreground">{t.venueAddress}</p>
            <Button asChild variant="royal" size="xl" className="mt-6">
              <a href={WEDDING.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" />
                {t.directions}
              </a>
            </Button>
          </div>
          <div className="relative border-t border-gold/50">
            <iframe
              title="Venue map"
              src={mapEmbedUrl()}
              className="block h-64 w-full sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex flex-col items-center gap-1 px-6 py-4 text-center">
            <a
              href={WEDDING.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-peacock underline decoration-gold underline-offset-4"
            >
              {t.openMaps}
            </a>
            <p className="text-xs text-muted-foreground">{t.mapNote}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
