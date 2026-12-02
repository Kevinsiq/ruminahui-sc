"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { type Partido, fechaPartido, waLink } from "@/lib/club";
import { TeamBadge } from "./TeamBadge";

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** Cuenta regresiva hasta el partido. Muestra "--" hasta que carga en el navegador. */
export function Countdown({ fecha, light = true }: { fecha: string; light?: boolean }) {
  const now = useNow();
  const diff = now === null ? null : Math.max(0, Date.parse(fecha) - now);
  const parts = [
    { l: "Días", v: diff === null ? null : Math.floor(diff / 86400000) },
    { l: "Horas", v: diff === null ? null : Math.floor(diff / 3600000) % 24 },
    { l: "Min", v: diff === null ? null : Math.floor(diff / 60000) % 60 },
    { l: "Seg", v: diff === null ? null : Math.floor(diff / 1000) % 60 },
  ];
  return (
    <div className={`countdown${light ? "" : " countdown--dark"}`} aria-live="off">
      {parts.map((p) => (
        <div key={p.l} className="countdown__cell">
          <span className="countdown__num">{p.v === null ? "--" : String(p.v).padStart(2, "0")}</span>
          <span className="countdown__lbl">{p.l}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Sección "Próximo partido" (en la referencia: bloque oscuro de venta de entradas).
 * Izquierda: flechas; derecha: título + cuenta regresiva + tarjetas de los próximos partidos.
 */
export function NextMatch({ proximos }: { proximos: Partido[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const now = useNow();
  // Partidos sin resultado cuya fecha no pasó hace más de 3 horas.
  const lista = now === null ? proximos : proximos.filter((p) => Date.parse(p.fecha) > now - 3 * 3600000);
  const next = lista[0];

  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 300;
    el.scrollBy({ left: dir * (w + 24), behavior: "smooth" });
  };

  return (
    <section className="upcoming stripes-dark" id="proximo-partido">
      <div className="upcoming__inner wrap">
        <div className="upcoming__aside">
          <div className="upcoming__arrows">
            <button type="button" className="btn-circle btn-circle--lg" aria-label="Anterior" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" className="btn-circle btn-circle--lg" aria-label="Siguiente" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="upcoming__main">
          <p className="upcoming__title wide">Próximo partido</p>
          {next ? (
            <>
              <div className="upcoming__hero">
                <div className="upcoming__vs">
                  <TeamBadge equipo={next.local} size={72} />
                  <span className="upcoming__x">VS</span>
                  <TeamBadge equipo={next.visitante} size={72} />
                </div>
                <div>
                  <p className="upcoming__teams">{next.local} <span>vs</span> {next.visitante}</p>
                  <p className="upcoming__meta">{next.competicion} · {next.jornada}</p>
                  <p className="upcoming__meta"><span className="upcoming__date">{fechaPartido(next.fecha)}</span></p>
                  <p className="upcoming__meta"><MapPin aria-hidden="true" /> {next.cancha}</p>
                </div>
              </div>
              <Countdown fecha={next.fecha} />
            </>
          ) : (
            <p className="upcoming__sub">Pronto anunciaremos el próximo partido.</p>
          )}

          <div className="upcoming__cards hscroll" ref={ref}>
            {lista.map((p) => (
              <article key={p.fecha + p.local} className="ucard">
                <p className="ucard__comp">{p.competicion} · {p.jornada}</p>
                <p className="ucard__date">{fechaPartido(p.fecha)}</p>
                <div className="ucard__teams">
                  <TeamBadge equipo={p.local} size={40} />
                  <TeamBadge equipo={p.visitante} size={40} />
                </div>
                <p className="ucard__names wide">{p.local}<br />{p.visitante}</p>
                <p className="ucard__place">{p.cancha}</p>
              </article>
            ))}
          </div>

          <div className="upcoming__cta">
            <Link href="/calendario" className="btn-pill btn-pill--light">Ver calendario</Link>
            <a href={waLink("Hola, quiero información del próximo partido del Rumiñahui S.C.")} target="_blank" rel="noopener noreferrer" className="btn-circle-link">
              Preguntar por WhatsApp <span className="btn-circle"><ArrowRight /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
