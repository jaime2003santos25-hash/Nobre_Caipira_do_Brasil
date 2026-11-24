import { products } from "@/data/products";
import { whatsappNumber } from "@/data/site";
import type { CartItem } from "@/lib/cart";

export type CheckoutDetails = {
  customerName: string;
  cep: string;
  address: string;
  houseNumber: string;
};

export function buildCheckoutMessage(
  cart: CartItem[],
  details: CheckoutDetails,
): string {
  const items = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return `${item.quantity}x ${product?.name ?? "Produto"}`;
    })
    .join("\n");

  return [
    "Olá! Vim pelo site Nobre Caipira do Brasil e gostaria de fazer um pedido.",
    "",
    "PRODUTOS:",
    items,
    "",
    `Nome: ${details.customerName}`,
    `CEP: ${details.cep}`,
    `Endereço: ${details.address || "A confirmar"}`,
    `Número da residência: ${details.houseNumber}`,
    "",
    "Por favor, me informe os preços, a disponibilidade e o valor da entrega.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
