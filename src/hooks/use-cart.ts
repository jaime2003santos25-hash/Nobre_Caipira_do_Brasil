"use client";

import { useMemo, useState } from "react";

import {
  addItem,
  changeItemQuantity,
  countItems,
  removeItem,
  type CartItem,
} from "@/lib/cart";
import type { Product } from "@/data/products";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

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
