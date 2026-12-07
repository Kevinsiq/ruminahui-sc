import type { Metadata } from "next";
import { noticias } from "@/lib/club";
import { PageHero } from "@/components/club/Sections";
import { NewsCard } from "@/components/club/News";

export const metadata: Metadata = {
  title: "Noticias",
  description: "Noticias del Rumiñahui S.C.: primer equipo, escuela de fútbol y barrio El Pedregal.",
};

export default function NoticiasPage() {
  const [first, ...rest] = noticias;
  return (
    <>
      <PageHero kicker="Actualidad" title="Noticias" />
      {!first && (
        <section className="section">
          <p className="vacio">Pronto publicaremos las noticias del club.</p>
        </section>
      )}
      {first && <section className="section news">
        {first && (
          <div className="news__lead">
            <NewsCard n={first} big />
          </div>
        )}
        <div className="news__all">
          {rest.map((n) => <NewsCard key={n.slug} n={n} />)}
        </div>
      </section>}
    </>
  );
}
