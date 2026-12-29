/**
 * Monta a mensagem do pedido e o link do WhatsApp com itens, preços, total e dados do cliente.
 */
import { formatPrice, products } from "@/data/products";
import { whatsappNumber } from "@/data/site";
import { cartSubtotal, type CartItem } from "@/lib/cart";

export type CheckoutDetails = {
  customerName: string;
  cep: string;
  address: string;
  houseNumber: string;
  complement?: string;
  notes?: string;
};

export function buildCheckoutMessage(
  cart: CartItem[],
  details: CheckoutDetails,
): string {
  const items = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);

      if (!product) {
        return `${item.quantity}x Produto`;
      }

      const weight = product.weight ? ` (${product.weight})` : "";
      if (product.price === null) {
        return `${item.quantity}x ${product.name}${weight} — preço a confirmar`;
      }
      return `${item.quantity}x ${product.name}${weight} — ${formatPrice(product.price)} cada = ${formatPrice(product.price * item.quantity)}`;
    })
    .join("\n");

  return [
    "Olá! Vim pelo site Nobre Caipira do Brasil e gostaria de fazer um pedido.",
    "",
    "PRODUTOS:",
    items,
    "",
    `Total dos produtos: ${formatPrice(cartSubtotal(cart))}`,
    "",
    `Nome: ${details.customerName}`,
    `CEP: ${details.cep}`,
    `Endereço: ${details.address || "A confirmar"}`,
    `Número da residência: ${details.houseNumber}`,
    ...(details.complement?.trim()
      ? [`Complemento: ${details.complement.trim()}`]
      : []),
    ...(details.notes?.trim()
      ? [`Observação: ${details.notes.trim()}`]
      : []),
    "",
    "Por favor, confirme a disponibilidade dos itens e me informe como seguimos com o pedido.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
