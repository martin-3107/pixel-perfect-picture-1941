import { useEffect, useState } from "react";
import doorLeft from "@/assets/door-left.jpg";
import doorRight from "@/assets/door-right.jpg";
import ganesha from "@/assets/ganesha.png";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Ornament } from "./Ornament";
import { AmbientPetals } from "./Petals";

type Phase = "closed" | "opening" | "gone";

export function OpeningGate({ onOpen }: { onOpen: () => void }) {
  const { t } = useLang();
  const [phase, setPhase] = useState<Phase>("closed");

  useEffect(() => {
    if (phase === "gone") {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "gone") return null;

  const open = () => {
    if (phase !== "closed") return;
    onOpen(); // user gesture — best chance for music to start with sound
    setPhase("opening");
    window.setTimeout(() => setPhase("gone"), 2300);
  };

  const opening = phase === "opening";

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 overflow-hidden transition-opacity duration-700",
        opening && "pointer-events-none",
      )}
      role="dialog"
      aria-label={t.gateOpen}
    >
      {/* Palace doors */}
      <div className="absolute inset-0 flex" aria-hidden="true">
        <div className={cn("relative h-full w-1/2 shadow-soft", opening && "animate-door-left")}>
          <img src={doorLeft} alt="" className="h-full w-full object-cover object-right" width={384} height={1536} />
        </div>
        <div className={cn("relative h-full w-1/2 shadow-soft", opening && "animate-door-right")}>
          <img src={doorRight} alt="" className="h-full w-full object-cover object-left" width={384} height={1536} />
        </div>
      </div>

      {/* Soft veil for legibility */}
      <div
        className={cn(
          "bg-gate-veil absolute inset-0 transition-opacity duration-500",
          opening && "opacity-0",
        )}
        aria-hidden="true"
      />

      <AmbientPetals count={8} className={cn("transition-opacity duration-500", opening && "opacity-0")} />

      {/* Invitation medallion */}
      <div
        className={cn(
          "relative flex h-full flex-col items-center justify-center px-6 text-center transition-all duration-500",
          opening && "scale-95 opacity-0",
        )}
      >
        <div className="relative">
          <span className="animate-glow absolute inset-0 -z-10 rounded-full bg-gold/30 blur-2xl" aria-hidden="true" />
          <img src={ganesha} alt="Lord Ganesha" className="h-32 w-32 drop-shadow-lg sm:h-40 sm:w-40" width={640} height={640} />
        </div>
        <p className="mt-4 font-display text-lg italic text-gold-soft sm:text-xl">{t.gateBlessing}</p>
        <Ornament className="mt-3 text-gold-soft" />
        <h1 className="mt-4 flex flex-col items-center">
          <span className="script-name text-gold-gradient animate-shimmer -my-3 whitespace-nowrap px-6 py-4 text-6xl sm:text-7xl">
            {t.bride}
          </span>
          <span className="font-display text-3xl italic text-gold-soft">{t.and}</span>
          <span className="script-name text-gold-gradient animate-shimmer -my-3 px-6 py-4 text-[4.25rem] sm:text-[5rem]">
            {t.groom}
          </span>
        </h1>
        <p className="mt-4 eyebrow text-ivory/90">{t.gateInvite}</p>
        <Button variant="gold" size="xl" className="mt-8" onClick={open}>
          {t.gateOpen}
        </Button>
      </div>
    </div>
  );
}
