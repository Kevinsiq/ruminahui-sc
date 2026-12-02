"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { club, waLink } from "@/lib/club";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Cerrar el menú al cambiar de página (patrón recomendado por React: ajustar estado en render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      {/* Top bar (32px, azul marino) */}
      <div className="topbar wrap">
        <Link href="/#escuela" className="topbar__left link">Escuela de fútbol</Link>
        <nav className="topbar__right" aria-label="Redes sociales">
          {club.redes.map((r, i) => (
            <span key={r.nombre}>
              {i > 0 && <span className="topbar__sep">|</span>}
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">{r.nombre}</a>
            </span>
          ))}
          <span className="topbar__sep">|</span>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a>
        </nav>
      </div>

      {/* Barra principal (110px, rojo) */}
      <div className="menubar wrap">
        <div className="menubar__left">
          <button
            type="button"
            className="burger"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
          <nav className="menubar__links" aria-label="Principal">
            {club.menu.map((m) => (
              <Link key={m.url} href={m.url} className={`menubar__link${pathname === m.url ? " is-active" : ""}`}>
                {m.texto}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" className="menubar__logo" aria-label={`${club.nombre} — inicio`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/escudo.png" alt={`Escudo ${club.nombre}`} width={84} height={84} />
        </Link>

        <div className="menubar__right">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="wa-pill">
            <MessageCircle aria-hidden="true" />
            <span>Escríbenos por WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Panel desplegable */}
      {open && (
        <>
          <div className="menu-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="menu-panel wrap" role="dialog" aria-label="Menú">
            <nav className="menu-panel__mobile" aria-label="Secciones">
              {club.menu.map((m) => (
                <Link key={m.url} href={m.url} onClick={() => setOpen(false)}>{m.texto}</Link>
              ))}
            </nav>
            <div className="menu-panel__cards">
              {club.menuDesplegable.map((g, i) => (
                <div key={g.titulo} className="menu-card" style={{ animationDelay: `${i * 60}ms` }}>
                  <p className="menu-card__title">{g.titulo}</p>
                  <ul>
                    {g.enlaces.map((e) => (
                      <li key={e.url}>
                        <Link href={e.url} className="link" onClick={() => setOpen(false)}>{e.texto}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill--light menu-panel__wa">
              WhatsApp {club.contacto.whatsappTexto}
            </a>
          </div>
        </>
      )}
    </header>
  );
}
