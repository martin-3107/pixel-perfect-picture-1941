import { describe, expect, it } from "vitest";
import {
  getTimeLeft,
  googleCalendarUrl,
  icsContent,
  toGujaratiDigits,
  WEDDING,
  WEDDING_DATE,
  whatsappRsvpUrl,
} from "./wedding";

describe("wedding details", () => {
  it("counts down to 29 January 2027 in India time", () => {
    expect(WEDDING_DATE.toISOString()).toBe("2027-01-28T18:30:00.000Z");
  });

  it("countdown shows exactly 1 day, 2 h, 3 m, 4 s when that much remains", () => {
    const now = new Date(WEDDING_DATE.getTime() - ((1 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000);
    expect(getTimeLeft(now)).toEqual({ days: 1, hours: 2, minutes: 3, seconds: 4, done: false });
  });

  it("countdown stops at zero after the wedding starts", () => {
    expect(getTimeLeft(new Date("2027-02-01T00:00:00Z")).done).toBe(true);
  });

  it("RSVP opens WhatsApp to +91 9427644777 with the suggested message", () => {
    const url = new URL(whatsappRsvpUrl("en"));
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/919427644777");
    expect(url.searchParams.get("text")).toBe(
      "Hello! We are happy to receive the wedding invitation of Dr Pinal and Smit. We would like to confirm our attendance. Congratulations!",
    );
  });

  it("uses the provided Google Maps link", () => {
    expect(WEDDING.mapsUrl).toBe("https://maps.app.goo.gl/ZrsEMCEJJNHH2g4V9?g_st=ic");
  });

  it("calendar details include all seven confirmed rituals and times", () => {
    const details = icsContent();
    expect(details).toContain("Jvaara Vaavvanu Muhurat — 22 January 2027");
    expect(details).toContain("Ganesh Sthaapna — 27 January 2027, morning 6:30 onwards");
    expect(details).toContain("Lagn Lakhvanu Muhurat — 27 January 2027, morning 6:00 to 9:00");
    expect(details).toContain("Maanek Stambh / Ukardi — 28 January 2027, evening 4:30 to 6:00");
    expect(details).toContain("Hasth Melaap — 29 January 2027, 12:55 PM to 1:25 PM");
    expect(details).toContain("Kanya Vidaay — 29 January 2027, evening 4:30 PM to 6:00 PM");
    expect(details).toContain("Swaruchi Bhojan — 29 January 2027, morning 10:00 onwards");
  });

  it("calendar entries are for 29 January 2027", () => {
    expect(new URL(googleCalendarUrl()).searchParams.get("dates")).toBe("20270129/20270130");
    expect(icsContent()).toContain("DTSTART;VALUE=DATE:20270129");
  });

  it("converts digits to Gujarati numerals", () => {
    expect(toGujaratiDigits("12:55")).toBe("૧૨:૫૫");
  });
});
