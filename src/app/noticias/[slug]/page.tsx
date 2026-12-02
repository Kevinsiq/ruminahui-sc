import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { noticias, fechaLarga } from "@/lib/club";
import { NewsCard } from "@/components/club/News";

export const dynamicParams = false;

export function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) return {};
  return {
    title: n.titulo,
    description: n.resumen,
    openGraph: { title: n.titulo, description: n.resumen, images: n.imagen ? [n.imagen] : undefined },
  };
}

export default async function NoticiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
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
