import Link from "next/link";
import { ArrowRight, ArrowUpRight, Medal, Trophy, Flag } from "lucide-react";
import { logros, totalAscensos, totalTitulos, type Logro } from "@/lib/club";

const ICONO = { campeon: Trophy, subcampeon: Medal, bronce: Medal, ascenso: ArrowUpRight, participacion: Flag };

export function LogroCard({ l, href }: { l: Logro; href?: string }) {
  const Icono = ICONO[l.tipo] ?? Flag;
  const cuerpo = (
    <>
      <div className="logro__img ph">
        {l.portada && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={l.portada} alt={`${l.torneo} ${l.anio}`} loading="lazy" />
        )}
        <span className="logro__anio wide">{l.anio}</span>
      </div>
      <div className="logro__body">
        <span className={`logro__badge logro__badge--${l.tipo}`}>
          <Icono aria-hidden="true" /> {l.resultado}
        </span>
        <p className="logro__torneo">{l.torneo}</p>
        {l.categoria && <p className="logro__cat">{l.categoria}</p>}
      </div>
    </>
  );
  return href ? (
    <Link href={href} className="logro zoom">{cuerpo}</Link>
  ) : (
    <article className="logro zoom">{cuerpo}</article>
  );
}

/** Portada: tarjetas de logros con contador de títulos y ascensos. */
export function PalmaresSection() {
  return (
    <section className="section palmares" id="palmares">
      <div className="sec-head">
        <h2 className="sec-title">Palmarés</h2>
        <Link href="/palmares" className="btn-circle-link">
          Ver fotos <span className="btn-circle"><ArrowRight /></span>
        </Link>
      </div>
      <div className="palmares__stats">
        <p><strong className="wide">{totalTitulos}</strong> títulos</p>
        <p><strong className="wide">{totalAscensos}</strong> ascensos</p>
        <p><strong className="wide">{logros.length}</strong> campeonatos destacados</p>
      </div>
      <div className="palmares__grid hscroll">
        {logros.map((l) => <LogroCard key={l.id} l={l} href={`/palmares#${l.id}`} />)}
      </div>
    </section>
  );
}
