import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { noticias, fechaLarga } from "@/lib/club";
import { NewsCard } from "@/components/club/News";

export const dynamicParams = false;

// Con output: "export" Next exige al menos una página. Si aún no hay noticias,
// se genera solo /noticias/proximamente con un aviso.
const SIN_NOTICIAS = "proximamente";

export function generateStaticParams() {
  return noticias.length ? noticias.map((n) => ({ slug: n.slug })) : [{ slug: SIN_NOTICIAS }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) return { title: "Noticias", robots: { index: false } };
  return {
    title: n.titulo,
    description: n.resumen,
    openGraph: { title: n.titulo, description: n.resumen, images: n.imagen ? [n.imagen] : undefined },
  };
}

export default async function NoticiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n && slug === SIN_NOTICIAS) {
    return (
      <section className="section">
        <p className="vacio">Pronto publicaremos las noticias del club.</p>
        <p><Link href="/" className="btn-pill">Volver al inicio</Link></p>
      </section>
    );
  }
  if (!n) notFound();
  const otras = noticias.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <article className="article">
        <div className="article__head wrap">
          <Link href="/noticias" className="btn-circle-link">
            <span className="btn-circle"><ArrowLeft /></span> Todas las noticias
          </Link>
          <p className="article__cat">{n.categoria} · {fechaLarga(n.fecha)}</p>
          <h1 className="article__title wide">{n.titulo}</h1>
          <p className="article__lead">{n.resumen}</p>
        </div>
        <div className="article__img ph">
          {n.imagen && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={n.imagen} alt={n.titulo} />
          )}
        </div>
        <div className="article__body wrap">
          {n.cuerpo.map((p, k) => <p key={k}>{p}</p>)}
        </div>
      </article>
      {otras.length > 0 && (
        <section className="section news">
          <h2 className="sec-title">Más noticias</h2>
          <div className="news__all">
            {otras.map((x) => <NewsCard key={x.slug} n={x} />)}
          </div>
        </section>
      )}
    </>
  );
}
