"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Jugador } from "@/lib/club";

/** Jugador destacado (bloque rojo con dorsal gigante, como el slider de jugadores de la referencia). */
export function PlayerSpotlight({ jugadores }: { jugadores: Jugador[] }) {
  const [i, setI] = useState(0);
  const n = jugadores.length;
  if (!n) return null;
  const j = jugadores[i];
  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section className="spot-wrap" aria-label="Plantilla">
      <div className="spot">
        <span className="spot__num wide" aria-hidden="true">{j.dorsal}</span>
        <div className="spot__arrows">
          <button type="button" className="btn-circle btn-circle--lg" aria-label="Jugador anterior" onClick={() => go(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" className="btn-circle btn-circle--lg" aria-label="Jugador siguiente" onClick={() => go(1)}>
            <ArrowRight />
          </button>
        </div>

        <div key={j.dorsal} className="spot__photo ph">
          {j.imagen && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={j.imagen} alt={j.nombre} />
          )}
        </div>

        <div key={`t${j.dorsal}`} className="spot__info">
          <p className="spot__label">Plantilla · Primer equipo</p>
          <p className="spot__name wide">{j.nombre}</p>
          <p className="spot__pos">{j.puesto || j.posicion}{j.edad ? ` · ${j.edad} años` : ""}</p>
        </div>

        <Link href="/plantilla" className="btn-pill btn-pill--light spot__btn">Ver plantilla</Link>
      </div>
    </section>
  );
}
