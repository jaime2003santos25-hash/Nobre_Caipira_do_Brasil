/**
 * Seção 'Nossa história': texto institucional e foto sobre as origens dos produtos.
 */
import Image from "next/image";

import { siteImages } from "@/data/site";

export function StorySection() {
  return (
    <section className="story-section" id="historia">
      <div className="story-image">
        <Image
          src={siteImages.story.src}
          alt={siteImages.story.alt}
          fill
          sizes="(max-width: 700px) 100vw, 50vw"
        />
      </div>

      <div className="story-content">
        <span className="eyebrow">Mais que produtos</span>

        <h2>
          O valor das nossas <em>origens.</em>
        </h2>

        <p>
          O Brasil tem sabores, histórias e saberes que merecem ser
          valorizados. A Nobre Caipira do Brasil aproxima você de produtos
          que celebram essa riqueza e a tradição da nossa gente.
        </p>

        <p>
          Nossa proposta é simples: levar até você uma seleção especial de
          sabores brasileiros e conectar quem produz a quem aprecia.
        </p>

        <a className="primary-button" href="#produtos">
          Conheça nossa seleção <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
