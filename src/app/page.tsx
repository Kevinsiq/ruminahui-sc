import { slides, partidos, proximos, noticias, jugadores, hayPartidos, hayTabla, hayEscuela, hayPatrocinadores } from "@/lib/club";
import { HeroSlider } from "@/components/club/HeroSlider";
import { MatchStrip } from "@/components/club/MatchStrip";
import { NextMatch } from "@/components/club/NextMatch";
import { NewsSection } from "@/components/club/News";
import { StandingsSection } from "@/components/club/Standings";
import { PlayerSpotlight } from "@/components/club/PlayerSpotlight";
import { PalmaresSection } from "@/components/club/Palmares";
import {
  SchoolBanner,
  SchoolSection,
  HistorySection,
  MemberCards,
  Sponsors,
} from "@/components/club/Sections";

export default function Home() {
  return (
    <>
      <HeroSlider slides={slides} />
      {hayPartidos && <MatchStrip partidos={partidos} />}
      {proximos.length > 0 && <NextMatch proximos={proximos} />}
      <NewsSection noticias={noticias} />
      {hayTabla && <StandingsSection />}
      {hayEscuela && <SchoolBanner />}
      {hayEscuela && <SchoolSection />}
      <HistorySection />
      <PalmaresSection />
      <PlayerSpotlight jugadores={jugadores} />
      <MemberCards />
      {hayPatrocinadores && <Sponsors />}
    </>
  );
}
