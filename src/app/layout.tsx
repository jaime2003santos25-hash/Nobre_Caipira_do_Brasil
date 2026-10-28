
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nobre Caipira do Brasil | Sabores e Tradição",
  description:
    "Descubra os sabores do Brasil com a Nobre Caipira do Brasil. Conheça nossa seleção de doces e produtos artesanais e faça seu pedido pelo WhatsApp.",
  applicationName: "Nobre Caipira do Brasil",
  openGraph: {
    title: "Nobre Caipira do Brasil | Sabores e Tradição",
    description:
      "Produtos selecionados, sabores brasileiros e tradição em cada detalhe.",
    siteName: "Nobre Caipira do Brasil",
    locale: "pt_BR",
    type: "website",
  },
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
