// Wedding facts and pure helpers. Keep every detail here so copy, links and tests share one source.

export const WEDDING = {
  brideName: "Dr Pinal",
  groomName: "Smit",
  family: "Prajapati Family",
  // Main wedding day — 29 January 2027, midnight India Standard Time
  mainDateISO: "2027-01-29T00:00:00+05:30",
  whatsappNumber: "919427644777",
  whatsappDisplay: "+91 94276 44777",
  mapsUrl: "https://maps.app.goo.gl/ZrsEMCEJJNHH2g4V9?g_st=ic",
  mapEmbedQuery: "Classic Petroleum, Chhapi Highway, Gujarat",
  youtubeVideoId: "37OFgwtS2pM",
  siteTitle: "Dr Pinal & Smit – Peacock Royale Wedding Invitation",
} as const;

export const WEDDING_DATE = new Date(WEDDING.mainDateISO);

export const RSVP_MESSAGE = {
  en: "Hello! We are happy to receive the wedding invitation of Dr Pinal and Smit. We would like to confirm our attendance. Congratulations!",
  gu: "નમસ્તે! ડૉ. પિનલ અને સ્મિતના લગ્નનું આમંત્રણ મેળવીને અમને ખૂબ આનંદ થયો. અમે અમારી હાજરીની પુષ્ટિ કરીએ છીએ. હાર્દિક અભિનંદન!",
} as const;

export function whatsappRsvpUrl(lang: "en" | "gu" = "en"): string {
  return `https://wa.me/${WEDDING.whatsappNumber}?text=${encodeURIComponent(RSVP_MESSAGE[lang])}`;
}

export function mapEmbedUrl(): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(WEDDING.mapEmbedQuery)}&output=embed`;
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

export function getTimeLeft(now: Date, target: Date = WEDDING_DATE): TimeLeft {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}

const CAL_TITLE = "Wedding of Dr Pinal & Smit";
const CAL_DETAILS =
  "With the blessings of Lord Ganesha, the Prajapati Family invites you to celebrate the wedding of Dr Pinal & Smit. Celebrations: 27–29 January 2027.\n\nEvent schedule:\nJvaara Vaavvanu Muhurat — 22 January 2027, Friday morning 8:00\nGanesh Sthaapna — 27 January 2027, morning 6:30 onwards\nLagn Lakhvanu Muhurat — 27 January 2027, morning 6:00 to 9:00\nMaanek Stambh / Ukardi — 28 January 2027, evening 4:30 to 6:00\nHasth Melaap — 29 January 2027, 12:55 PM to 1:25 PM\nKanya Vidaay — 29 January 2027, evening 4:30 PM to 6:00 PM\nSwaruchi Bhojan — 29 January 2027, morning 10:00 onwards.";
const CAL_LOCATION =
  "Shri Dashrathbhai Maganbhai Prajapati Highway Farm house, Near Classic Petroleum, Chhapi Highway";

// All-day event on 29 January 2027 (end date is exclusive in both formats)
export const CAL_START = "20270129";
export const CAL_END = "20270130";

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: CAL_TITLE,
    dates: `${CAL_START}/${CAL_END}`,
    details: `${CAL_DETAILS}\n\nDirections: ${WEDDING.mapsUrl}`,
    location: CAL_LOCATION,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function icsContent(): string {
  const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Peacock Royale//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:pinal-smit-wedding-20270129@peacockroyale",
    "DTSTAMP:20261108T000000Z",
    `DTSTART;VALUE=DATE:${CAL_START}`,
    `DTEND;VALUE=DATE:${CAL_END}`,
    `SUMMARY:${esc(CAL_TITLE)}`,
    `DESCRIPTION:${esc(`${CAL_DETAILS}\nDirections: ${WEDDING.mapsUrl}`)}`,
    `LOCATION:${esc(CAL_LOCATION)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

const GU_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];

export function toGujaratiDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => GU_DIGITS[Number(d)] ?? d);
}
