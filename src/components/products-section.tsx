import { products } from "@/data/products";
import type { Product } from "@/data/products";

import { ProductCard } from "@/components/product-card";

type ProductsSectionProps = {
  onAdd: (id: Product["id"]) => void;
};

export function ProductsSection({ onAdd }: ProductsSectionProps) {
  return (
    <section className="products-section" id="produtos">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Nossa seleção</span>
          <h2>
            Sabores para <em>descobrir</em>
          </h2>
          <p>
            Uma seleção especial de produtos que celebram a nossa cultura.
          </p>
        </div>

        <span className="catalog-note">
          Pequenas escolhas, grandes memórias
        </span>
      </div>

      <div className="product-grid" id="todos-produtos">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onAdd={onAdd}
          />
        ))}
      </div>
    </section>
  );
}
