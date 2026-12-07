// Acceso tipado a los JSON de src/data. Edita los JSON, no este archivo.
import clubData from "@/data/club.json";
import slidesData from "@/data/slides.json";
import partidosData from "@/data/partidos.json";
import tablaData from "@/data/tabla.json";
import jugadoresData from "@/data/jugadores.json";
import noticiasData from "@/data/noticias.json";
import patrocinadoresData from "@/data/patrocinadores.json";
import escuelaData from "@/data/escuela.json";
import sociosData from "@/data/socios.json";
import legalData from "@/data/legal.json";
import datosLegalesData from "@/data/datos-legales.json";
import logrosData from "@/data/logros.json";

export interface Enlace { texto: string; url: string }
export interface Club {
  nombre: string;
  nombreCorto: string;
  barrio: string;
  pais: string;
  fundacion: number;
  lema: string;
  descripcion: string;
  liga: string;
  /** Crédito de quien diseñó la web (pie de página). Deja "url" vacío si no hay web. */
  credito?: { texto: string; nombre: string; url?: string };
  historia: { texto: string; resaltado: string; boton: string };
  contacto: {
    whatsapp: string;
    whatsappTexto: string;
    mensajeWhatsapp: string;
    email: string;
    direccion: string;
    ciudad: string;
    horario: string;
  };
  redes: { nombre: string; url: string }[];
  menu: Enlace[];
  menuDesplegable: { titulo: string; enlaces: Enlace[] }[];
}
export interface Slide { titulo: string; texto: string; imagen?: string; botones: Enlace[] }
export interface Partido {
  fecha: string;
  competicion: string;
  jornada: string;
  local: string;
  visitante: string;
  golesLocal?: number | null;
  golesVisitante?: number | null;
  cancha: string;
  /** Un elemento por cada gol de nuestro club (dorsal del autor y, si hubo, de quien asistió). */
  goles?: { dorsal: number; asistencia?: number | null }[];
  /** Tarjetas de nuestros jugadores. */
  tarjetas?: { dorsal: number; tipo: "Amarilla" | "Roja" }[];
}
export interface FilaTabla { equipo: string; pj: number; pg: number; pe: number; pp: number; gf: number; gc: number }
export interface Tabla { liga: string; temporada: string; actualizado: string; equipos: FilaTabla[] }
/** posicion agrupa la plantilla (Portero, Defensa, Mediocampista, Delantero); puesto es el detalle que se muestra. */
export interface Jugador { dorsal: number; nombre: string; posicion: string; puesto?: string; edad?: number; imagen?: string }
export interface Noticia {
  slug: string;
  titulo: string;
  categoria: string;
  fecha: string;
  resumen: string;
  imagen?: string;
  cuerpo: string[];
}
export interface GrupoPatrocinadores { grupo: string; items: { nombre: string; logo?: string; url?: string }[] }
export interface Escuela {
  titulo: string;
  texto: string;
  imagen?: string;
  categorias: { nombre: string; edades: string; horario: string }[];
}
export interface TarjetaSocio { titulo: string; texto: string; boton: string; mensajeWhatsapp: string }

export const club = clubData as Club;
export const slides = slidesData as Slide[];
export const partidos = (partidosData as Partido[])
  .slice()
  .sort((a, b) => a.fecha.localeCompare(b.fecha));
export const tabla = tablaData as Tabla;
export const jugadores = (jugadoresData as Jugador[]).slice().sort((a, b) => a.dorsal - b.dorsal);
export const noticias = (noticiasData as Noticia[]).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
export const patrocinadores = patrocinadoresData as GrupoPatrocinadores[];
export const escuela = escuelaData as Escuela;
export const socios = sociosData as TarjetaSocio[];

/** Palmarés. tipo: "campeon" | "subcampeon" | "bronce" | "ascenso" | "participacion". */
export interface Logro {
  id: string;
  anio: number;
  torneo: string;
  categoria?: string;
  resultado: string;
  tipo: "campeon" | "subcampeon" | "bronce" | "ascenso" | "participacion";
  ascenso?: boolean;
  portada?: string;
  fotos: string[];
}
export const logros = (logrosData as Logro[]).slice().sort((a, b) => b.anio - a.anio);
export const totalTitulos = logros.filter((l) => l.tipo === "campeon").length;
export const totalAscensos = logros.filter((l) => l.ascenso || l.tipo === "ascenso").length;

export interface SeccionLegal { titulo: string; parrafos?: string[]; lista?: string[] }
export interface PaginaLegal { titulo: string; kicker: string; intro: string; secciones: SeccionLegal[] }
export interface Legal {
  responsable: { razonSocial: string; ruc: string; representante: string; direccion: string; emailDatos: string };
  actualizado: string;
  enlaces: Enlace[];
  consentimientoBoletin: string;
  avisoBoletin: string;
  avisoEscuela: string;
  paginas: Record<"privacidad" | "aviso-legal" | "cookies", PaginaLegal>;
}
const { actualizado: fechaLegal, ...responsable } = datosLegalesData;
export const legal = { ...legalData, responsable, actualizado: fechaLegal } as Legal;

/** Reemplaza {club}, {ruc}, {email}… en los textos de legal.json. */
export function textoLegal(s: string) {
  const r = legal.responsable;
  const v: Record<string, string> = {
    club: club.nombre,
    razonSocial: r.razonSocial,
    ruc: r.ruc,
    representante: r.representante,
    direccion: r.direccion,
    emailDatos: r.emailDatos || club.contacto.email,
    email: club.contacto.email,
    whatsapp: club.contacto.whatsappTexto,
    credito: club.credito?.nombre ?? "",
    actualizado: fechaLarga(legal.actualizado),
  };
  return s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
}

export const POSICIONES = ["Portero", "Defensa", "Mediocampista", "Delantero"] as const;

/** Un partido está jugado cuando tiene goles cargados en el JSON. */
export const jugado = (p: Partido) => p.golesLocal != null && p.golesVisitante != null;
export const esClub = (equipo: string) => equipo.trim().toLowerCase() === club.nombre.toLowerCase();

export const resultados = partidos.filter(jugado).reverse();

// ---- Estadísticas de jugadores: se calculan solas con los goles y tarjetas de cada partido ----
export interface Estadistica { jugador: Jugador; goles: number; asistencias: number; amarillas: number; rojas: number }
export const estadisticas: Estadistica[] = jugadores.map((j) => {
  const e = { jugador: j, goles: 0, asistencias: 0, amarillas: 0, rojas: 0 };
  for (const p of partidos.filter(jugado)) {
    for (const g of p.goles ?? []) {
      if (g.dorsal === j.dorsal) e.goles++;
      if (g.asistencia === j.dorsal) e.asistencias++;
    }
    for (const t of p.tarjetas ?? []) {
      if (t.dorsal !== j.dorsal) continue;
      if (t.tipo === "Roja") e.rojas++;
      else e.amarillas++;
    }
  }
  return e;
});
export const estadisticaDe = (dorsal: number) => estadisticas.find((e) => e.jugador.dorsal === dorsal);
/** Ranking por un dato (sin ceros); en empate, menos dorsal primero. */
export const ranking = (dato: "goles" | "asistencias" | "amarillas" | "rojas") =>
  estadisticas.filter((e) => e[dato] > 0).sort((a, b) => b[dato] - a[dato] || a.jugador.dorsal - b.jugador.dorsal);
/** Nombres de los goleadores de un partido: «Danilo Jaguaco (2), Leonardo Jaguaco». */
export function goleadoresPartido(p: Partido) {
  const cuenta = new Map<number, number>();
  for (const g of p.goles ?? []) cuenta.set(g.dorsal, (cuenta.get(g.dorsal) ?? 0) + 1);
  return [...cuenta].map(([d, n]) => {
    const nombre = jugadores.find((j) => j.dorsal === d)?.nombre ?? `#${d}`;
    return n > 1 ? `${nombre} (${n})` : nombre;
  }).join(", ");
}
export const proximos = partidos.filter((p) => !jugado(p));

export function waLink(mensaje = club.contacto.mensajeWhatsapp) {
  return `https://wa.me/${club.contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

// Fechas en hora de Ecuador (UTC-5, sin horario de verano). Formato propio para que
// el HTML generado y el navegador muestren exactamente lo mismo.
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const pad = (n: number) => String(n).padStart(2, "0");
function ec(iso: string) {
  // Las fechas sin hora ("2026-11-29") se toman como mediodía para no cambiar de día.
  const ms = Date.parse(iso.length <= 10 ? `${iso}T12:00:00-05:00` : iso);
  return new Date(ms - 5 * 3600 * 1000);
}
export function fechaLarga(iso: string) {
  const d = ec(iso);
  return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}
export function fechaCorta(iso: string) {
  const d = ec(iso);
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}`;
}
export function hora(iso: string) {
  const d = ec(iso);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}
export function diaHora(iso: string) {
  return `${DIAS[ec(iso).getUTCDay()].slice(0, 3).toUpperCase()}, ${hora(iso)}`;
}
export function fechaPartido(iso: string) {
  const d = ec(iso);
  return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} · ${hora(iso)}`;
}

export function iniciales(equipo: string) {
  return equipo
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function tablaOrdenada() {
  return tabla.equipos
    .map((e) => ({ ...e, pts: e.pg * 3 + e.pe, dg: e.gf - e.gc }))
    .sort((a, b) => b.pts - a.pts || b.dg - a.dg || b.gf - a.gf);
}

// ---- Secciones que aparecen solo si tienen datos reales ----
export const hayPartidos = partidos.length > 0;
export const hayTabla = tabla.equipos.length > 0;
export const hayNoticias = noticias.length > 0;
export const hayEscuela = escuela.categorias.length > 0;
export const hayEstadisticas = estadisticas.some((e) => e.goles + e.asistencias + e.amarillas + e.rojas > 0);
export const hayPatrocinadores = patrocinadores.some((g) => g.items.length > 0);

/** false si el enlace lleva a una sección que hoy no tiene datos (así no hay enlaces a páginas vacías). */
export function enlaceActivo(url: string) {
  const u = url.replace(/(?<=.)\/(?=#|$)/, ""); // "/noticias/" → "/noticias", "/#escuela" se queda igual
  if (u.startsWith("/noticias")) return hayNoticias;
  if (u === "/calendario#clasificacion" || u === "/#clasificacion") return hayTabla;
  if (u.startsWith("/calendario")) return hayPartidos || hayTabla;
  if (u === "/#proximo-partido") return proximos.length > 0;
  if (u === "/plantilla#estadisticas") return hayEstadisticas;
  if (u === "/#escuela") return hayEscuela;
  if (u === "/#patrocinadores") return hayPatrocinadores;
  return true;
}
export const enlacesActivos = <T extends { url: string }>(lista: T[]) => lista.filter((e) => enlaceActivo(e.url));
