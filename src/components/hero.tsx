/**
 * Primeira dobra da página: título, proposta do catálogo, chamadas para ação e foto principal.
 */
import Image from "next/image";

import { siteImages } from "@/data/site";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">A essência do Brasil</span>

        <h1>
          O sabor da nossa terra,{" "}
          <em>na sua casa.</em>
        </h1>

        <p>
          Castanhas, doces, geleias, óleos e artesanato de cooperativas
          brasileiras, com preço e disponibilidade para montar seu pedido.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#produtos">
            Ver o catálogo <span aria-hidden="true">↗</span>
          </a>

          <a className="text-link" href="#historia">
            Nossa história
          </a>
        </div>

        <div className="hero-note">
          <span className="note-icon" aria-hidden="true">
            ✳
          </span>
          <span>65 produtos selecionados · pedido pelo WhatsApp</span>
        </div>
      </div>

      <div className="hero-image">
        <div className="hero-photo">
          <Image
            src={siteImages.hero.src}
            alt={siteImages.hero.alt}
            fill
            sizes="(max-width: 1000px) 100vw, 55vw"
            preload
          />
        </div>

        <div className="hero-stamp" aria-hidden="true">
          <span>Raízes</span>
          <strong>brasileiras</strong>
          <span>♡ Feito com carinho</span>
        </div>

        <div className="hero-caption">
          <span>Da terra ao coração</span>
          <strong>Sabores com história</strong>
        </div>
      </div>
    </section>
  );
}
