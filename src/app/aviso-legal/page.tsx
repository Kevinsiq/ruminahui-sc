import type { Metadata } from "next";
import { legal } from "@/lib/club";
import { LegalPage } from "@/components/club/LegalPage";

const pagina = legal.paginas["aviso-legal"];

export const metadata: Metadata = { title: pagina.titulo, description: pagina.intro.slice(0, 155) };

export default function Page() {
  return <LegalPage pagina={pagina} />;
}
