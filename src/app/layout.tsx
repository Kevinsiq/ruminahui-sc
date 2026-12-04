import type { Metadata, Viewport } from "next";
import { Roboto_Flex } from "next/font/google";
import "./globals.css";
import "./club.css";
import { Header } from "@/components/club/Header";
import { Footer } from "@/components/club/Footer";
import { WhatsAppFloat } from "@/components/club/Sections";
import { club } from "@/lib/club";

const roboto = Roboto_Flex({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-roboto-flex",
  display: "swap",
});

const title = `${club.nombre} | Club de fútbol del barrio ${club.barrio}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://ruminahui-sc.pages.dev"),
  title: { default: title, template: `%s | ${club.nombre}` },
  description: `${club.descripcion} Partidos, resultados, plantilla, clasificación de la Liga Cantonal de Mejía, escuela de fútbol y noticias.`,
  applicationName: club.nombre,
  ...(club.credito && {
    authors: [{ name: club.credito.nombre, url: club.credito.url || undefined }],
    creator: club.credito.nombre,
  }),
  keywords: ["Rumiñahui S.C.", "El Pedregal", "fútbol barrial", "Ecuador", "Liga Cantonal de Mejía", "Mejía", "escuela de fútbol"],
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: club.nombre,
    title,
    description: club.descripcion,
    images: [{ url: "/fotos/hero-1.jpg", width: 1920, height: 800, alt: club.nombre }],
  },
  twitter: { card: "summary_large_image", title, description: club.descripcion, images: ["/fotos/hero-1.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#d91e36",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={roboto.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
