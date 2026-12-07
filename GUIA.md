# Guía de la web de Rumiñahui S.C.

Manual para mantener la web **https://ruminahuisc.com/** sin depender de nadie.
Elaborada por **Kobalytics**.

---

## Índice

1. [Cómo funciona la web](#1-cómo-funciona-la-web)
2. [Primeros pasos obligatorios](#2-primeros-pasos-obligatorios)
3. [Cómo editar un archivo en GitHub](#3-cómo-editar-un-archivo-en-github)
4. [Qué archivo cambia cada parte de la web](#4-qué-archivo-cambia-cada-parte-de-la-web)
5. [Tareas del día a día](#5-tareas-del-día-a-día)
6. [Fotos y logos](#6-fotos-y-logos)
7. [Reglas para no romper un JSON](#7-reglas-para-no-romper-un-json)
8. [Si algo sale mal](#8-si-algo-sale-mal)
9. [Quitar o mover apartados de la portada](#9-quitar-o-mover-apartados-de-la-portada)
10. [Añadir una página nueva](#10-añadir-una-página-nueva)
11. [Añadir un apartado nuevo a la portada](#11-añadir-un-apartado-nuevo-a-la-portada)
12. [Colores, letra y estilos](#12-colores-letra-y-estilos)
13. [Dominio propio](#13-dominio-propio)
14. [Trabajar desde tu computadora (opcional)](#14-trabajar-desde-tu-computadora-opcional)
15. [Páginas legales y protección de datos](#15-páginas-legales-y-protección-de-datos)
16. [Panel de edición (/admin)](#16-panel-de-edición-admin)

---

## 1. Cómo funciona la web

```
Tú editas en GitHub  ──►  GitHub guarda el cambio  ──►  Cloudflare publica la web (1–2 min)
```

- **GitHub** (https://github.com/Kevinsiq/ruminahui-sc) guarda todos los archivos de la web.
- **Cloudflare Pages** vuelve a publicar la web sola cada vez que guardas un cambio en GitHub. No tienes que entrar a Cloudflare para nada del día a día.
- **El contenido** (partidos, jugadores, noticias…) está en archivos `.json` dentro de la carpeta `src/data/`. Son archivos de texto con un formato simple.
- **El diseño** (cómo se ve) está en el código. Para el día a día no hace falta tocarlo.

> Regla de oro: **contenido = JSON** (lo editas tú) · **estructura = código** (con cuidado, o pídelo a Kobalytics).

---

## 2. Primeros pasos obligatorios

La web se publicó con **datos de ejemplo**. Antes de compartirla, cambia esto:

- [x] **Número de WhatsApp** en `src/data/club.json`: `593984091308` (código de país 593 sin el 0 inicial).
- [ ] **Correo, dirección y horario** en `src/data/club.json`.
- [ ] **Redes sociales** en `src/data/club.json`. Pon los enlaces reales y borra las que no tengan.
- [ ] **Jugadores** en `src/data/jugadores.json`.
- [ ] **Partidos** en `src/data/partidos.json`. Los rivales actuales son inventados.
- [ ] **Tabla de posiciones** en `src/data/tabla.json`.
- [ ] **Noticias** en `src/data/noticias.json`.
- [ ] **Patrocinadores** en `src/data/patrocinadores.json`.
- [ ] **Escuela de fútbol** (categorías y horarios) en `src/data/escuela.json`.
- [ ] **Fotos reales** en `public/fotos/` (ver sección 6).

---

## 3. Cómo editar un archivo en GitHub

1. Entra a https://github.com/Kevinsiq/ruminahui-sc e inicia sesión.
2. Abre la carpeta **`src`**, luego **`data`**, y haz clic en el archivo (por ejemplo `partidos.json`).
3. Pulsa el **lápiz ✏️** arriba a la derecha.
4. Cambia el texto.
5. Pulsa el botón verde **Commit changes…**. En la ventana, escribe una descripción corta (por ejemplo "Resultado fecha 12") y pulsa **Commit changes**.
6. Espera **1 a 2 minutos** y recarga la web. Si no ves el cambio, recarga con `Ctrl + F5`.

También funciona desde el celular, en el navegador (no hace falta la app de GitHub).

---

## 4. Qué archivo cambia cada parte de la web

Todos están en `src/data/`.

| Parte de la web | Archivo | Qué contiene |
|---|---|---|
| Datos del club, WhatsApp, correo, redes, menú | `club.json` | nombre, barrio, lema, contacto, redes, enlaces del menú |
| Slider grande de la portada | `slides.json` | título, texto, foto y botones de cada slide |
| Tira de partidos, próximo partido, calendario | `partidos.json` | todos los partidos, jugados y por jugar |
| Tabla de posiciones | `tabla.json` | partidos jugados, ganados, empatados, perdidos y goles de cada equipo |
| Plantilla y jugador destacado | `jugadores.json` | dorsal, nombre, posición, edad y foto |
| Noticias | `noticias.json` | título, fecha, resumen, foto y texto |
| Patrocinadores | `patrocinadores.json` | grupos, nombres, logos y enlaces |
| Escuela de fútbol | `escuela.json` | texto, foto del banner y categorías con horarios |
| Tarjetas "Hazte socio" y "Escríbenos" | `socios.json` | título, texto, botón y mensaje de WhatsApp |
| Palmarés (portada y página /palmares) | `logros.json` | año, torneo, categoría, resultado, tipo (`campeon`, `subcampeon`, `bronce`, `ascenso`, `participacion`), foto de portada y lista de fotos en `public/fotos/palmares/<id>/` |
| Privacidad, aviso legal, cookies y textos de consentimiento | `legal.json` | datos del responsable (razón social, RUC, representante, dirección), textos de las 3 páginas legales y avisos del boletín y la escuela |

### `club.json` — campos importantes

```json
"contacto": {
  "whatsapp": "593987654321",
  "whatsappTexto": "+593 98 765 4321",
  "mensajeWhatsapp": "Hola Rumiñahui S.C., quiero más información.",
  "email": "contacto@ruminahuisc.com",
  ...
}
```

- `whatsapp`: **código de país + número, sin `+`, sin espacios y sin el 0 inicial**. Ecuador: `593` + `987654321`.
- `whatsappTexto`: cómo se muestra el número en la web (aquí sí puedes usar espacios y `+`).
- `mensajeWhatsapp`: el mensaje que se escribe solo cuando alguien pulsa el botón de WhatsApp.
- `historia.texto` y `historia.resaltado`: el texto grande de la portada. `resaltado` es la frase que sale con fondo rojo.
- `menu`: los enlaces de la barra roja. `menuDesplegable`: las tarjetas que se abren con el botón ☰.
- `credito`: el texto "Diseño y desarrollo web: Kobalytics" del pie de página. Si pones una dirección en `url` (por ejemplo `"https://kobalytics.com"`), el nombre se vuelve un enlace.

---

> **Secciones que se encienden solas.** Partidos, clasificación, noticias, patrocinadores y escuela de fútbol
> están vacíos a propósito para no mostrar datos inventados. En cuanto pongas datos reales en su JSON, la sección
> aparece sola en la portada, en el menú y en el pie. El formato de cada archivo está en `docs/ejemplos/`.
> Lo mismo pasa con las redes sociales (`redes` en `club.json`) y el horario (`horario`).

## 5. Tareas del día a día

### Cargar el resultado de un partido

En `partidos.json`, busca el partido y cambia los `null` por los goles:

```json
"golesLocal": null, "golesVisitante": null
```
pasa a
```json
"golesLocal": 2, "golesVisitante": 1
```

El partido pasa solo a **Resultados** y la cuenta regresiva salta al siguiente partido.

### Cargar goleadores, asistencias y tarjetas (estadísticas)

En el panel (/admin → Partidos), abre el partido ya jugado y usa:

- **Goles de Rumiñahui:** agrega **un gol por cada gol nuestro**, con el dorsal de quien lo marcó y, si hubo, el dorsal de quien dio la asistencia. Si el 7 hizo dos goles, agrega dos goles con el dorsal 7.
- **Tarjetas de Rumiñahui:** una por cada tarjeta, con el dorsal y si fue amarilla o roja.

En el archivo `partidos.json` se ve así:

```json
"goles": [{ "dorsal": 7, "asistencia": 11 }, { "dorsal": 7 }],
"tarjetas": [{ "dorsal": 3, "tipo": "Amarilla" }]
```

La web suma todo sola: en **/plantilla#estadisticas** aparecen goleadores, asistencias, tarjetas y una tabla por jugador; cada tarjeta de jugador muestra sus goles y en **Calendario** se ven los goleadores de cada partido. La sección y su enlace en el menú aparecen solos con el primer dato cargado. Los dorsales deben coincidir con los de la plantilla. Al empezar una temporada nueva, borra (o guarda aparte) los partidos de la anterior para que las estadísticas empiecen de cero.

### Añadir un partido nuevo

Copia un bloque completo, desde `{` hasta `},`, pégalo debajo y cámbialo:

```json
{ "fecha": "2027-01-17T10:00:00-05:00", "competicion": "Liga barrial", "jornada": "Fecha 15",
  "local": "Rumiñahui S.C.", "visitante": "Club Cóndores",
  "golesLocal": null, "golesVisitante": null, "cancha": "Cancha El Pedregal" },
```

- **Fecha:** `AAAA-MM-DD`, luego `T`, luego la hora `HH:MM:00`, y siempre `-05:00` al final (hora de Ecuador). Ejemplo para el 17 de enero de 2027 a las 3 de la tarde: `"2027-01-17T15:00:00-05:00"`.
- Escribe el nombre del club **exactamente** `Rumiñahui S.C.` para que salga el escudo.
- El orden no importa: la web los ordena por fecha.

### Actualizar la tabla

En `tabla.json`, cambia los números de cada equipo y la fecha de `actualizado`:

```json
{ "equipo": "Rumiñahui S.C.", "pj": 12, "pg": 8, "pe": 3, "pp": 1, "gf": 25, "gc": 9 },
```

`pj` = jugados, `pg` = ganados, `pe` = empatados, `pp` = perdidos, `gf` = goles a favor, `gc` = goles en contra.
**Los puntos, la diferencia de goles y el orden de la tabla se calculan solos.**

### Publicar una noticia

En `noticias.json`, copia un bloque y cámbialo:

```json
{
  "slug": "gran-victoria-ante-los-andes",
  "titulo": "Gran victoria ante Deportivo Los Andes",
  "categoria": "Primer equipo",
  "fecha": "2026-12-06",
  "resumen": "Una frase que resume la noticia.",
  "imagen": "/fotos/noticia-5.jpg",
  "cuerpo": [
    "Primer párrafo.",
    "Segundo párrafo."
  ]
},
```

- `slug` es lo que aparece en la dirección (`/noticias/gran-victoria-ante-los-andes`): minúsculas, sin tildes, sin ñ y con guiones en lugar de espacios. **No puede repetirse.**
- Las noticias se ordenan solas por fecha; las 3 más nuevas salen en la portada.
- Si no tienes foto, deja `"imagen": ""` y sale una imagen con los colores del club.

### Añadir o quitar un jugador

En `jugadores.json`:

```json
{ "dorsal": 10, "nombre": "Bryan Lema", "posicion": "Mediocampista", "edad": 23, "imagen": "" },
```

La `posicion` debe ser una de estas: `Portero`, `Defensa`, `Mediocampista` o `Delantero`. Para quitar a un jugador, borra su línea completa.

### Cambiar los slides de la portada

En `slides.json`, cada slide tiene `titulo`, `texto`, `imagen` y `botones`. Cada botón tiene `texto` y `url`, por ejemplo `"/calendario"`, `"/plantilla"` o `"/#proximo-partido"`. Puedes tener 1, 2, 3 o más slides.

---

## 6. Fotos y logos

### Reemplazar una foto de ejemplo (lo más fácil)

1. En GitHub entra a `public` → `fotos`.
2. Pulsa **Add file → Upload files**.
3. Sube tu foto **con el mismo nombre** que la que quieres cambiar (por ejemplo `hero-1.jpg`) y pulsa **Commit changes**.

| Archivo | Dónde sale | Formato recomendado |
|---|---|---|
| `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` | Slider de la portada | horizontal, 1920 × 800 |
| `noticia-1.jpg` … `noticia-4.jpg` | Noticias | horizontal, 1200 × 800 |
| `escuela-1.jpg` | Banner de la escuela | horizontal, 1600 × 700 |

### Foto nueva con otro nombre

Súbela a `public/fotos/` y escribe su ruta en el JSON **empezando con `/fotos/`**. Ejemplo: `"imagen": "/fotos/jugador-10.jpg"`.

### Logos de patrocinadores

Súbelos a `public/fotos/` (mejor PNG con fondo transparente) y ponlos en `patrocinadores.json`:

```json
{ "nombre": "Ferretería El Pedregal", "logo": "/fotos/ferreteria.png", "url": "https://wa.me/593..." }
```

### Consejos

- Usa **JPG** para fotos y **PNG** para logos.
- Cada foto debería pesar **menos de 500 KB** para que la web cargue rápido con datos móviles. Puedes reducirlas gratis en https://squoosh.app.
- Los nombres de archivo: minúsculas, sin espacios ni tildes (`jugador-10.jpg`, no `Jugador 10.JPG`).
- El escudo es `public/escudo.png`. Si lo cambias, usa PNG con fondo transparente y cuadrado.

---

## 7. Reglas para no romper un JSON

Un JSON es muy estricto. Estas son las reglas:

1. Los textos van **entre comillas dobles**: `"Rumiñahui S.C."`. Las comillas simples `'` no sirven.
2. Entre un elemento y el siguiente va **una coma**. **Después del último elemento no va coma.**
   ```json
   [
     { "nombre": "A" },
     { "nombre": "B" }      ← sin coma: es el último
   ]
   ```
3. Los números y `null` van **sin comillas**: `"golesLocal": 2`, no `"golesLocal": "2"`.
4. Cada `{` se cierra con `}` y cada `[` con `]`.
5. Si un texto lleva comillas dobles dentro, escríbelas así: `\"`.

**Truco:** antes de guardar, pega el contenido en https://jsonlint.com y pulsa *Validate JSON*. Si dice *Valid JSON*, está bien.

---

## 8. Si algo sale mal

### La web no cambió

- Espera 2 minutos y recarga con `Ctrl + F5`.
- Revisa en Cloudflare: **Workers & Pages → ruminahui-sc → Deployments**.
  - ✅ Verde: se publicó bien.
  - ❌ Rojo: falló. **La web sigue mostrando la versión anterior; no se rompe.** Abre el despliegue fallido y mira el error. Casi siempre es una coma o una comilla en un JSON (sección 7).

### Deshacer un cambio

1. En GitHub, abre el archivo y pulsa **History** (arriba a la derecha).
2. Abre el cambio anterior al error y pulsa **View file** (o los tres puntos `…` → *View file*).
3. Copia el contenido, vuelve al archivo actual, pulsa ✏️, pega y guarda con **Commit changes**.

---

## 9. Quitar o mover apartados de la portada

> Esto ya es **código**. Hazlo con calma y revisa la web después. Si falla, la web publicada no se rompe (sección 8).

### La lista de apartados

El archivo `src/app/page.tsx` tiene los apartados de la portada en el orden en que se ven:

```tsx
<HeroSlider slides={slides} />            // slider grande
<MatchStrip partidos={partidos} />        // tira de partidos
<NextMatch proximos={proximos} />         // próximo partido + cuenta regresiva
<NewsSection noticias={noticias} />       // noticias
<StandingsSection />                      // tabla de posiciones
<SchoolBanner />                          // banner rojo de la escuela
<SchoolSection />                         // tarjetas de categorías de la escuela
<HistorySection />                        // texto grande "Desde 1989…"
<PlayerSpotlight jugadores={jugadores} /> // jugador destacado
<MemberCards />                           // "Hazte socio" + "Escríbenos"
<Sponsors />                              // patrocinadores
```

- **Mover un apartado:** corta su línea y pégala en otra posición.
- **Quitar un apartado:** borra su línea **y también su nombre en el `import` de arriba**. Si no lo borras del import, la web sigue funcionando, pero queda código sobrante.

### Ejemplo completo: quitar la escuela de fútbol

**Paso 1.** En `src/app/page.tsx` borra estas dos líneas:
```tsx
      <SchoolBanner />
      <SchoolSection />
```
y, más arriba en el mismo archivo, estas dos:
```tsx
  SchoolBanner,
  SchoolSection,
```

**Paso 2.** Quita los enlaces que llevaban a la escuela:

| Archivo | Qué hacer |
|---|---|
| `src/data/club.json` | En `menu`, borra `{ "texto": "Escuela", "url": "/#escuela" },`. En `menuDesplegable`, borra la línea de "Escuela de fútbol" y cambia el título "Escuela y contacto" por "Contacto" |
| `src/data/slides.json` | Borra el slide "Abiertas las inscripciones…" |
| `src/components/club/Header.tsx` | En la línea `<Link href="/#escuela" ...>Escuela de fútbol</Link>` (barra azul superior), cambia `/#escuela` y el texto por otro destino, por ejemplo `/calendario` y `Calendario` |
| `src/components/club/Footer.tsx` | Borra la línea `{ texto: "Escuela de fútbol", url: "/#escuela" },` |

`escuela.json` puede quedarse: si no se usa, no aparece.

### Nombres de los anclajes de la portada

Para hacer enlaces a una parte de la portada, usa estas direcciones:

| Dirección | Lleva a |
|---|---|
| `/#proximo-partido` | Próximo partido |
| `/#noticias` | Noticias |
| `/#clasificacion` | Tabla |
| `/#escuela` | Escuela de fútbol |
| `/#historia` | Historia |
| `/#socios` | Hazte socio |
| `/#patrocinadores` | Patrocinadores |
| `/#contacto` | Pie con boletín y contacto |

---

## 10. Añadir una página nueva

Cada carpeta dentro de `src/app/` es una página. Ejemplo: crear `ruminahuisc.com/historia`.

1. En GitHub pulsa **Add file → Create new file**.
2. En el nombre escribe `src/app/historia/page.tsx` (al escribir `/` se crean las carpetas).
3. Pega esto y cambia los textos:

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/club/Sections";

export const metadata: Metadata = {
  title: "Historia",
  description: "Historia del Rumiñahui S.C., club del barrio El Pedregal desde 1989.",
};

export default function HistoriaPage() {
  return (
    <>
      <PageHero kicker="El club" title="Historia" />

      <section className="section">
        <h2 className="sec-title">Desde 1989</h2>
        <p>Aquí va el primer párrafo de la historia del club.</p>
        <p>Aquí va el segundo párrafo.</p>
      </section>
    </>
  );
}
```

4. Pulsa **Commit changes**.
5. Para que salga en el menú, en `src/data/club.json` añade dentro de `menu`:
   ```json
   { "texto": "Historia", "url": "/historia" },
   ```

La página nueva ya tiene la cabecera, el pie, los colores y la letra del resto de la web.

**Piezas que puedes usar dentro de una página:**

| Pieza | Para qué |
|---|---|
| `<PageHero kicker="…" title="…" />` | Banda azul con el título de la página |
| `<section className="section">…</section>` | Bloque con los márgenes de la web |
| `<h2 className="sec-title">…</h2>` | Título de sección en mayúsculas anchas |
| `<StandingsTable light />` | La tabla de posiciones (importa `StandingsTable` de `@/components/club/Standings`) |
| `<a className="btn-pill" href="…">…</a>` | Botón ovalado azul |

---

## 11. Añadir un apartado nuevo a la portada

Un apartado nuevo (galería de fotos, títulos ganados, directiva…) siempre lleva 4 piezas:

1. **Un JSON** con el contenido en `src/data/` (por ejemplo `galeria.json`).
2. **Un componente** que lo dibuja, en `src/components/club/`.
3. **Su estilo** en `src/app/club.css`.
4. **Una línea** en `src/app/page.tsx`, en la posición donde debe salir.

Esto requiere conocimientos de React. **Recomendación:** pídelo a Kobalytics indicando qué apartado quieres y dónde, y se entrega con su JSON listo para editar.

---

## 12. Colores, letra y estilos

- Los colores están al inicio de `src/app/globals.css`:
  ```css
  --rojo: #d91e36;    /* color principal */
  --marino: #0c1f42;  /* azul marino */
  ```
  Si cambias uno, cambia en toda la web.
- La letra es **Roboto Flex** (Google Fonts) y se configura en `src/app/layout.tsx`.
- Los estilos de cada apartado están en `src/app/club.css`, separados con comentarios (`/* ---------- Cabecera ---------- */`, etc.).
- La web está forzada a **modo claro**: no cambia aunque el celular esté en modo oscuro.

---

## 13. Dominio propio

La web está en **https://ruminahuisc.com** (también responde en `www.ruminahuisc.com` y en la dirección antigua `ruminahui-sc.pages.dev`).

- El dominio se compró en Cloudflare Registrar el 7 de diciembre de 2026 ($11,17 al año) y **se renueva solo** cada año: revisa que la tarjeta de la cuenta de Cloudflare siga vigente antes del 7 de diciembre.
- Los dos dominios están conectados en **Workers & Pages → ruminahui-sc → Custom domains**.
- La dirección también está en `metadataBase` de `src/app/layout.tsx` (vistas previas al compartir en WhatsApp y Facebook) y en `site_url` de `public/admin/config.yml`. Si algún día cambia el dominio, cámbialo en esos dos sitios.
- **Correo:** `contacto@ruminahuisc.com` reenvía todo al Gmail `ruminahuisportingclub@gmail.com` (Cloudflare → **Email Routing → ruminahuisc.com → Routing rules**). Ahí puedes crear más direcciones, por ejemplo `escuela@` o `presidencia@`, cada una hacia el correo que quieras (el correo destino debe verificarse una vez). Para responder desde Gmail se ve el Gmail como remitente.

---

## 14. Trabajar desde tu computadora (opcional)

Solo hace falta para cambios grandes de código, porque permite ver el resultado antes de publicarlo.

**Requisitos:** Node.js 20 o superior, Git y Visual Studio Code.

```powershell
cd C:\web
git clone https://github.com/Kevinsiq/ruminahui-sc.git
cd ruminahui-sc
npm install
npm run dev
```

Abre http://localhost:3000. Cada cambio que guardes se ve al instante. Cuando esté listo:

```powershell
npm run build
git add -A
git commit -m "Describe el cambio"
git push
```

`npm run build` sirve para comprobar que no haya errores antes de subir. Si falla aquí, también fallaría en Cloudflare.

> **Importante en Windows:** usa una carpeta con ruta corta (como `C:\web\ruminahui-sc`). En rutas muy largas Windows no deja compilar y sale el error *"path length … exceeds max length"*.

---

## 15. Páginas legales y protección de datos

La web tiene tres páginas legales enlazadas en el pie: **/privacidad**, **/aviso-legal** y **/cookies**. Todo su texto está en `src/data/legal.json`.

1. Los datos del club (razón social, RUC o registro, representante legal, dirección, correo) están en `src/data/datos-legales.json`, o en el panel: **Datos legales**. Mientras un dato diga `[Por completar…]`, esa línea **no se muestra** en la web.
2. Si cambias algo de la política, actualiza `actualizado` con la fecha (formato `AAAA-MM-DD`).
3. En los textos puedes escribir `{club}`, `{email}`, `{ruc}`… y la web pone el dato real.
4. La lista completa de lo que el club debe hacer fuera de la web (autorizaciones de fotos de menores, permisos de patrocinadores, cómo responder solicitudes) está en [`docs/CUMPLIMIENTO-LEGAL.md`](docs/CUMPLIMIENTO-LEGAL.md).
5. Los modelos de autorización de fotos para imprimir y firmar (adultos y menores) están en [`docs/AUTORIZACION-IMAGEN.md`](docs/AUTORIZACION-IMAGEN.md).

> Si algún día añades estadísticas de visitas (Google Analytics, etc.), un formulario que guarde datos o una tienda, hay que añadir un aviso de cookies y revisar la política antes de publicarlo.

---

## 16. Panel de edición (/admin)

La forma más fácil de actualizar la web: **https://ruminahuisc.com/admin/**. Tiene formularios para noticias, partidos, tabla, plantilla, palmarés, slider, patrocinadores, escuela, datos del club y datos legales. Al guardar, el panel guarda el cambio en GitHub y la web se actualiza sola en 1-2 minutos.

### Dar acceso a una persona de la directiva (lo hace el dueño del repositorio)
1. La persona crea una cuenta gratis en https://github.com.
2. En el repositorio `ruminahui-sc` → **Settings → Collaborators → Add people** → escribe su usuario. Le llega una invitación por correo y la acepta.

### Entrar al panel (cada persona, una sola vez)
1. Crea un token en https://github.com/settings/personal-access-tokens/new
   - **Token name:** Panel web Rumiñahui
   - **Expiration:** 1 año (cuando caduque, se crea otro igual)
   - **Repository access:** *Only select repositories* → `Kevinsiq/ruminahui-sc`
   - **Permissions → Repository permissions → Contents:** *Read and write*
   - Pulsa **Generate token** y copia el código (empieza por `github_pat_`).
2. Abre `/admin/` → **Sign In Using Access Token** → pega el código.
3. El navegador recuerda la sesión. Para salir: menú de la cuenta (arriba a la derecha) → *Sign Out*.

> El token es como una contraseña: no lo compartas ni lo mandes por WhatsApp. Si se filtra, bórralo en la misma página de GitHub y crea otro.
> Se entra siempre con *Sign In Using Access Token* (el botón «Sign In with GitHub» está oculto porque no está configurado).
> Cada dirección guarda su propia sesión: si antes entrabas por `ruminahui-sc.pages.dev/admin`, en `ruminahuisc.com/admin` tienes que pegar el token otra vez (o crear uno nuevo si ya no lo tienes).

### Buenas prácticas
- **Fotos:** se reducen solas al subirlas (máximo 2000 px, formato WebP, sin datos de GPS) y se guardan en `public/fotos/subidas/`.
- **Noticias:** la *dirección (slug)* va en minúsculas y con guiones, por ejemplo `triunfo-ante-san-juan`.
- **Partidos:** deja los goles vacíos hasta que se juegue. Escribe nuestro club exactamente como **Rumiñahui S.C.** para que se marque como local o visitante.
- **Datos personales:** en la plantilla, solo nombre, dorsal y puesto. Nunca cédulas, fechas de nacimiento ni teléfonos.
- Las secciones vacías (partidos, tabla, noticias, patrocinadores, escuela) no se ven en la web. En cuanto agregues el primer elemento, aparecen solas.

---

*Web y guía desarrolladas por **Kobalytics** para Rumiñahui S.C. — El Pedregal, Ecuador.*
