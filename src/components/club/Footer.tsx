import Link from "next/link";
import { club, enlacesActivos, legal, waLink } from "@/lib/club";
import { Newsletter } from "./Newsletter";

const TODOS = [
  { texto: "Noticias", url: "/noticias" },
  { texto: "Plantilla", url: "/plantilla" },
  { texto: "Calendario y resultados", url: "/calendario" },
  { texto: "Palmarés", url: "/palmares" },
  { texto: "Escuela de fútbol", url: "/#escuela" },
  { texto: "Hazte socio", url: "/#socios" },
  { texto: "Contacto", url: "/#contacto" },
];

const LINKS = enlacesActivos(TODOS);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer stripes-light" id="contacto">
      <div className="footer__upper wrap">
        <div className="footer__col footer__news">
          <Newsletter />
        </div>

        <div className="footer__col">
          <ul className="footer__links">
            {LINKS.map((l) => (
              <li key={l.url}>
                <Link href={l.url} className="link">{l.texto}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__contact">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/escudo.png" alt={`Escudo ${club.nombre}`} width={72} height={72} className="footer__crest" />
          <p>
            <strong>{club.nombre}</strong><br />
            {club.contacto.direccion}<br />
            {club.contacto.ciudad}
          </p>
          <p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link">
              WhatsApp {club.contacto.whatsappTexto}
            </a><br />
            <a href={`mailto:${club.contacto.email}`} className="link">{club.contacto.email}</a>
            {club.contacto.horario && <><br />{club.contacto.horario}</>}
          </p>
          {club.redes.length > 0 && <p className="footer__social">
            {club.redes.map((r, i) => (
              <span key={r.nombre}>
                {i > 0 && <span className="footer__sep">|</span>}
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">{r.nombre}</a>
              </span>
            ))}
          </p>}
        </div>
      </div>

      <div className="footer__legal wrap">
        <p>© {year} {club.nombre} · {club.barrio}, {club.pais} · Fundado en {club.fundacion}</p>
        <nav className="footer__legal-links" aria-label="Información legal">
          {legal.enlaces.map((e) => (
            <Link key={e.url} href={e.url} className="link">{e.texto}</Link>
          ))}
        </nav>
        <p className="footer__lema">“{club.lema}”</p>
        {club.credito && (
          <p className="footer__credit">
            {club.credito.texto}{" "}
            {club.credito.url ? (
              <a href={club.credito.url} target="_blank" rel="noopener noreferrer" className="link">
                <strong>{club.credito.nombre}</strong>
              </a>
            ) : (
              <strong>{club.credito.nombre}</strong>
            )}
          </p>
        )}
      </div>
    </footer>
  );
}
