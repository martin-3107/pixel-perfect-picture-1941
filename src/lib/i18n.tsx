import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { toGujaratiDigits } from "./wedding";

export type Lang = "en" | "gu";

export interface RitualCopy {
  name: string;
  meaning: string;
  time: string;
}

const en = {
  langSwitch: "ગુજરાતી",
  langSwitchLabel: "Switch to Gujarati",
  gateBlessing: "With the blessings of Lord Ganesha",
  gateInvite: "You are cordially invited",
  gateOpen: "Open Invitation",
  blessing: "With the blessings of Lord Ganesha",
  shlok: "|| Shree Ganeshaya Namah ||",
  bride: "Dr Pinal",
  groom: "Smit",
  and: "&",
  inviteLine: "Together with their families, invite you to celebrate their wedding.",
  celebrations: "27 · 28 · 29 January 2027",
  mainDay: "Wedding Day · Friday, 29 January 2027",
  countdownEyebrow: "Counting the moments",
  countdownTitle: "Until We Say Forever",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  countdownDone: "The celebrations have begun!",
  galleryEyebrow: "Our story in bloom",
  galleryTitle: "Dr Pinal & Smit",
  photoSoon: "Our photographs will bloom here soon",
  scheduleEyebrow: "Wedding celebrations & rituals",
  scheduleTitle: "Celebration Schedule",
  scheduleNote:
    "Celebrations span 27–29 January 2027. Individual event dates will be confirmed.",
  venueEyebrow: "Where hearts unite",
  venueTitle: "Venue",
  venueName: "Shri Dashrathbhai Maganbhai Prajapati Highway Farm house",
  venueAddress: "Near Classic Petroleum, Chhapi Highway",
  directions: "Get Directions",
  openMaps: "Open in Google Maps",
  mapNote: "Map preview is approximate — use Get Directions for the exact farm house location.",
  rsvpEyebrow: "Kindly respond",
  rsvpTitle: "RSVP",
  rsvpText: "Your presence will make our celebration complete. Please confirm your attendance on WhatsApp.",
  rsvpButton: "RSVP on WhatsApp",
  shareEyebrow: "Spread the joy",
  shareTitle: "Save & Share",
  share: "Share Invitation",
  copy: "Copy Link",
  copied: "Invitation link copied",
  copyFail: "Could not copy — please copy the address from your browser",
  calendar: "Add to Calendar",
  googleCal: "Google Calendar",
  appleCal: "Apple / Outlook (.ics)",
  footerLove: "With love,",
  family: "Prajapati Family",
  musicPlay: "Play music",
  musicPause: "Pause music",
  musicTap: "Tap for music",
  flowersLabel: "Shower flowers",
  shareText: "You are invited to the wedding of Dr Pinal & Smit — 29 January 2027",
  rituals: [
    {
      name: "Jvaara Vaavranu Muhurat",
      meaning: "Sowing of Barley / Jvaara",
      time: "Friday, morning 8:00 o’clock",
    },
    {
      name: "Ganesh Sthapana",
      meaning: "Installation of Lord Ganesha",
      time: "Morning from 5:30",
    },
    {
      name: "Lagn Lakvanu Muhurat",
      meaning: "Writing of the Wedding Invitation / Mandap Muhurat",
      time: "Morning 6:00 to 7:00",
    },
    {
      name: "Maamro / Mandap Sthan",
      meaning: "Mameru / Ceremonial Ritual",
      time: "Evening 4:30 to 5:00",
    },
    {
      name: "Hastamelap",
      meaning: "Wedding Ceremony / Joining of Hands",
      time: "Afternoon 12:55 to 1:24",
    },
    {
      name: "Kanya Vidaay",
      meaning: "Farewell of the Bride",
      time: "Evening 4:30 to 5:00",
    },
    {
      name: "Suhasini Bhojan",
      meaning: "Feast for Married Women",
      time: "Morning onwards 10:00",
    },
  ] as RitualCopy[],
};

export type Dict = typeof en;

const gu: Dict = {
  langSwitch: "English",
  langSwitchLabel: "Switch to English",
  gateBlessing: "શ્રી ગણેશજીના આશીર્વાદ સાથે",
  gateInvite: "આપને સહર્ષ આમંત્રણ",
  gateOpen: "આમંત્રણ ખોલો",
  blessing: "શ્રી ગણેશજીના આશીર્વાદ સાથે",
  shlok: "|| શ્રી ગણેશાય નમઃ ||",
  bride: "ડૉ. પિનલ",
  groom: "સ્મિત",
  and: "અને",
  inviteLine: "પરિવારજનો સાથે મળીને, આપને તેમના શુભ લગ્નોત્સવમાં પધારવા ભાવભીનું આમંત્રણ પાઠવે છે.",
  celebrations: "૨૭ · ૨૮ · ૨૯ જાન્યુઆરી ૨૦૨૭",
  mainDay: "શુભ લગ્ન દિવસ · શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
  countdownEyebrow: "શુભ ઘડીની પ્રતીક્ષા",
  countdownTitle: "શુભ લગ્ન સુધી",
  days: "દિવસ",
  hours: "કલાક",
  minutes: "મિનિટ",
  seconds: "સેકન્ડ",
  countdownDone: "લગ્નોત્સવ શરૂ થઈ ગયો છે!",
  galleryEyebrow: "અમારી યાદો",
  galleryTitle: "ડૉ. પિનલ અને સ્મિત",
  photoSoon: "અમારી તસવીરો અહીં ટૂંક સમયમાં",
  scheduleEyebrow: "લગ્નોત્સવ અને વિધિઓ",
  scheduleTitle: "શુભ પ્રસંગોની રૂપરેખા",
  scheduleNote: "લગ્નોત્સવ ૨૭–૨૯ જાન્યુઆરી ૨૦૨૭ દરમિયાન છે. દરેક પ્રસંગની તારીખ ટૂંક સમયમાં જણાવવામાં આવશે.",
  venueEyebrow: "જ્યાં હૃદય મળે",
  venueTitle: "સ્થળ",
  venueName: "શ્રી દશરથભાઈ મગનભાઈ પ્રજાપતિ હાઇવે ફાર્મ હાઉસ",
  venueAddress: "ક્લાસિક પેટ્રોલિયમ પાસે, છાપી હાઇવે",
  directions: "રસ્તો જુઓ",
  openMaps: "Google Maps માં ખોલો",
  mapNote: "નકશો અંદાજિત છે — ચોક્કસ સ્થળ માટે “રસ્તો જુઓ” બટન વાપરો.",
  rsvpEyebrow: "આપની હાજરી",
  rsvpTitle: "હાજરીની પુષ્ટિ",
  rsvpText: "આપની હાજરીથી અમારો આનંદ સંપૂર્ણ થશે. કૃપા કરી WhatsApp પર આપની હાજરીની જાણ કરશો.",
  rsvpButton: "WhatsApp પર જણાવો",
  shareEyebrow: "આનંદ વહેંચો",
  shareTitle: "સાચવો અને મોકલો",
  share: "આમંત્રણ મોકલો",
  copy: "લિંક કૉપી કરો",
  copied: "આમંત્રણની લિંક કૉપી થઈ ગઈ",
  copyFail: "કૉપી ન થઈ — કૃપા કરી બ્રાઉઝરમાંથી સરનામું કૉપી કરો",
  calendar: "કેલેન્ડરમાં ઉમેરો",
  googleCal: "Google Calendar",
  appleCal: "Apple / Outlook (.ics)",
  footerLove: "સ્નેહ સહ,",
  family: "પ્રજાપતિ પરિવાર",
  musicPlay: "સંગીત ચાલુ કરો",
  musicPause: "સંગીત બંધ કરો",
  musicTap: "સંગીત માટે ટૅપ કરો",
  flowersLabel: "પુષ્પવર્ષા કરો",
  shareText: "ડૉ. પિનલ અને સ્મિતના શુભ લગ્નનું આમંત્રણ — ૨૯ જાન્યુઆરી ૨૦૨૭",
  rituals: [
    {
      name: "જવારા વાવવાનું મુહૂર્ત",
      meaning: "જવારા (જવ) વાવવાની વિધિ",
      time: "શુક્રવાર, સવારે ૮:૦૦ કલાકે",
    },
    { name: "ગણેશ સ્થાપના", meaning: "શ્રી ગણેશજીની સ્થાપના", time: "સવારે ૫:૩૦ થી" },
    {
      name: "લગ્ન લખવાનું મુહૂર્ત",
      meaning: "લગ્નપત્રિકા લેખન / મંડપ મુહૂર્ત",
      time: "સવારે ૬:૦૦ થી ૭:૦૦",
    },
    { name: "મામેરું / મંડપ સ્થાન", meaning: "મામેરું / પારંપરિક વિધિ", time: "સાંજે ૪:૩૦ થી ૫:૦૦" },
    { name: "હસ્તમેળાપ", meaning: "લગ્નવિધિ / હસ્તમેળાપ", time: "બપોરે ૧૨:૫૫ થી ૧:૨૪" },
    { name: "કન્યા વિદાય", meaning: "કન્યાની વિદાય", time: "સાંજે ૪:૩૦ થી ૫:૦૦" },
    { name: "સુહાસિની ભોજન", meaning: "સૌભાગ્યવતી બહેનો માટે ભોજન", time: "સવારે ૧૦:૦૦ થી" },
  ],
};

export const DICTS: Record<Lang, Dict> = { en, gu };

interface LangCtx {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  toggle: () => void;
  num: (n: string | number) => string;
}

const Ctx = createContext<LangCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const value = useMemo<LangCtx>(
    () => ({
      lang,
      t: DICTS[lang],
      setLang,
      toggle: () => setLang((l) => (l === "en" ? "gu" : "en")),
      num: (n) => (lang === "gu" ? toGujaratiDigits(n) : String(n)),
    }),
    [lang],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
