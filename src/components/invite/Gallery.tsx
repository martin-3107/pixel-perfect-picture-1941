import floral from "@/assets/floral-corner.png";
import { useLang } from "@/lib/i18n";
import { COUPLE_PHOTO } from "./couple-photo";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Gallery() {
  const { t } = useLang();
  return (
    <section className="relative bg-cream/60 px-5 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} />
      </Reveal>
      <Reveal delay={150} className="mx-auto mt-10 max-w-xl">
        <div className="gold-frame rounded-3xl bg-card p-2.5 shadow-soft sm:p-3.5">
          {COUPLE_PHOTO ? (
            <img
              src={COUPLE_PHOTO.url}
              alt="Dr Pinal & Smit"
              width={COUPLE_PHOTO.width}
              height={COUPLE_PHOTO.height}
              loading="lazy"
              className="h-auto w-full rounded-2xl"
            />
          ) : (
            <div className="bg-ivory-glow relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl">
              <img src={floral} alt="" aria-hidden="true" className="absolute -left-4 -top-4 w-40 opacity-90" width={640} height={640} loading="lazy" />
              <img src={floral} alt="" aria-hidden="true" className="absolute -bottom-4 -right-4 w-40 rotate-180 opacity-90" width={640} height={640} loading="lazy" />
              <div className="relative text-center">
                <p className="script-name text-7xl text-peacock-deep">
                  P <span className="font-display text-4xl italic text-gold-deep">&</span> S
                </p>
                <p className="mt-4 font-display text-lg italic text-muted-foreground">{t.photoSoon}</p>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
