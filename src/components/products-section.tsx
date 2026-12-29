"use client";

/**
 * Seção do catálogo: busca, filtro por categoria, ordenação, disponibilidade e paginação 'mostrar mais'.
 */

import { useMemo, useState } from "react";

import {
  catalogCollectedAt,
  isAvailable,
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
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sort, setSort] = useState("relevancia");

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

    const result = products.filter((product) => {
      const matchesCategory =
        category === "Todas" || product.category === category;
      const matchesAvailability = !onlyAvailable || isAvailable(product);
      const matchesQuery =
        term.length === 0 ||
        normalize(
          `${product.name} ${product.brand} ${product.category}`,
        ).includes(term);

      return matchesCategory && matchesAvailability && matchesQuery;
    });

    if (sort === "menor-preco") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sort === "maior-preco") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    if (sort === "nome") {
      return [...result].sort((a, b) =>
        a.name.localeCompare(b.name, "pt-BR"),
      );
    }
    return result;
  }, [category, onlyAvailable, query, sort]);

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

        <div className="catalog-tools">
          <label className="catalog-sort">
            <span>Ordenar por</span>
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <option value="relevancia">Relevância</option>
              <option value="menor-preco">Menor preço</option>
              <option value="maior-preco">Maior preço</option>
              <option value="nome">Nome (A–Z)</option>
            </select>
          </label>

          <label className="catalog-available">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(event) => {
                setOnlyAvailable(event.target.checked);
                setVisibleCount(PAGE_SIZE);
              }}
            />
            <span>Somente disponíveis</span>
          </label>
        </div>

        <p className="catalog-count" role="status">
          {filtered.length}{" "}
          {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="catalog-empty">
          <p>Nenhum produto encontrado. Tente outra busca ou categoria.</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setQuery("");
              setCategory("Todas");
              setOnlyAvailable(false);
              setSort("relevancia");
              setVisibleCount(PAGE_SIZE);
            }}
          >
            Limpar busca e filtros
          </button>
        </div>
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
