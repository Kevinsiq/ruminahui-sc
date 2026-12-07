"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { enlacesActivos, type Slide } from "@/lib/club";

const INTERVAL = 6000;

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // El primer slide se muestra sin animación de entrada; las animaciones empiezan al cambiar.
  const [moved, setMoved] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => {
    setMoved(true);
    setI(((k % n) + n) % n);
  }, [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => go(i + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  return (
    <section
      className={`hero${moved ? " has-moved" : ""}`}
      aria-roledescription="carrusel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="hero__track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <article key={k} className={`hero__slide${k === i ? " is-active" : ""}`} aria-hidden={k !== i}>
            <div className="hero__media ph">
              {s.imagen && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.imagen} alt="" loading={k === 0 ? "eager" : "lazy"} />
              )}
            </div>
            <div className="hero__content">
              <h2 className="hero__title">{s.titulo}</h2>
              <p className="hero__text">{s.texto}</p>
              <div className="hero__btns">
                {enlacesActivos(s.botones).map((b) => (
                  <Link key={b.url + b.texto} href={b.url} className="btn-hero" tabIndex={k === i ? 0 : -1}>
                    {b.texto}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {n > 1 && (
        <div className="hero__dots" role="tablist">
          {slides.map((s, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={`Ir a: ${s.titulo}`}
              className={k === i ? "is-active" : ""}
              onClick={() => go(k)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
