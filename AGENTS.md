<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Rumiñahui S.C. — web del club

## What This Is
Static website for the neighbourhood football club Rumiñahui S.C. (El Pedregal, Ecuador, 1989). Built from the AI Website Cloner template; the layout follows the measurements in `docs/research/referencia.md`.

## Rules
- **All content lives in `src/data/*.json`.** Components read it through `src/lib/club.ts`. Never hard-code club content in components.
- **Never use images, logos, icons, fonts or text from the reference site**, its league or its sponsors. Photos are placeholders in `public/fotos/`.
- Colors: `--rojo #d91e36` (primary), `--marino #0c1f42` (secondary), white backgrounds, `color-scheme: light`.
- Styles are plain CSS with variables: `src/app/globals.css` (tokens, buttons, utilities) and `src/app/club.css` (sections). Tailwind is not used.
- Static export only (`output: "export"`): no server code, no API routes. Anything time-dependent (next match, countdown) must be computed in client components.
- Dates are formatted by hand in `src/lib/club.ts` (UTC-5) so server HTML and browser match.

## Commands
- `npm run dev` — dev server
- `npm run build` — static export to `out/` (+ `scripts/fix-export.mjs`)
- `npm run preview` — serve `out/`
- `npm run lint` — ESLint

## Project Structure
```
src/data/            # editable content (JSON)
src/app/             # routes (panel de edición en public/admin): /, /plantilla, /calendario, /noticias, /noticias/[slug], /palmares, /privacidad, /aviso-legal, /cookies
src/components/club/ # section components
src/lib/club.ts      # typed data access + helpers
public/              # escudo.png, fotos/
```

@docs/research/INSPECTION_GUIDE.md
@TARGET.md
