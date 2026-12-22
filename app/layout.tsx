import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./lib/cart-context";
import { SITE_URL } from "./lib/constants";

// High-contrast editorial serif for display type — a deliberate departure
// from the previous rounded Fraunces, for a sharper, more premium look.
const displaySerif = Bodoni_Moda({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
});

const inter = Manrope({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const SITE_TITLE = "Cumbre — Equipamiento Tecnológico y Domótica";
const SITE_DESCRIPTION =
  "Diseñamos, asesoramos y equipamos casas inteligentes, obras y empresas con tecnología de punta a punta. También vendemos electrodomésticos premium para tu hogar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Cumbre",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/hero-smart-living-v1.webp",
        alt: "Living inteligente equipado por Cumbre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/hero-smart-living-v1.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${displaySerif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-soft text-ink">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
