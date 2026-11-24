import Image from "next/image";

import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  index: number;
  onAdd: (id: Product["id"]) => void;
};

export function ProductCard({ product, index, onAdd }: ProductCardProps) {
  const displayNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="product-number" aria-hidden="true">
          {displayNumber}
        </span>

        <div className="product-image">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 30vw"
          />
        </div>

        <button
          className="quick-add"
          onClick={() => onAdd(product.id)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          +
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-bottom">
          <span className="price">Consulte o preço</span>

          <button
            className="add-link"
            onClick={() => onAdd(product.id)}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            Adicionar <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  );
}
