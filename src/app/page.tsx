"use client";

/**
 * Página inicial: monta as seções da loja e controla o estado do carrinho e do aviso de item adicionado.
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { AnnouncementBar } from "@/components/announcement-bar";
import { Benefits } from "@/components/benefits";
import { CartDrawer } from "@/components/cart-drawer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ProductsSection } from "@/components/products-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StorySection } from "@/components/story-section";
import { WhatsAppBanner } from "@/components/whatsapp-banner";
import type { Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";

export default function Home() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    },
    [],
  );

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  function handleAdd(id: Product["id"]) {
    cart.add(id);
    setNotice("Produto adicionado ao carrinho.");
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 3500);
  }

  return (
    <main id="conteudo">
      <a className="skip-link" href="#produtos">
        Ir para os produtos
      </a>
      <AnnouncementBar />
      <SiteHeader cartCount={cart.count} onOpenCart={openCart} />
      <Hero />
      <Benefits />
      <HowItWorks />
      <ProductsSection onAdd={handleAdd} />
      <StorySection />
      <WhatsAppBanner />
      <SiteFooter />

      {notice && (
        <div className="cart-toast" role="status">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => {
              setNotice("");
              setCartOpen(true);
            }}
          >
            Ver carrinho
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        items={cart.items}
        onClose={closeCart}
        onChangeQuantity={cart.changeQuantity}
        onRemove={cart.remove}
      />
    </main>
  );
}
