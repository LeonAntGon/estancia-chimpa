import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/data/site";
import "./globals.css";

const display = Alegreya({ variable: "--font-display", subsets: ["latin"], display: "swap" });
// La cursiva solo se usa en la cita de la bodega: no se precarga.
const italic = Alegreya({ variable: "--font-italic", subsets: ["latin"], style: "italic", display: "swap", preload: false });
const body = Alegreya_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

// Google Tag Manager; el contenedor ya incluye Google Analytics. En desarrollo no se carga, para no contar visitas propias.
const gtmId = "GTM-MS35GDPC";
const gtmInit = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());";

const title = "Estancia Chimpa | Casa de campo en Cafayate, Salta";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Estancia Chimpa" },
  description: site.description,
  openGraph: { type: "website", locale: "es_AR", siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f6f5f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${italic.variable} ${body.variable}`}>
      {process.env.NODE_ENV === "production" && (
        <head>
          <script async src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} />
          <script dangerouslySetInnerHTML={{ __html: gtmInit }} />
        </head>
      )}
      <body>
        {/* Arco en punta de la galería, usado para recortar fotos. */}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <clipPath id="ojiva" clipPathUnits="objectBoundingBox">
            <path d="M0,1 L0,.34 C0,.18 .2,.07 .5,0 C.8,.07 1,.18 1,.34 L1,1 Z" />
          </clipPath>
        </svg>
        <a href="#contenido" className="skip">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
