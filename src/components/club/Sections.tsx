import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { club, escuela, legal, socios, patrocinadores, waLink } from "@/lib/club";
import { Reveal } from "./Reveal";

/** Banner a todo el ancho (285px en la referencia) que lleva a la escuela. */
export function SchoolBanner() {
  return (
    <section className="banner ph" aria-label="Escuela de fútbol">
      {escuela.imagen && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={escuela.imagen} alt="Niñas y niños de la escuela de fútbol" loading="lazy" />
      )}
      <div className="banner__content wrap">
        <p className="banner__kicker">Inscripciones abiertas</p>
        <p className="banner__title wide">{escuela.titulo}</p>
        <Link href="/#escuela" className="btn-hero">Ver categorías</Link>
      </div>
    </section>
  );
}

/** Escuela de fútbol (en la referencia: slider de la tienda, padding-top 115px). */
export function SchoolSection() {
  return (
    <section className="section school" id="escuela">
      <div className="sec-head">
        <h2 className="sec-title">{escuela.titulo}</h2>
        <a href={waLink("Hola, quiero inscribir a mi hijo/a en la escuela de fútbol del Rumiñahui S.C.")} target="_blank" rel="noopener noreferrer" className="btn-circle-link">
          Inscribirse por WhatsApp <span className="btn-circle"><ArrowRight /></span>
        </a>
      </div>
      <p className="school__text">{escuela.texto}</p>
      <div className="school__grid hscroll">
        {escuela.categorias.map((c) => (
          <article key={c.nombre} className="scard">
            <div className="scard__top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/escudo.png" alt="" width={70} height={70} />
              <span className="scard__name wide">{c.nombre}</span>
            </div>
            <p className="scard__ages">{c.edades}</p>
            <p className="scard__time">{c.horario}</p>
          </article>
        ))}
      </div>
      <p className="school__aviso">
        {legal.avisoEscuela} <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </section>
  );
}

/** Texto grande con frase resaltada (en la referencia: "text with tag"). */
export function HistorySection() {
  return (
    <section className="section history" id="historia">
      <Reveal as="p" className="history__text wide mask">
        {club.historia.texto} <span className="hl">{club.historia.resaltado}</span>.
      </Reveal>
      <div className="history__btn">
        <Link href="/noticias" className="btn-pill">{club.historia.boton}</Link>
      </div>
    </section>
  );
}

/** Dos tarjetas lado a lado (en la referencia: dos banners). */
export function MemberCards() {
  return (
    <section className="members wrap" id="socios">
      {socios.map((s, k) => (
        <Reveal key={s.titulo} className={`member reveal${k === 0 ? " member--rojo" : " member--marino"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/escudo.png" alt="" className="member__crest" width={220} height={220} />
          <p className="member__title wide">{s.titulo}</p>
          <p className="member__text">{s.texto}</p>
          <a href={waLink(s.mensajeWhatsapp)} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill--light">
            {s.boton}
          </a>
        </Reveal>
      ))}
    </section>
  );
}

export function Sponsors() {
  return (
    <section className="section sponsors" id="patrocinadores">
      <h2 className="sec-title">Patrocinadores del barrio</h2>
      {patrocinadores.map((g) => (
        <div key={g.grupo} className="sponsors__group">
          <h3 className="sponsors__gtitle">{g.grupo}</h3>
          <ul className="sponsors__list">
            {g.items.map((s) => {
              const inner = s.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.logo} alt={s.nombre} loading="lazy" />
              ) : (
                <span>{s.nombre}</span>
              );
              return (
                <li key={s.nombre} className="sponsor">
                  {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{inner}</a> : inner}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className="sponsors__cta">
        ¿Tienes un negocio en el barrio?{" "}
        <a href={waLink("Hola, quiero patrocinar al Rumiñahui S.C.")} target="_blank" rel="noopener noreferrer" className="link">
          Apoya al club y aparece aquí.
        </a>
      </p>
    </section>
  );
}

/** Botón flotante de WhatsApp. */
export function WhatsAppFloat() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Escríbenos por WhatsApp">
      <MessageCircle />
    </a>
  );
}

/** Cabecera de páginas internas. */
export function PageHero({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <section className="page-hero stripes-dark">
      <div className="page-hero__inner wrap">
        {kicker && <p className="page-hero__kicker">{kicker}</p>}
        <h1 className="page-hero__title wide">{title}</h1>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/escudo.png" alt="" className="page-hero__crest" width={320} height={320} />
    </section>
  );
}
