import type { Metadata } from "next";
import { partidos, proximos, resultados, tabla, fechaPartido, fechaLarga, esClub, jugado, goleadoresPartido, hayPartidos, hayTabla, type Partido } from "@/lib/club";
import { PageHero } from "@/components/club/Sections";
import { MatchStrip } from "@/components/club/MatchStrip";
import { Countdown } from "@/components/club/NextMatch";
import { StandingsTable } from "@/components/club/Standings";
import { TeamBadge } from "@/components/club/TeamBadge";

export const metadata: Metadata = {
  title: "Calendario y resultados",
  description: "Próximos partidos, resultados y clasificación de la Liga Cantonal de Mejía del Rumiñahui S.C.",
};

function resultadoClub(p: Partido) {
  if (!jugado(p)) return null;
  const nuestros = esClub(p.local) ? p.golesLocal! : p.golesVisitante!;
  const ellos = esClub(p.local) ? p.golesVisitante! : p.golesLocal!;
  return nuestros > ellos ? "G" : nuestros < ellos ? "P" : "E";
}

function MatchRow({ p }: { p: Partido }) {
  const r = resultadoClub(p);
  return (
    <article className="mrow">
      <div className="mrow__meta">
        <p className="mrow__comp">{p.competicion} · {p.jornada}</p>
        <p className="mrow__date">{fechaPartido(p.fecha)}</p>
        <p className="mrow__place">{p.cancha}</p>
      </div>
      <div className="mrow__match">
        <span className="mrow__team mrow__team--home">{p.local}<TeamBadge equipo={p.local} size={40} /></span>
        <span className="mrow__score">{jugado(p) ? `${p.golesLocal} - ${p.golesVisitante}` : "vs"}</span>
        <span className="mrow__team"><TeamBadge equipo={p.visitante} size={40} />{p.visitante}</span>
        {p.goles?.length ? <p className="mrow__goles">⚽ {goleadoresPartido(p)}</p> : null}
      </div>
      <div className="mrow__res">
        {r && <span className={`res res--${r}`} title={r === "G" ? "Ganado" : r === "P" ? "Perdido" : "Empate"}>{r}</span>}
      </div>
    </article>
  );
}

export default function CalendarioPage() {
  const next = proximos[0];
  return (
    <>
      <PageHero kicker={tabla.liga} title="Calendario" />
      {!hayPartidos && !hayTabla && (
        <section className="section">
          <p className="vacio">Pronto publicaremos el calendario, los resultados y la tabla de la temporada {tabla.temporada}.</p>
        </section>
      )}
      {hayPartidos && <MatchStrip partidos={partidos} />}

      {next && (
        <section className="section cal-next">
          <h2 className="sec-title">Próximo partido</h2>
          <div className="cal-next__box">
            <MatchRow p={next} />
            <Countdown fecha={next.fecha} light={false} />
          </div>
        </section>
      )}

      {hayPartidos && (
        <section className="section cal-list">
          <h2 className="sec-title">Próximos partidos</h2>
          {proximos.length ? proximos.map((p) => <MatchRow key={p.fecha + p.local} p={p} />) : <p>No hay partidos programados.</p>}
        </section>
      )}

      {resultados.length > 0 && (
        <section className="section cal-list">
          <h2 className="sec-title">Resultados</h2>
          {resultados.map((p) => <MatchRow key={p.fecha + p.local} p={p} />)}
        </section>
      )}

      {hayTabla && <section className="section" id="clasificacion">
        <div className="sec-head">
          <h2 className="sec-title">Clasificación</h2>
          <p className="cal-upd">Actualizado el {fechaLarga(tabla.actualizado)}</p>
        </div>
        <StandingsTable light />
      </section>}
    </>
  );
}
