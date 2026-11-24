import type { Product } from "@/data/products";

export type CartItem = {
  id: Product["id"];
  quantity: number;
};

export function addItem(cart: CartItem[], id: Product["id"]): CartItem[] {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    return cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }

  return [...cart, { id, quantity: 1 }];
}

export function changeItemQuantity(
  cart: CartItem[],
  id: Product["id"],
  amount: number,
): CartItem[] {
  return cart
    .map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item,
    )
    .filter((item) => item.quantity > 0);
}

export function removeItem(
  cart: CartItem[],
  id: Product["id"],
): CartItem[] {
  return cart.filter((item) => item.id !== id);
}

export function countItems(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.quantity, 0);
}
