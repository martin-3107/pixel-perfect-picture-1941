import embrace from "@/assets/couple-embrace-portrait.jpg";
import rings from "@/assets/couple-rings-portrait.jpg";

// The family's own couple photos (only colour-toned to match the theme; faces never altered).
// Stored in the repo (not the Lovable CDN) so the site also works when self-hosted, e.g. on Netlify.
// Never replace these with generated images. When empty, the gallery shows a waiting frame.
export type CouplePhoto = { url: string; width: number; height: number };

export const COUPLE_PHOTOS: CouplePhoto[] = [
  { url: rings, width: 933, height: 1400 },
  { url: embrace, width: 939, height: 1400 },
];
