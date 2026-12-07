import type { MetadataRoute } from "next";
import { hayNoticias, hayPartidos, hayTabla, noticias } from "@/lib/club";

export const dynamic = "force-static";

const SITIO = "https://ruminahuisc.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "/",
    "/plantilla/",
    "/palmares/",
    ...(hayPartidos || hayTabla ? ["/calendario/"] : []),
    ...(hayNoticias ? ["/noticias/", ...noticias.map((n) => `/noticias/${n.slug}/`)] : []),
    "/privacidad/",
    "/aviso-legal/",
    "/cookies/",
  ];
  return rutas.map((r) => ({ url: SITIO + r }));
}
