# Rumiñahui S.C. — web oficial

Web del club de fútbol barrial **Rumiñahui S.C.** (barrio El Pedregal, Ecuador, fundado en 1989). Lema: *“Garra de guerrero”*.

Hecha con Next.js 16 y exportada como **sitio estático** (carpeta `out/`), lista para publicar gratis en Cloudflare Pages.
**Todo el contenido está en archivos JSON dentro de `src/data/`**: para actualizar la web no hace falta tocar componentes.

**Web publicada:** https://ruminahui-sc.pages.dev/

> 📘 **¿Vas a mantener la web? Lee la [Guía de uso (GUIA.md)](GUIA.md):** cómo editar cada parte paso a paso desde GitHub, fotos, errores, quitar o añadir apartados y páginas.

Desarrollada por **KObalytics**.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Portada: slider, tira de partidos, próximo partido con cuenta regresiva, noticias, clasificación, escuela de fútbol, historia, jugador destacado, socios, patrocinadores, boletín y contacto |
| `/plantilla` | Jugadores agrupados por posición |
| `/calendario` | Próximo partido, próximos partidos, resultados y tabla de la Liga Cantonal de Mejía |
| `/noticias` | Todas las noticias; cada una tiene su página en `/noticias/<slug>` |

## Cómo editar el contenido

Edita el JSON, guarda y publica (ver más abajo). Respeta las comillas y las comas: si un JSON queda mal escrito, `npm run build` falla y te dice en qué archivo está el error.

### `src/data/club.json` — datos del club y contacto
- `nombre`, `barrio`, `fundacion`, `lema`, `descripcion` (se usa también en Google), `liga`.
- `historia`: el texto grande de la portada; `resaltado` es la frase que sale con fondo rojo.
- `contacto.whatsapp`: número **con código de país y sin `+` ni espacios** (ej. `593991234567`). `whatsappTexto` es cómo se muestra. `mensajeWhatsapp` es el mensaje que se escribe solo al abrir WhatsApp.
- `contacto.email`, `direccion`, `ciudad`, `horario`.
- `redes`: lista de `{ "nombre", "url" }` (Facebook, Instagram…). Borra las que no uses.
- `menu`: enlaces de la barra roja. `menuDesplegable`: tarjetas del menú ☰.

### `src/data/slides.json` — slider de la portada
Cada slide: `titulo`, `texto`, `imagen` (ruta en `public/`, ej. `/fotos/hero-1.jpg`) y `botones` (`texto` + `url`). Puedes poner los slides que quieras.

### `src/data/partidos.json` — calendario y resultados
```json
{ "fecha": "2026-12-06T10:00:00-05:00", "competicion": "Liga barrial", "jornada": "Fecha 12",
  "local": "Rumiñahui S.C.", "visitante": "Deportivo Los Andes",
  "golesLocal": null, "golesVisitante": null, "cancha": "Cancha El Pedregal" }
```
- `fecha`: año-mes-día, `T`, hora, y siempre `-05:00` (hora de Ecuador).
- Partido **por jugar**: `golesLocal` y `golesVisitante` en `null`. Sale en “Próximo partido” con cuenta regresiva.
- Partido **jugado**: pon los goles (ej. `3` y `1`) y pasa a “Resultados”.
- Escribe el nombre del club exactamente `Rumiñahui S.C.` para que salga el escudo. Los rivales salen con un círculo y sus iniciales.

### `src/data/tabla.json` — clasificación de la Liga Cantonal de Mejía
`liga`, `temporada`, `actualizado` (fecha `AAAA-MM-DD`) y `equipos` con `pj`, `pg`, `pe`, `pp`, `gf` y `gc`. **Los puntos, la diferencia de goles y el orden se calculan solos.**

### `src/data/jugadores.json` — plantilla
`dorsal`, `nombre`, `posicion` (`Portero`, `Defensa`, `Mediocampista` o `Delantero`), `edad` (opcional) e `imagen` (opcional). Si `imagen` va vacío (`""`), sale una tarjeta con los colores y el escudo del club.

### `src/data/noticias.json` — noticias
`slug` (lo que va en la dirección: minúsculas, sin tildes y con guiones; ej. `triunfo-en-casa`), `titulo`, `categoria`, `fecha` (`AAAA-MM-DD`), `resumen`, `imagen` (opcional) y `cuerpo` (lista de párrafos). Se ordenan solas de la más nueva a la más vieja; las 3 más recientes salen en la portada.

### `src/data/patrocinadores.json` — patrocinadores del barrio
Grupos (`grupo`) con `items`: `nombre`, `logo` (opcional, ej. `/patrocinadores/ferreteria.png`) y `url` (opcional). Sin logo se muestra el nombre en una tarjeta.

### `src/data/escuela.json` — escuela de fútbol
`titulo`, `texto`, `imagen` del banner y `categorias` (`nombre`, `edades`, `horario`).

### `src/data/socios.json` — tarjetas “Hazte socio” y “Escríbenos”
`titulo`, `texto`, `boton` y `mensajeWhatsapp` (el mensaje que se abre en WhatsApp).

## Fotos

Las fotos de ejemplo están en `public/fotos/` (degradado rojo y azul marino con el escudo). Para cambiarlas, **reemplaza el archivo manteniendo el mismo nombre**, o pon uno nuevo y cambia la ruta en el JSON:

| Archivo | Dónde sale | Tamaño recomendado |
|---|---|---|
| `public/fotos/hero-1.jpg` … `hero-3.jpg` | Slider de la portada | 1920 × 800 |
| `public/fotos/noticia-1.jpg` … `noticia-4.jpg` | Noticias | 1200 × 800 |
| `public/fotos/escuela-1.jpg` | Banner de la escuela | 1600 × 700 |
| Fotos de jugadores (ej. `public/fotos/jugadores/10.jpg`) | Plantilla y jugador destacado | 600 × 800 (vertical) |

El escudo es `public/escudo.png` (fondo transparente). El favicon está en `src/app/icon.png` y `src/app/apple-icon.png`.

## Colores y estilos

Todo el diseño es CSS puro con variables, al inicio de `src/app/globals.css`:
`--rojo: #d91e36` (principal), `--marino: #0c1f42` (secundario), fondos blancos y `color-scheme: light` para que no cambie con el modo oscuro del celular.
Los estilos de cada sección están en `src/app/club.css`. Tipografía: **Roboto Flex** (Google Fonts, se descarga sola al compilar).

## Uso local

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000 mientras editas
npm run build      # genera la web estática en out/
npm run preview    # sirve out/ para verla tal cual se publicará
```

> **Windows:** si `npm run build` falla con *“path length … exceeds max length”*, mueve la carpeta del proyecto a una ruta corta (por ejemplo `C:\web\ruminahui-sc`).

## Publicar en Cloudflare Pages (gratis)

1. Sube este repo a GitHub.
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elige el repo.
3. Configuración de build:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - Variable de entorno: `NODE_VERSION` = `20` (o superior)
4. **Save and Deploy.** Cada vez que edites un JSON y hagas push a GitHub, Cloudflare vuelve a publicar la web sola.

Si usas un dominio propio, cámbialo también en `metadataBase` dentro de `src/app/layout.tsx` (sirve para las vistas previas al compartir en WhatsApp o Facebook).

## Estructura

```
src/data/            ← contenido editable (JSON)
src/app/             ← páginas (/, /plantilla, /calendario, /noticias) y estilos
src/components/club/ ← componentes (cabecera, slider, partidos, tabla…)
src/lib/club.ts      ← lectura de los JSON y cálculos (tabla, fechas, WhatsApp)
public/              ← escudo y fotos
scripts/fix-export.mjs ← ajuste post-build de la exportación estática
docs/research/       ← inventario de medidas del diseño de referencia
```

El diseño se basó en la estructura, la maquetación y las medidas de un sitio de club profesional (ver `docs/research/referencia.md`). No se usó ninguna imagen, logo, ícono, fuente ni texto de ese sitio.

---

Desarrollo: **KObalytics** · Cliente: Rumiñahui S.C., El Pedregal, Ecuador.
