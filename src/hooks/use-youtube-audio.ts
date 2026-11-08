import { useCallback, useEffect, useRef, useState } from "react";

// Minimal typings for the official YouTube IFrame Player API
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(v: number): void;
  getPlayerState(): number;
  destroy(): void;
}
interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width?: number | string;
      height?: number | string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type MusicState = "loading" | "playing" | "paused" | "blocked" | "error";

const PLAYING = 1;

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    document.head.appendChild(s);
  });
  return apiPromise;
}

/**
 * Hidden background audio via the official YouTube embed.
 * Autoplay with sound is best-effort: browsers (especially iPhone Safari) may block it,
 * in which case state becomes "blocked" and the UI offers a one-tap control.
 */
export function useYouTubeAudio(videoId: string) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const wantPlay = useRef(true);
  const [state, setState] = useState<MusicState>("loading");

  const checkSoon = useCallback(() => {
    window.setTimeout(() => {
      const p = playerRef.current;
      if (!p || !wantPlay.current) return;
      if (p.getPlayerState() !== PLAYING || p.isMuted()) setState("blocked");
    }, 1800);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !hostRef.current) return;
      const mount = document.createElement("div");
      hostRef.current.appendChild(mount);
      playerRef.current = new YT.Player(mount, {
        videoId,
        width: 1,
        height: 1,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          rel: 0,
          iv_load_policy: 3,
          modestbranding: 1,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(60);
            e.target.unMute();
            if (wantPlay.current) {
              e.target.playVideo();
              checkSoon();
            } else {
              setState("paused");
            }
          },
          onStateChange: (e) => {
            if (e.data === PLAYING) {
              setState(e.target.isMuted() ? "blocked" : "playing");
            } else if (e.data === 2) {
              setState(wantPlay.current ? "blocked" : "paused");
            }
          },
          onError: () => setState("error"),
        },
      });
    });
    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId, checkSoon]);

  /** Call from a user gesture (tap/click) for the best chance of sound. */
  const play = useCallback(() => {
    wantPlay.current = true;
    const p = playerRef.current;
    if (!p) return;
    p.unMute();
    p.setVolume(60);
    p.playVideo();
    checkSoon();
  }, [checkSoon]);

  const pause = useCallback(() => {
    wantPlay.current = false;
    playerRef.current?.pauseVideo();
    setState("paused");
  }, []);

  const toggle = useCallback(() => {
    if (state === "playing") pause();
    else play();
  }, [state, play, pause]);

  return { hostRef, state, play, pause, toggle };
}
