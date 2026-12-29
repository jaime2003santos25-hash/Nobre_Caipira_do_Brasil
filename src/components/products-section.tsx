"use client";

import { useMemo, useState } from "react";

import {
  catalogCollectedAt,
  products,
  type Product,
} from "@/data/products";

import { ProductCard } from "@/components/product-card";

type ProductsSectionProps = {
  onAdd: (id: Product["id"]) => void;
};

const PAGE_SIZE = 24;

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function ProductsSection({ onAdd }: ProductsSectionProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = useMemo(
    () => [
      "Todas",
      ...Array.from(new Set(products.map((product) => product.category))).sort(
        (a, b) => a.localeCompare(b, "pt-BR"),
      ),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const term = normalize(query.trim());

    return products.filter((product) => {
      const matchesCategory =
        category === "Todas" || product.category === category;
      const matchesQuery =
        term.length === 0 ||
        normalize(
          `${product.name} ${product.brand} ${product.category}`,
        ).includes(term);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const visible = filtered.slice(0, visibleCount);

  function updateQuery(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function updateCategory(value: string) {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <section className="products-section" id="produtos">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Catálogo Central do Cerrado</span>
          <h2>
            Sabores para <em>descobrir</em>
          </h2>
          <p>
            Produtos de cooperativas e comunidades dos biomas brasileiros,
            com preço e disponibilidade para você montar seu pedido.
          </p>
        </div>

        <span className="catalog-note">
          {products.length} produtos · preços coletados em{" "}
          {catalogCollectedAt}
        </span>
      </div>

      <div className="catalog-controls">
        <label className="catalog-search">
          <span>Buscar produto ou cooperativa</span>
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Ex.: baru, geleia, COOPERCUC"
          />
        </label>

        <div
          className="catalog-filters"
          role="group"
          aria-label="Filtrar por categoria"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={
                item === category
                  ? "catalog-filter is-active"
                  : "catalog-filter"
              }
              aria-pressed={item === category}
              onClick={() => updateCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="catalog-count" role="status">
          {filtered.length}{" "}
          {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="catalog-empty">
          Nenhum produto encontrado. Tente outra busca ou categoria.
        </p>
      ) : (
        <div className="product-grid" id="todos-produtos">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="catalog-more">
          <button
            type="button"
            className="primary-button"
            onClick={() =>
              setVisibleCount((current) => current + PAGE_SIZE)
            }
          >
            Mostrar mais produtos
          </button>
        </div>
      )}
    </section>
  );
}
