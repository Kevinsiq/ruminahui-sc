import type { Metadata } from "next";
import { club, logros } from "@/lib/club";
import { PageHero } from "@/components/club/Sections";
import { LogroCard } from "@/components/club/Palmares";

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
            <div className="galeria">
              {l.fotos.map((f, i) => (
                <a key={f} href={f} target="_blank" rel="noopener" className="galeria__item ph zoom">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f} alt={`${l.torneo} ${l.anio}, foto ${i + 1}`} loading="lazy" />
                </a>
              ))}
            </div>
          ) : (
            <p className="galeria__vacia">Pronto subiremos las fotos de este campeonato.</p>
          )}
        </section>
      ))}
    </>
  );
}
