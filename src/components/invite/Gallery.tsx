import floral from "@/assets/floral-corner.png";
import { useLang } from "@/lib/i18n";
import { COUPLE_PHOTOS } from "./couple-photo";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Gallery() {
  const { t } = useLang();
  const hasPhotos = COUPLE_PHOTOS.length > 0;
  return (
    <section className="relative overflow-hidden bg-cream/60 px-5 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} />
      </Reveal>

      {hasPhotos ? (
        <div className="relative mx-auto mt-12 grid max-w-4xl gap-10 sm:grid-cols-2 sm:gap-8">
          {COUPLE_PHOTOS.map((photo, i) => (
            <Reveal key={photo.url} delay={150 + i * 150} className={i % 2 === 1 ? "sm:mt-16" : ""}>
              <figure className="relative mx-auto max-w-sm sm:max-w-none">
                <img
                  src={floral}
                  alt=""
                  aria-hidden="true"
                  width={640}
                  height={640}
                  loading="lazy"
                  className={
                    i % 2 === 0
                      ? "pointer-events-none absolute -left-3 -top-6 z-10 sm:-left-8 sm:-top-8 w-28 sm:w-32"
                      : "pointer-events-none absolute -bottom-6 -right-3 z-10 sm:-bottom-8 sm:-right-8 w-28 rotate-180 sm:w-32"
                  }
                />
                <div className="gold-frame rounded-[2rem] bg-card p-2.5 shadow-soft sm:p-3">
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <img
                      src={photo.url}
                      alt="Dr Pinal & Smit"
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal delay={150} className="mx-auto mt-10 max-w-xl">
          <div className="gold-frame rounded-3xl bg-card p-2.5 shadow-soft sm:p-3.5">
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
          </div>
        </Reveal>
      )}
    </section>
  );
}
