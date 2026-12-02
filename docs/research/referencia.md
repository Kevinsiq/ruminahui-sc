# Inventario de la referencia (portada)

Medido con `getComputedStyle()` el 2026-12-02 a 1440×900 (contenido útil 1425px por la barra de scroll) y a 390×844.
Solo se extrajeron medidas, tipografía y comportamiento. **No se descargó ningún asset ni texto.**

## Tokens globales

| Token | Referencia | Rumiñahui |
|---|---|---|
| Azul principal (`--color-primary`) | `#0032a0` (barra de menú, bloques, hover) | `#d91e36` rojo |
| Azul oscuro (texto, top bar, secciones oscuras) | `#05163a` | `#0c1f42` azul marino |
| Botón del hero | `#0c2340` | `#0c1f42` |
| Fondo | blanco | blanco, `color-scheme: light` |
| Fuente | Roboto Flex variable | Roboto Flex (Google Fonts, eje `wdth`) |
| Títulos de sección | 36px / 50px, peso 700, `wdth 151`, mayúsculas | igual |
| Texto de UI | 14px / 22px, `wdth 120`, peso 400–600 | igual |
| Gutter lateral | 60px escritorio · 15px móvil | igual |
| Padding de sección | 70px arriba · 90px abajo | igual |

## Secciones en orden (escritorio 1440px)

| # | Sección | y | Alto | Layout y medidas | Comportamiento |
|---|---|---|---|---|---|
| 1 | **Top bar** | 0 | 32 | fondo `#05163a`, padding 5px 60px; izquierda enlace 12px mayúsculas `wdth 120` peso 500; derecha redes separadas por `|` | estática, parte de la cabecera fija |
| 2 | **Barra de menú** | 32 | 110 | fondo `#0032a0`, padding 25px 60px; izquierda hamburguesa + 5 enlaces 14px/22px mayúsculas peso 600 `wdth 120`; centro escudo 60px; derecha buscador tipo píldora 349×50 | cabecera `position: sticky`; hamburguesa abre panel desplegable a todo el ancho (animación `menu-desk-in`, 0.35s ease-in-out) con tarjetas de enlaces |
| 3 | **Hero slider** | 142 | 575 | slide a todo el ancho; capa `rgba(60,60,60,.7)`; padding 150px 86px 43px; h2 56px/64px peso 800, `letter-spacing 1px`, blanco; botones píldora `#0c2340`, 17.6px peso 700, padding 12px 40px, radio 32px | swiper con autoplay y bullets; animaciones `fade_in`, `slide_up`, `zoom_in`; botón hover `brightness(.95)` + sombra `0 4px 16px rgba(0,0,0,.25)` |
| 4 | **Tira de partidos** | 717 | 174 | 5 slides de 285px; competición 11.2px mayúsculas; jornada 11.2px peso 700; dos escudos; marcador 24px/32px peso 700; fecha 14.4px peso 700; el próximo partido va en color primario | swiper con flechas laterales; hover `brightness(.9)` |
| 5 | **Próximos partidos ("Vive el ambiente")** | 976 | 905 | fondo azul oscuro; título 36px/50px `wdth 151` mayúsculas blanco, empieza en x≈609; subtítulo 16px; flechas circulares a la izquierda; tarjetas de partido en fila | slider horizontal |
| 6 | **Actualidad** | 1881 | 785 | padding 70px 60px 90px; cabecera título + "Ver todas" (14px + botón circular); grid `repeat(2,1fr)`, gap 20px; primera noticia grande 632px con imagen de 422px; categoría pequeña, título 22px/28px peso 600 `wdth 120`, fecha 14px | imagen `transform: scale(1.3)` en hover; botón circular se rellena de color primario |
| 7 | **Multimedia** | 2667 | 1016 | fondo azul oscuro con rayas diagonales; título blanco 36px; bloque grande de vídeo | enlace "Ver vídeos" con botón circular |
| 8 | **Banner** | 3682 | 285 | imagen a todo el ancho | enlace |
| 9 | **Tienda** | 3967 | 555 | padding-top 115px; slider de productos | — |
| 10 | **Texto con etiqueta** | 4572 | 690 | párrafo 46px/60px `wdth 151` peso 700 mayúsculas azul oscuro, ancho 930px centrado; una frase resaltada con fondo primario y texto blanco; botón píldora oscuro con punto | animación `text-mask-in` al entrar en pantalla |
| 11 | **Banner** | 5312 | 288 | imagen | — |
| 12 | **Jugador destacado** | 5600 | 680 | padding-top 70px; bloque azul primario a todo el ancho; dorsal gigante semitransparente; flechas circulares arriba a la derecha; botón "Ver jugador" blanco 200×30, radio 60px | slider |
| 13–14 | **Dos banners** | 6280 | 285 c/u | dos tarjetas lado a lado | — |
| 15 | **Patrocinadores** | 6850 | 1089 | título 36px; grupos con subtítulo 22px/28px peso 600 centrado; logos centrados | — |
| 16 | **Footer** | 8063 | 524 | fondo con rayas claras; padding 0 60px 100px; 3 columnas: newsletter (título 30px/44px peso 700, texto 14px, input subrayado + botón circular, 2 checkboxes), enlaces en mayúsculas, contacto + redes; barra legal 53px, padding 15px 60px, enlaces 14px a la derecha | `.link:hover { opacity: .6 }` |

## Botones e interacciones

- `.button`: píldora; en hover queda transparente con texto primario y el punto `::after` se pinta de primario.
- `.button-circle`: círculo con borde; en hover se rellena de primario y la flecha pasa a blanco.
- `.link:hover`: opacidad 0.6.
- Imágenes de noticias: `scale(1.3)` en hover, contenidas con `overflow: hidden`.
- Cabecera fija (sticky), sin cambio de tamaño al hacer scroll.

## Móvil (390px)

- Cabecera de 70px (padding 15px): hamburguesa a la izquierda, escudo centrado. La top bar, los enlaces y el buscador se ocultan.
- Hero de 575px, padding 50px 23px 12px; el slide siguiente asoma por el borde.
- Tira de partidos: slides de 195px (2 por pantalla).
- Actualidad: una sola columna de 360px (gutter de 15px).
- Footer: columnas apiladas, padding 0 15px 30px.
- Alto total de la página: ~8570px.

## Mapeo a Rumiñahui S.C.

| Referencia | Rumiñahui |
|---|---|
| 1 Top bar (tienda + redes) | Escuela de fútbol + redes + WhatsApp |
| 2 Menú + buscador | Menú + botón píldora de WhatsApp |
| 3 Hero | Hero con slides de `slides.json` (fotos `public/fotos/hero-*.jpg`) |
| 4 Tira de partidos | Igual, con `partidos.json` |
| 5 Venta de entradas | **Próximo partido con cuenta regresiva** + próximos partidos |
| 6 Actualidad | Noticias (`noticias.json`) |
| 7 Multimedia | **Clasificación de la liga barrial** (`tabla.json`) sobre fondo rayado |
| 8 Banner | Banner de la escuela de fútbol |
| 9 Tienda | **Escuela de fútbol**: categorías y horarios (`escuela.json`) |
| 10 Texto con etiqueta | Historia: "Desde 1989…", lema "Garra de guerrero" |
| 11 Banner | (eliminado) |
| 12 Jugador destacado | Plantilla destacada (`jugadores.json`) |
| 13–14 Dos banners | Hazte socio + contacto por WhatsApp |
| 15 Patrocinadores | Patrocinadores del barrio (`patrocinadores.json`) |
| 16 Footer | Boletín + enlaces + contacto (`club.json`) |
