/**
 * Manifesto do site: nome, cores e ícone usados quando a página
 * é salva na tela inicial do celular ou compartilhada.
 */
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nobre Caipira do Brasil",
    short_name: "Nobre Caipira",
    description:
      "Produtos de cooperativas brasileiras com preço e disponibilidade.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ec",
    theme_color: "#172b1e",
    lang: "pt-BR",
    icons: [
      {
        src: "/images/nobre-caipira-marca.jpg",
        sizes: "1024x1024",
        type: "image/jpeg",
      },
    ],
  };
}
