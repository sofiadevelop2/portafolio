import { Bricolage_Grotesque, Caveat, Space_Mono } from "next/font/google";
import Encabezado from "@/components/Encabezado";
import PiePagina from "@/components/PiePagina";
import { perfil } from "@/datos/perfil";
import "./globals.css";

// next/font descarga las fuentes al compilar y las sirve desde el mismo sitio:
// no hay pedidos a Google cuando alguien visita la página.
// Bricolage Grotesque: títulos y texto. Caveat: notas manuscritas. Space Mono: etiquetas de máquina de escribir.
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fuente-sans", display: "swap" });
const manuscrita = Caveat({ subsets: ["latin"], variable: "--fuente-manuscrita", display: "swap", weight: ["500", "700"] });
const mono = Space_Mono({ subsets: ["latin"], variable: "--fuente-mono", display: "swap", weight: ["400", "700"] });

export const metadata = {
  metadataBase: new URL(perfil.sitio),
  title: {
    default: `${perfil.nombre} · ${perfil.titulo}`,
    template: `%s · ${perfil.nombre}`,
  },
  description: perfil.presentacion,
  openGraph: {
    title: `${perfil.nombre} · ${perfil.titulo}`,
    description: perfil.presentacion,
    locale: "es_AR",
    type: "website",
  },
};

export const viewport = { themeColor: "#f8f3ea" };

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${sans.variable} ${manuscrita.variable} ${mono.variable}`}>
      <body>
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
