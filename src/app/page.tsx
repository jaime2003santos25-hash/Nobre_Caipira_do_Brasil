"use client";

import { useCallback, useState } from "react";

import { AnnouncementBar } from "@/components/announcement-bar";
import { Benefits } from "@/components/benefits";
import { CartDrawer } from "@/components/cart-drawer";
import { Hero } from "@/components/hero";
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

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  function handleAdd(id: Product["id"]) {
    cart.add(id);
    setCartOpen(true);
  }

  return (
    <main>
      <AnnouncementBar />
      <SiteHeader cartCount={cart.count} onOpenCart={openCart} />
      <Hero />
      <Benefits />
      <ProductsSection onAdd={handleAdd} />
      <StorySection />
      <WhatsAppBanner />
      <SiteFooter />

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
