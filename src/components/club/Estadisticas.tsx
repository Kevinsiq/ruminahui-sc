import { ranking, estadisticas, type Estadistica } from "@/lib/club";

/** Tarjeta de ranking: líder destacado con foto y el resto en lista. */
function Ranking({ titulo, lista, valor, unidad }: {
  titulo: string;
  lista: Estadistica[];
  valor: (e: Estadistica) => number;
  unidad: [string, string];
}) {
  const [lider, ...resto] = lista;
  return (
    <article className="stat-card">
      <h3 className="stat-card__title">{titulo}</h3>
      {lider ? (
        <>
          <div className="stat-card__lider">
            <div className="stat-card__foto ph">
              {lider.jugador.imagen && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={lider.jugador.imagen} alt={lider.jugador.nombre} loading="lazy" />
              )}
            </div>
            <div>
              <p className="stat-card__num wide">{valor(lider)}</p>
              <p className="stat-card__unidad">{valor(lider) === 1 ? unidad[0] : unidad[1]}</p>
              <p className="stat-card__nombre">{lider.jugador.nombre}</p>
              <p className="stat-card__dorsal">#{lider.jugador.dorsal} · {lider.jugador.puesto || lider.jugador.posicion}</p>
            </div>
          </div>
          {resto.length > 0 && (
            <ol className="stat-card__lista" start={2}>
              {resto.slice(0, 4).map((e) => (
                <li key={e.jugador.dorsal}>
                  <span className="stat-card__d">{e.jugador.dorsal}</span>
                  <span className="stat-card__n">{e.jugador.nombre}</span>
                  <strong>{valor(e)}</strong>
                </li>
              ))}
            </ol>
          )}
        </>
      ) : (
        <p className="stat-card__vacio">Aún sin datos.</p>
      )}
    </article>
  );
}

export function EstadisticasSection() {
  const conDatos = estadisticas
    .filter((e) => e.goles + e.asistencias + e.amarillas + e.rojas > 0)
    .sort((a, b) => b.goles - a.goles || b.asistencias - a.asistencias || a.jugador.dorsal - b.jugador.dorsal);
  const tarjetas = estadisticas
    .filter((e) => e.amarillas + e.rojas > 0)
    .sort((a, b) => b.rojas - a.rojas || b.amarillas - a.amarillas || a.jugador.dorsal - b.jugador.dorsal);

  return (
    <section className="section stats" id="estadisticas">
      <h2 className="sec-title">Estadísticas</h2>
      <div className="stats__grid">
        <Ranking titulo="Goleadores" lista={ranking("goles")} valor={(e) => e.goles} unidad={["gol", "goles"]} />
        <Ranking titulo="Asistencias" lista={ranking("asistencias")} valor={(e) => e.asistencias} unidad={["asistencia", "asistencias"]} />
        <Ranking
          titulo="Tarjetas"
          lista={tarjetas}
          valor={(e) => e.amarillas + e.rojas}
          unidad={["tarjeta", "tarjetas"]}
        />
      </div>

      <div className="tabla-wrap stats__tabla">
        <table className="tabla tabla--light">
          <thead>
            <tr>
              <th>#</th>
              <th>Jugador</th>
              <th title="Goles">G</th>
              <th title="Asistencias">A</th>
              <th title="Tarjetas amarillas"><span className="tarj tarj--a" aria-label="Amarillas" /></th>
              <th title="Tarjetas rojas"><span className="tarj tarj--r" aria-label="Rojas" /></th>
            </tr>
          </thead>
          <tbody>
            {conDatos.map((e) => (
              <tr key={e.jugador.dorsal}>
                <td>{e.jugador.dorsal}</td>
                <td>{e.jugador.nombre}</td>
                <td><strong>{e.goles}</strong></td>
                <td>{e.asistencias}</td>
                <td>{e.amarillas}</td>
                <td>{e.rojas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
