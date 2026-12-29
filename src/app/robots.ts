/**
 * Regras para buscadores: permite indexar a página pública.
 * Sem domínio oficial definido, não declaramos sitemap aqui.
 */
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
