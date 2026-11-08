import { Music, VolumeX } from "lucide-react";
import type { MusicState } from "@/hooks/use-youtube-audio";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function MusicControl({
  state,
  onToggle,
  visible,
}: {
  state: MusicState;
  onToggle: () => void;
  visible: boolean;
}) {
  const { t } = useLang();
  if (state === "error") return null;
  const playing = state === "playing";
  const blocked = state === "blocked";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? t.musicPause : t.musicPlay}
      aria-pressed={playing}
      title={playing ? t.musicPause : t.musicPlay}
      className={cn(
        "fixed bottom-5 right-4 z-40 flex h-11 items-center gap-2 rounded-full border border-gold/70 bg-card/85 px-3 text-peacock-deep shadow-gold backdrop-blur transition-all duration-500",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        !blocked && "w-11 justify-center px-0",
      )}
    >
      {playing ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
          {[0, 0.2, 0.4, 0.1].map((d, i) => (
            <span key={i} className="animate-eq block h-full w-[3px] rounded-full bg-gold-deep" style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
      ) : blocked ? (
        <Music className="size-4 animate-pulse text-gold-deep" aria-hidden="true" />
      ) : (
        <VolumeX className="size-4 text-muted-foreground" aria-hidden="true" />
      )}
      {blocked && <span className="text-xs font-semibold tracking-wide">{t.musicTap}</span>}
    </button>
  );
}
