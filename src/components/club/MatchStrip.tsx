"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type Partido, jugado, fechaCorta, fechaLarga, diaHora } from "@/lib/club";
import { TeamBadge } from "./TeamBadge";

/** Tira de partidos (como el "games slider compact" de la referencia). */
export function MatchStrip({ partidos }: { partidos: Partido[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const nextIdx = partidos.findIndex((p) => !jugado(p));

  // Al cargar, deja el próximo partido como segundo visible.
  useEffect(() => {
    const el = ref.current;
    if (!el || nextIdx < 1) return;
    const card = el.children[nextIdx - 1] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "instant" as ScrollBehavior });
  }, [nextIdx]);

  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 280;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <section className="strip" aria-label="Partidos">
      <button type="button" className="strip__arrow strip__arrow--prev" aria-label="Anteriores" onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <div className="strip__track hscroll" ref={ref}>
        {partidos.map((p, k) => {
          const played = jugado(p);
          return (
            <article key={p.fecha + p.local} className={`strip__item${k === nextIdx ? " is-next" : ""}`}>
              <p className="strip__comp">{p.competicion}</p>
              <p className="strip__stage">{p.jornada}</p>
              <div className="strip__teams">
                <TeamBadge equipo={p.local} size={44} />
                <TeamBadge equipo={p.visitante} size={44} />
              </div>
              <p className="strip__score">
                {played ? `${p.golesLocal} - ${p.golesVisitante}` : fechaCorta(p.fecha)}
              </p>
              <p className="strip__date">{played ? fechaLarga(p.fecha).replace(/ de \d{4}$/, "").replace(" de ", " ") : diaHora(p.fecha)}</p>
              <span className="sr-only">{p.local} contra {p.visitante}</span>
            </article>
          );
        })}
      </div>
      <button type="button" className="strip__arrow strip__arrow--next" aria-label="Siguientes" onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </section>
  );
}
