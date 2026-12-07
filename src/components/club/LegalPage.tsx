import Link from "next/link";
import { legal, textoLegal, type PaginaLegal } from "@/lib/club";
import { PageHero } from "./Sections";

const PENDIENTE = "[Por completar";

/** Resalta los campos que el club aún no ha completado en datos-legales.json. */
function Texto({ s }: { s: string }) {
  const t = textoLegal(s);
  const partes = t.split(/(\[Por completar[^\]]*\])/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith(PENDIENTE) ? <mark key={i} className="legal__pendiente">{p}</mark> : p,
      )}
    </>
  );
}

export function LegalPage({ pagina }: { pagina: PaginaLegal }) {
  return (
    <>
      <PageHero kicker={pagina.kicker} title={pagina.titulo} />
      <article className="section legal">
        <p className="legal__intro"><Texto s={pagina.intro} /></p>
        {pagina.secciones.map((sec) => (
          <section key={sec.titulo} className="legal__sec">
            <h2 className="legal__h">{sec.titulo}</h2>
            {sec.parrafos?.slice(0, sec.lista ? 1 : undefined).map((p) => <p key={p}><Texto s={p} /></p>)}
            {sec.lista && (
              <ul>
                {/* Un dato que el club aún no ha completado (RUC, dirección…) no se publica. */}
                {sec.lista
                  .filter((l) => !textoLegal(l).includes(PENDIENTE))
                  .map((l) => <li key={l}><Texto s={l} /></li>)}
              </ul>
            )}
            {sec.lista && sec.parrafos?.slice(1).map((p) => <p key={p}><Texto s={p} /></p>)}
          </section>
        ))}
        <nav className="legal__nav" aria-label="Páginas legales">
          {legal.enlaces.map((e) => (
            <Link key={e.url} href={e.url} className="btn-pill">{e.texto}</Link>
          ))}
        </nav>
      </article>
    </>
  );
}
