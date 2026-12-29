/**
 * Rodapé com marca, navegação e canais de contato.
 */
import {
  generalWhatsAppMessage,
  navigation,
  socialLinks,
} from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/order";

import { Brand } from "@/components/brand";

const footerSocials = [
  ...socialLinks,
  { label: "WhatsApp", href: buildWhatsAppUrl(generalWhatsAppMessage) },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Brand className="footer-brand" />
          <p>Sabores brasileiros, histórias que aproximam.</p>
        </div>

        <nav className="footer-links" aria-label="Navegação do rodapé">
          <h3>Navegação</h3>
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div>
          <h3>Fale com a gente</h3>

          <div className="footer-socials">
            {footerSocials.map((social) => (
              <a
                key={social.label}
                className="footer-social"
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Nobre Caipira do Brasil</span>
        <span>Disponibilidade confirmada no atendimento.</span>
      </div>
    </footer>
  );
}
