import embrace from "@/assets/couple_embrace_portrait.jpg.asset.json";
import rings from "@/assets/couple_rings_portrait.jpg.asset.json";

// The family's own couple photos (only colour-toned to match the theme; faces never altered).
// Never replace these with generated images. When empty, the gallery shows a waiting frame.
export type CouplePhoto = { url: string; width: number; height: number };

export const COUPLE_PHOTOS: CouplePhoto[] = [
  { url: rings.url, width: 933, height: 1400 },
  { url: embrace.url, width: 939, height: 1400 },
];
