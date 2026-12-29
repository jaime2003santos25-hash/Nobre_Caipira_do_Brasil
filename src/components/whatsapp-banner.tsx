/**
 * Banner de contato que leva para a conversa no WhatsApp do revendedor.
 */
import Image from "next/image";

import {
  generalWhatsAppMessage,
  siteImages,
} from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/order";

export function WhatsAppBanner() {
  return (
    <section className="whatsapp-banner" id="contato">
      <div className="banner-mark">
        <Image
          src={siteImages.brand.src}
          alt={siteImages.brand.alt}
          width={88}
          height={88}
        />
      </div>

      <div className="banner-copy">
        <span className="eyebrow">Vamos conversar?</span>

        <h2>Seu próximo sabor favorito está aqui.</h2>

        <p>
          Monte seu pedido no catálogo ou fale com a gente para tirar dúvidas.
        </p>
      </div>

      <a
        className="light-button"
        href={buildWhatsAppUrl(generalWhatsAppMessage)}
        target="_blank"
        rel="noreferrer"
      >
        Fale pelo WhatsApp <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
