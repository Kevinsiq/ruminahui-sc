import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type Noticia, fechaLarga } from "@/lib/club";

export function NewsCard({ n, big = false }: { n: Noticia; big?: boolean }) {
  return (
    <article className={`ncard zoom${big ? " ncard--big" : ""}`}>
      <Link href={`/noticias/${n.slug}`} className="ncard__img ph" aria-label={n.titulo}>
        {n.imagen && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={n.imagen} alt={n.titulo} loading="lazy" />
        )}
      </Link>
      <p className="ncard__cat">{n.categoria}</p>
      <h3 className="ncard__title">
        <Link href={`/noticias/${n.slug}`} className="link">{n.titulo}</Link>
      </h3>
      <p className="ncard__date">{fechaLarga(n.fecha)}</p>
    </article>
  );
}

/** "Actualidad" de la portada: grid de 2 columnas; la primera noticia ocupa la izquierda. */
export function NewsSection({ noticias }: { noticias: Noticia[] }) {
  const [first, ...rest] = noticias.slice(0, 3);
  if (!first) return null;
  return (
    <section className="section news" id="noticias">
      <div className="sec-head">
        <h2 className="sec-title">Actualidad</h2>
        <Link href="/noticias" className="btn-circle-link">
          Ver todas las noticias <span className="btn-circle"><ArrowRight /></span>
        </Link>
      </div>
      <div className="news__grid">
        <NewsCard n={first} big />
        <div className="news__side">
          {rest.map((n) => <NewsCard key={n.slug} n={n} />)}
        </div>
      </div>
    </section>
  );
}
