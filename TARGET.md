# Target Website

## URL
(sitio de referencia externo: se usó solo para medir estructura, tipografía y espaciados; no se copió ningún asset ni texto)

## Scope

### Pages to Replicate
- [x] Home page (`/`)
- [x] Plantilla (`/plantilla`) — same header, footer and card style as the home
- [x] Calendario / resultados (`/calendario`)
- [x] Noticias (`/noticias`)

### Fidelity Level
- [x] **High fidelity** — copy as precisely as possible the structure, layout, typography, spacing, sizes, header, menus, hero/slider, cards, hover states, animations, footer and mobile version.

### In Scope
- Visual layout and styling (desktop 1440px and mobile 390px)
- Component structure and interactions (sticky header, dropdown menu, mobile menu, sliders, hovers)
- Responsive design
- Content from JSON files in `src/data/`
- Static export (`output: "export"`) for Cloudflare Pages

### Out of Scope
- Real backend / database, authentication, online shop, ticketing

## Asset policy (overrides the skill's "Real content, real assets")
- Do NOT download or reuse any image, video, logo, icon, font file or text from the reference site, its league or its sponsors.
- Extract only measurements, layout, typography and behaviour.
- Photos → club placeholders: gradients in club colors + crest, or files in `public/fotos/` (hero-1.jpg, noticia-1.jpg…) that the club can replace.

## Why
Website for the neighbourhood football club Rumiñahui S.C.

## Customization (mandatory)
- Club: **Rumiñahui S.C.**, barrio El Pedregal (Ecuador), fundado en 1989, lema "Garra de guerrero".
- Colors: where the reference uses its blue → red `#d91e36` (primary) and navy `#0c1f42` (secondary); white backgrounds. Force `color-scheme: light`.
- Crest: `public/escudo.png` replaces ALL logos and crests (also favicon).
- Fonts: closest Google Fonts to the reference.
- Sections: próximo partido con cuenta regresiva, resultados, noticias, plantilla, clasificación de la liga barrial, escuela de fútbol, patrocinadores del barrio, boletín, contacto con WhatsApp.
- Remove/adapt: VIP tickets, professional-league content, season tickets, online shop.
- All editable content (partidos, resultados, tabla, jugadores, noticias, patrocinadores, contacto) lives in `src/data/*.json`.
