import { esClub, iniciales } from "@/lib/club";

/** Escudo del club o, para los rivales, un círculo con sus iniciales. */
export function TeamBadge({ equipo, size = 44 }: { equipo: string; size?: number }) {
  if (esClub(equipo)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/escudo.png" alt={equipo} width={size} height={size} className="badge badge--club" />
    );
  }
  return (
    <span className="badge badge--rival" style={{ width: size, height: size, fontSize: size * 0.34 }} title={equipo} aria-label={equipo}>
      {iniciales(equipo)}
    </span>
  );
}
