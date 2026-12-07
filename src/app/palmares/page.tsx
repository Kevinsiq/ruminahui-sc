import type { Metadata } from "next";
import { club, logros } from "@/lib/club";
import { PageHero } from "@/components/club/Sections";
import { LogroCard } from "@/components/club/Palmares";
import { Galeria } from "@/components/club/Galeria";

export const metadata: Metadata = {
  title: "Palmarés",
  description: `Títulos, ascensos y campeonatos de ${club.nombre}, con las fotos de cada torneo.`,
};

export default function PalmaresPage() {
  return (
    <>
      <PageHero kicker="Nuestra historia" title="Palmarés" />
      {logros.map((l) => (
        <section key={l.id} id={l.id} className="section palmares-item">
          <div className="palmares-item__head">
            <LogroCard l={l} />
          </div>
          {l.fotos.length > 0 ? (
            <Galeria fotos={l.fotos} titulo={`${l.torneo} ${l.anio}`} />
          ) : (
            <p className="galeria__vacia">Pronto subiremos las fotos de este campeonato.</p>
          )}
        </section>
      ))}
    </>
  );
}
