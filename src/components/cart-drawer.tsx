"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { formatPrice, products } from "@/data/products";
import type { Product } from "@/data/products";
import { cartSubtotal, type CartItem } from "@/lib/cart";
import { lookupCep } from "@/lib/cep";
import {
  buildCheckoutMessage,
  buildWhatsAppUrl,
} from "@/lib/order";

type CartDrawerProps = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onChangeQuantity: (id: Product["id"], amount: number) => void;
  onRemove: (id: Product["id"]) => void;
};

export function CartDrawer({
  open,
  items,
  onClose,
  onChangeQuantity,
  onRemove,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [cep, setCep] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = cartSubtotal(items);

  const cartLines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product ? [{ item, product }] : [];
  });

  async function handleSearchCep() {
    setLoadingCep(true);
    setMessage("");

    const result = await lookupCep(cep);

    setAddress(result.address);
    setMessage(result.message);
    setLoadingCep(false);
  }

  function handleCheckout() {
    if (items.length === 0) {
      setMessage("Adicione pelo menos um produto ao carrinho.");
      return;
    }

    if (!customerName.trim() || !cep.trim() || !houseNumber.trim()) {
      setMessage(
        "Preencha seu nome, CEP e número da residência para continuar.",
      );
      return;
    }

    const checkoutMessage = buildCheckoutMessage(items, {
      customerName,
      cep,
      address,
      houseNumber,
    });

    window.open(
      buildWhatsAppUrl(checkoutMessage),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            <span className="eyebrow">Sua seleção</span>
            <h2 id="cart-title">Meu carrinho ({totalItems})</h2>
          </div>

          <button
            className="drawer-close"
            onClick={onClose}
            aria-label="Fechar carrinho"
          >
            ×
          </button>
        </div>

        {cartLines.length === 0 ? (
          <div className="empty-cart">
            <span aria-hidden="true">❧</span>
            <h3>Seu carrinho está vazio</h3>
            <p>Descubra nossos sabores e escolha seus favoritos.</p>

            <button
              className="primary-button"
              onClick={() => {
                onClose();
                document
                  .getElementById("produtos")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Ver produtos <span aria-hidden="true">↗</span>
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartLines.map(({ item, product }) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-thumb">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="76px"
                      />
                    ) : (
                      <span className="cart-thumb-placeholder" aria-hidden="true">
                        {product.brand}
                      </span>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h3>
                      {product.name}
                      {product.weight ? ` (${product.weight})` : ""}
                    </h3>
                    <span className="cart-item-price">
                      {formatPrice(product.price)} cada ·{" "}
                      {formatPrice(product.price * item.quantity)}
                    </span>

                    <div className="quantity-control">
                      <button
                        onClick={() => onChangeQuantity(item.id, -1)}
                        aria-label={`Diminuir quantidade de ${product.name}`}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => onChangeQuantity(item.id, 1)}
                        aria-label={`Aumentar quantidade de ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remover ${product.name}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <span>Total dos produtos</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="checkout-form">
              <h3>Onde você deseja receber?</h3>

              <div className="checkout-field">
                <label htmlFor="customer-name">Seu nome</label>
                <input
                  id="customer-name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Como podemos chamar você?"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="cep">CEP</label>

                <div className="cep-row">
                  <input
                    id="cep"
                    value={cep}
                    onChange={(event) => {
                      setCep(event.target.value);
                      setAddress("");
                    }}
                    placeholder="00000-000"
                    inputMode="numeric"
                    autoComplete="postal-code"
                  />

                  <button
                    type="button"
                    className="cep-button"
                    onClick={handleSearchCep}
                    disabled={loadingCep}
                  >
                    {loadingCep ? "Buscando..." : "Buscar"}
                  </button>
                </div>

                {address && <p className="address-result">{address}</p>}
              </div>

              <div className="checkout-field">
                <label htmlFor="house-number">
                  Número da residência
                </label>
                <input
                  id="house-number"
                  value={houseNumber}
                  onChange={(event) => setHouseNumber(event.target.value)}
                  placeholder="Número"
                />
              </div>

              {message && (
                <p className="form-message" role="status">
                  {message}
                </p>
              )}

              <p className="checkout-note">
                O total acima é só dos produtos. A disponibilidade será
                confirmada pelo WhatsApp antes de concluir o pedido.
              </p>

              <button
                type="button"
                className="checkout-button"
                onClick={handleCheckout}
              >
                Continuar pelo WhatsApp <span aria-hidden="true">↗</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
