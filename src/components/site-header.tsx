/**
 * Cabeçalho fixo com marca, navegação principal e botão do carrinho com contador.
 */
import { navigation } from "@/data/site";

import { Brand } from "@/components/brand";

type SiteHeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

export function SiteHeader({ cartCount, onOpenCart }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Brand />

      <nav className="desktop-nav" aria-label="Navegação principal">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <button
        className="cart-button"
        onClick={onOpenCart}
        aria-label={`Abrir carrinho com ${cartCount} ${
          cartCount === 1 ? "item" : "itens"
        }`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>

        <span>Carrinho</span>
        <b aria-hidden="true">{cartCount}</b>
      </button>
    </header>
  );
}
