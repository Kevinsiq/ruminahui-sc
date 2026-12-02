import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tabla, tablaOrdenada, esClub, fechaLarga } from "@/lib/club";
import { TeamBadge } from "./TeamBadge";

export function StandingsTable({ light = false, limit }: { light?: boolean; limit?: number }) {
  const filas = tablaOrdenada().slice(0, limit);
  return (
    <div className="tabla-wrap">
      <table className={`tabla${light ? " tabla--light" : ""}`}>
        <thead>
          <tr>
            <th>#</th>
            <th>Equipo</th>
            <th>PJ</th>
            <th className="hide-sm">G</th>
            <th className="hide-sm">E</th>
            <th className="hide-sm">P</th>
            <th className="hide-sm">GF</th>
            <th className="hide-sm">GC</th>
            <th>DG</th>
            <th>PTS</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((f, k) => (
            <tr key={f.equipo} className={esClub(f.equipo) ? "is-club" : ""}>
              <td>{k + 1}</td>
              <td>
                <span className="tabla__team">
                  <TeamBadge equipo={f.equipo} size={28} />
                  {f.equipo}
                </span>
              </td>
              <td>{f.pj}</td>
              <td className="hide-sm">{f.pg}</td>
              <td className="hide-sm">{f.pe}</td>
              <td className="hide-sm">{f.pp}</td>
              <td className="hide-sm">{f.gf}</td>
              <td className="hide-sm">{f.gc}</td>
              <td>{f.dg > 0 ? `+${f.dg}` : f.dg}</td>
              <td><strong>{f.pts}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Bloque oscuro con rayas (en la referencia: "Multimedia"). */
export function StandingsSection() {
  return (
    <section className="section standings stripes-dark" id="clasificacion">
      <div className="sec-head">
        <h2 className="sec-title sec-title--light">Clasificación</h2>
        <Link href="/calendario#clasificacion" className="btn-circle-link standings__link">
          Ver calendario <span className="btn-circle"><ArrowRight /></span>
        </Link>
      </div>
      <div className="standings__panel">
        <div className="standings__head">
          <p className="standings__league">{tabla.liga}</p>
          <p className="standings__upd">Temporada {tabla.temporada} · Actualizado el {fechaLarga(tabla.actualizado)}</p>
        </div>
        <StandingsTable />
      </div>
    </section>
  );
}
