"use client";

/**
 * Gaveta do carrinho: itens, quantidades, dados do cliente, busca de CEP e envio do pedido pelo WhatsApp.
 */

import { useEffect, useRef, useState } from "react";

import { formatPrice, products } from "@/data/products";
import type { Product } from "@/data/products";
import { cartSubtotal, type CartItem } from "@/lib/cart";
import { lookupCep, sanitizeCep } from "@/lib/cep";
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
  const [complement, setComplement] = useState("");
  const [notes, setNotes] = useState("");
  const drawerRef = useRef<HTMLElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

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
    previouslyFocused.current = document.activeElement;
    drawerRef.current
      ?.querySelector<HTMLElement>("button, input, textarea")
      ?.focus();

    function trapTab(event: KeyboardEvent) {
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          "button:not(:disabled), input, textarea, a[href]",
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trapTab);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keydown", trapTab);
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus();
      }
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

    if (!customerName.trim() || !houseNumber.trim()) {
      setMessage("Preencha seu nome e o número da residência para continuar.");
      return;
    }

    if (sanitizeCep(cep).length !== 8) {
      setMessage("Digite um CEP válido com 8 números para continuar.");
      return;
    }

    if (!address) {
      setMessage(
        "Busque o CEP para localizar o endereço antes de continuar.",
      );
      return;
    }

    const checkoutMessage = buildCheckoutMessage(items, {
      customerName,
      cep,
      address,
      houseNumber,
      complement,
      notes,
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
        ref={drawerRef}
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
                      // Carregamento direto, sem otimizador, para a foto não quebrar.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.image} alt={product.imageAlt} loading="lazy" />
                    ) : (
                      <span className="cart-thumb-placeholder" aria-hidden="true">
                        {product.name.slice(0, 1)}
                      </span>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h3>
                      {product.name}
                      {product.weight ? ` (${product.weight})` : ""}
                    </h3>
                    <span className="cart-item-price">
                      {product.price === null
                        ? "Preço a confirmar no WhatsApp"
                        : `${formatPrice(product.price)} cada · ${formatPrice(product.price * item.quantity)}`}
                    </span>

                    <div className="quantity-control">
                      <button
                        onClick={() => onChangeQuantity(item.id, -1)}
                        aria-label={`Diminuir quantidade de ${product.name}`}
                      >
                        −
                      </button>

                      <span aria-live="polite">{item.quantity}</span>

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
              <h3>Seus dados para o pedido</h3>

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

              <div className="checkout-field">
                <label htmlFor="complement">Complemento (opcional)</label>
                <input
                  id="complement"
                  value={complement}
                  onChange={(event) => setComplement(event.target.value)}
                  placeholder="Apartamento, bloco ou referência"
                  autoComplete="address-line2"
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="order-notes">Observação (opcional)</label>
                <textarea
                  id="order-notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Algo que devemos saber sobre o pedido?"
                  rows={3}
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
