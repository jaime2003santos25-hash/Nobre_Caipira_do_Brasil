/**
 * Cartão de um produto no catálogo: foto, preço, peso, disponibilidade e botão de adicionar.
 */
import Image from "next/image";

import {
  formatPrice,
  isAvailable,
  type Product,
} from "@/data/products";

type ProductCardProps = {
  product: Product;
  onAdd: (id: Product["id"]) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const available = isAvailable(product);
  const stockLabel =
    product.stock === 0
      ? "Indisponível no momento"
      : product.stock === null
        ? "Em estoque"
        : `Em estoque: ${product.stock}`;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.image ? (
          <div className="product-image">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 30vw"
            />
          </div>
        ) : (
          <div className="product-image product-placeholder" aria-hidden="true">
            <span>{product.brand}</span>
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
        <span className="product-category">
          {product.category} · {product.brand}
        </span>

        <h3>{product.name}</h3>
        <p>
          {product.weight ? `${product.weight} · ` : ""}
          {stockLabel}
        </p>

        <div className="product-bottom">
          <span className="price">{formatPrice(product.price)}</span>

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
