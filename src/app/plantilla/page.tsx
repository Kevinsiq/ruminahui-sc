import type { Metadata } from "next";
import { jugadores, POSICIONES, hayEstadisticas, estadisticaDe } from "@/lib/club";
import { PageHero } from "@/components/club/Sections";
import { EstadisticasSection } from "@/components/club/Estadisticas";

export const metadata: Metadata = {
  title: "Plantilla",
  description: "Jugadores y estadísticas del primer equipo del Rumiñahui S.C. de El Pedregal.",
};

const PLURAL: Record<string, string> = {
  Portero: "Porteros",
  Defensa: "Defensas",
  Mediocampista: "Mediocampistas",
  Delantero: "Delanteros",
};

/** Goles y asistencias en la tarjeta del jugador (solo si tiene). */
function CardStats({ dorsal }: { dorsal: number }) {
  const e = estadisticaDe(dorsal);
  if (!e || e.goles + e.asistencias === 0) return null;
  return (
    <p className="pcard__stats">
      {e.goles > 0 && <span><strong>{e.goles}</strong> {e.goles === 1 ? "gol" : "goles"}</span>}
      {e.asistencias > 0 && <span><strong>{e.asistencias}</strong> {e.asistencias === 1 ? "asistencia" : "asistencias"}</span>}
    </p>
  );
}

export default function PlantillaPage() {
  const otras = [...new Set(jugadores.map((j) => j.posicion))].filter(
    (p) => !(POSICIONES as readonly string[]).includes(p),
  );
  const grupos = [...POSICIONES, ...otras];
  return (
    <>
      <PageHero kicker="Primer equipo" title="Plantilla" />
      {grupos.map((pos) => {
        const lista = jugadores.filter((j) => j.posicion === pos);
        if (!lista.length) return null;
        return (
          <section key={pos} className="section squad">
            <h2 className="sec-title">{PLURAL[pos] ?? pos}</h2>
            <div className="squad__grid">
              {lista.map((j) => (
                <article key={j.dorsal} className="pcard zoom">
                  <div className="pcard__img ph">
                    {j.imagen && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={j.imagen} alt={j.nombre} loading="lazy" />
                    )}
                    <span className="pcard__num wide">{j.dorsal}</span>
                  </div>
                  <div className="pcard__body">
                    <p className="pcard__name">{j.nombre}</p>
                    <p className="pcard__pos">{j.puesto || j.posicion}{j.edad ? ` · ${j.edad} años` : ""}</p>
                    <CardStats dorsal={j.dorsal} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
      {hayEstadisticas && <EstadisticasSection />}
    </>
  );
}
