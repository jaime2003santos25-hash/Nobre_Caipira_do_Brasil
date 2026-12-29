"use client";

/**
 * Hook do carrinho: guarda os itens, persiste no navegador e expõe adicionar, alterar quantidade e remover.
 */

import { useEffect, useMemo, useState } from "react";

import {
  addItem,
  changeItemQuantity,
  countItems,
  removeItem,
  type CartItem,
} from "@/lib/cart";
import { isAvailable, products, type Product } from "@/data/products";

const STORAGE_KEY = "nobre-caipira-carrinho-v1";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        const valid = parsed.filter((item) => {
          const product = products.find((entry) => entry.id === item.id);
          return (
            product &&
            isAvailable(product) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
          );
        });
        const frame = window.requestAnimationFrame(() => {
          setItems(valid);
          setLoaded(true);
        });
        return () => window.cancelAnimationFrame(frame);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    const frame = window.requestAnimationFrame(() => setLoaded(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (loaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, loaded]);

  const count = useMemo(() => countItems(items), [items]);

  function add(id: Product["id"]) {
    setItems((current) => addItem(current, id));
  }

  function changeQuantity(id: Product["id"], amount: number) {
    setItems((current) => changeItemQuantity(current, id, amount));
  }

  function remove(id: Product["id"]) {
    setItems((current) => removeItem(current, id));
  }

  return { items, count, add, changeQuantity, remove };
}
