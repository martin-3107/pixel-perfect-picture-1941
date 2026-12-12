import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Countdown } from "@/components/invite/Countdown";
import { FlowerShower } from "@/components/invite/FlowerShower";
import { Footer } from "@/components/invite/Footer";
import { Gallery } from "@/components/invite/Gallery";
import { Hero } from "@/components/invite/Hero";
import { LanguageToggle } from "@/components/invite/LanguageToggle";
import { MusicControl } from "@/components/invite/MusicControl";
import { OpeningGate } from "@/components/invite/OpeningGate";
import { Rsvp } from "@/components/invite/Rsvp";
import { Schedule } from "@/components/invite/Schedule";
import { ShareSave } from "@/components/invite/ShareSave";
import { Venue } from "@/components/invite/Venue";
import { useYouTubeAudio } from "@/hooks/use-youtube-audio";
import { LanguageProvider, useLang } from "@/lib/i18n";
import { WEDDING } from "@/lib/wedding";

const DESCRIPTION =
  "With the blessings of Lord Ganesha, the Prajapati Family invites you to the wedding of Dr Pinal & Smit — 27–29 January 2027, Chhapi Highway.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: WEDDING.siteTitle },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: WEDDING.siteTitle },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: WEDDING.siteTitle },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <Invitation />
    </LanguageProvider>
  );
}

function Invitation() {
  const { lang } = useLang();
  const music = useYouTubeAudio(WEDDING.youtubeVideoId);
  const [opened, setOpened] = useState(false);

  return (
    <div data-lang={lang} lang={lang} className="font-body">
      <OpeningGate
        onOpen={() => {
          music.play();
          setOpened(true);
        }}
      />
      <main>
        <Hero />
        <Countdown />
        <Gallery />
        <Schedule />
        <Venue />
        <Rsvp />
        <ShareSave />
      </main>
      <Footer />

      <LanguageToggle />
      <FlowerShower autoTrigger={opened} />
      <MusicControl state={music.state} onToggle={music.toggle} visible={opened} />

      {/* Hidden official YouTube player — audio only, never shown */}
      <div
        ref={music.hostRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 -z-10 h-px w-px overflow-hidden opacity-0"
      />
    </div>
  );
}
