"use client";

/**
 * Cartão de um produto no catálogo: foto com reserva elegante se a imagem falhar,
 * preço, peso, disponibilidade e botão de adicionar.
 */
import { useState } from "react";

import {
  formatPrice,
  isAvailable,
  type Product,
} from "@/data/products";

type ProductCardProps = {
  product: Product;
  onAdd: (id: Product["id"]) => void;
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const available = isAvailable(product);
  const stockLabel =
    product.stock === 0
      ? "Indisponível no momento"
      : product.stock === null
        ? "Em estoque"
        : `Em estoque: ${product.stock}`;
  const showImage = Boolean(product.image) && !imageFailed;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {showImage ? (
          <div className="product-image">
            {/* Foto local do produto, servida pelo próprio site. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image ?? undefined}
              alt={product.imageAlt}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : (
          <div className="product-image product-placeholder" aria-hidden="true">
            <span className="product-placeholder-mark">{initials(product.name)}</span>
            <span className="product-placeholder-name">{product.name}</span>
            <span className="product-placeholder-brand">Nobre Caipira</span>
          </div>
        )}

        {!available ? (
          <span className="product-badge is-unavailable">Indisponível</span>
        ) : product.stock !== null && product.stock <= 3 ? (
          <span className="product-badge">Últimas unidades</span>
        ) : null}

        <button
          className="quick-add"
          onClick={() => onAdd(product.id)}
          disabled={!available}
          aria-label={
            available
              ? `Adicionar ${product.name} ao carrinho`
              : `${product.name} indisponível`
          }
        >
          +
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3>{product.name}</h3>
        <p>
          {product.weight ? `${product.weight} · ` : ""}
          {stockLabel}
        </p>

        <div className="product-bottom">
          <span className="price">
            {product.price === null
              ? "Consulte o preço"
              : formatPrice(product.price)}
          </span>

          <button
            className="add-link"
            onClick={() => onAdd(product.id)}
            disabled={!available}
            aria-label={
              available
                ? `Adicionar ${product.name} ao carrinho`
                : `${product.name} indisponível`
            }
          >
            {available ? (
              <>
                Adicionar <span aria-hidden="true">+</span>
              </>
            ) : (
              "Indisponível"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
