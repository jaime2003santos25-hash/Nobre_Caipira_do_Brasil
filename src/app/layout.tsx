/**
 * Layout raiz: define idioma, metadados de SEO/compartilhamento e envolve todas as páginas.
 */
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nobre Caipira do Brasil | Sabores do Cerrado e do Brasil",
  description:
    "Catálogo com castanhas, doces, geleias, óleos e artesanato de cooperativas brasileiras. Veja preços e disponibilidade e monte seu pedido pelo WhatsApp.",
  applicationName: "Nobre Caipira do Brasil",
  keywords: [
    "produtos do cerrado",
    "castanha de baru",
    "amêndoa de licuri",
    "doces artesanais",
    "cooperativas brasileiras",
    "Nobre Caipira do Brasil",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Nobre Caipira do Brasil | Sabores do Cerrado e do Brasil",
    description:
      "Produtos de cooperativas brasileiras com preço e disponibilidade. Monte seu pedido pelo WhatsApp.",
    siteName: "Nobre Caipira do Brasil",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/nobre-caipira-marca.jpg",
        alt: "Marca Nobre Caipira do Brasil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobre Caipira do Brasil | Sabores do Cerrado e do Brasil",
    description:
      "Produtos de cooperativas brasileiras com preço e disponibilidade. Monte seu pedido pelo WhatsApp.",
    images: ["/images/nobre-caipira-marca.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#172b1e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
