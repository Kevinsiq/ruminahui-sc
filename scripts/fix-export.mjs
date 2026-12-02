// Post-build de la exportación estática (se ejecuta solo con `npm run build`).
//
// Next 16 guarda algunos archivos de precarga como `__next.plantilla/__PAGE__.txt`,
// pero el navegador los pide como `__next.plantilla.__PAGE__.txt`. En un hosting
// estático (Cloudflare Pages, `npx serve`) eso da errores 404 en la consola.
// Este script crea la copia con el nombre "plano" junto a la original.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
let copied = 0;

function flatten(dir, prefix, targetDir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const flat = `${prefix}.${name}`;
    if (statSync(full).isDirectory()) {
      flatten(full, flat, targetDir);
    } else {
      const dest = join(targetDir, flat);
      if (!existsSync(dest)) {
        copyFileSync(full, dest);
        copied++;
      }
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(full, name, dir);
    else walk(full);
  }
}

if (!existsSync(OUT)) {
  console.error("fix-export: no existe la carpeta out/. ¿Falta output: \"export\" en next.config.ts?");
  process.exit(1);
}
walk(OUT);
console.log(`fix-export: ${copied} archivos de precarga copiados en out/`);
