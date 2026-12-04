import { slides, partidos, proximos, noticias, jugadores } from "@/lib/club";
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
      <MatchStrip partidos={partidos} />
      <NextMatch proximos={proximos} />
      <NewsSection noticias={noticias} />
      <StandingsSection />
      <SchoolBanner />
      <SchoolSection />
      <HistorySection />
      <PalmaresSection />
      <PlayerSpotlight jugadores={jugadores} />
      <MemberCards />
      <Sponsors />
    </>
  );
}
