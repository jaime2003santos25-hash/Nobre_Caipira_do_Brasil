/**
 * Regras puras do carrinho: adicionar, quantidade com limite de estoque, remover, contar e somar o total.
 */
import { isAvailable, products, type Product } from "@/data/products";

export type CartItem = {
  id: Product["id"];
  quantity: number;
};

function maxQuantity(product: Product): number {
  return product.stock === null ? 99 : product.stock;
}

export function addItem(cart: CartItem[], id: Product["id"]): CartItem[] {
  const product = products.find((entry) => entry.id === id);

  if (!product || !isAvailable(product)) {
    return cart;
  }

  const existing = cart.find((item) => item.id === id);

  if (existing) {
    return cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: Math.min(item.quantity + 1, maxQuantity(product)),
          }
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
  const product = products.find((entry) => entry.id === id);
  const limit = product ? maxQuantity(product) : 99;

  return cart
    .map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: Math.min(item.quantity + amount, limit),
          }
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

export function cartSubtotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    // Item sem preço confirmado não entra no total; o valor é confirmado no WhatsApp.
    return product?.price ? total + product.price * item.quantity : total;
  }, 0);
}
