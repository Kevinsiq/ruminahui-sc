"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Galería de fotos con visor superpuesto: flechas, teclado (← → Esc), deslizar con el dedo
 * y contador. Sin JavaScript, cada miniatura sigue siendo un enlace a la foto.
 */
export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const [abierta, setAbierta] = useState<number | null>(null);
  const n = fotos.length;
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const origenRef = useRef<HTMLElement | null>(null);
  const toqueX = useRef<number | null>(null);

  const ir = useCallback((d: number) => setAbierta((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const cerrar = useCallback(() => {
    setAbierta(null);
    origenRef.current?.focus();
  }, []);

  useEffect(() => {
    if (abierta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowRight") ir(1);
      else if (e.key === "ArrowLeft") ir(-1);
    };
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
    };
  }, [abierta, cerrar, ir]);

  useEffect(() => {
    if (abierta !== null) cerrarRef.current?.focus();
  }, [abierta === null]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="galeria">
        {fotos.map((f, i) => (
          <a
            key={f}
            href={f}
            className="galeria__item ph zoom"
            onClick={(e) => {
              e.preventDefault();
              origenRef.current = e.currentTarget;
              setAbierta(i);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f} alt={`${titulo}, foto ${i + 1}`} loading="lazy" />
          </a>
        ))}
      </div>

      {abierta !== null && (
        <div
          className="visor"
          role="dialog"
          aria-modal="true"
          aria-label={`${titulo}: foto ${abierta + 1} de ${n}`}
          onClick={(e) => e.target === e.currentTarget && cerrar()}
          onTouchStart={(e) => (toqueX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (toqueX.current === null) return;
            const dx = e.changedTouches[0].clientX - toqueX.current;
            if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
            toqueX.current = null;
          }}
        >
          <div className="visor__top">
            <span className="visor__titulo">{titulo}</span>
            <span className="visor__cuenta">{abierta + 1} / {n}</span>
            <button ref={cerrarRef} type="button" className="visor__btn" aria-label="Cerrar" onClick={cerrar}>
              <X />
            </button>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={fotos[abierta]} className="visor__img" src={fotos[abierta]} alt={`${titulo}, foto ${abierta + 1}`} />

          {n > 1 && (
            <>
              <button type="button" className="visor__btn visor__nav visor__nav--prev" aria-label="Foto anterior" onClick={() => ir(-1)}>
                <ChevronLeft />
              </button>
              <button type="button" className="visor__btn visor__nav visor__nav--next" aria-label="Foto siguiente" onClick={() => ir(1)}>
                <ChevronRight />
              </button>
              {/* Precarga de las fotos vecinas para que el cambio sea instantáneo. */}
              <link rel="preload" as="image" href={fotos[(abierta + 1) % n]} />
              <link rel="preload" as="image" href={fotos[(abierta - 1 + n) % n]} />
            </>
          )}
        </div>
      )}
    </>
  );
}
