import { formatNaira } from "./format";

export type WhatsAppOrder = {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  deliveryMethod: string;
  deliveryCost: number;
  subtotal: number;
  total: number;
  items: { name: string; qty: number; price: number }[];
};

export function normalizeWhatsAppNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  return digits;
}

export function buildOrderWhatsAppMessage(order: WhatsAppOrder): string {
  const itemLines = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} x${item.qty} — ${formatNaira(item.price * item.qty)}`,
    )
    .join("\n");

  return [
    `Hi J's Deluxe! I just placed an order on the website.`,
    ``,
    `*Order:* ${order.orderNumber}`,
    `*Name:* ${order.customerName}`,
    `*Phone:* ${order.phone}`,
    `*Delivery:* ${order.deliveryMethod}`,
    `*Address:* ${order.address}, ${order.city}, ${order.state}`,
    ``,
    `*Items:*`,
    itemLines,
    ``,
    `Subtotal: ${formatNaira(order.subtotal)}`,
    `Delivery: ${formatNaira(order.deliveryCost)}`,
    `*Total: ${formatNaira(order.total)}*`,
    ``,
    `I'll make the bank transfer now and send my payment receipt here.`,
  ].join("\n");
}

/** A wa.me link that opens a chat with the given number, message pre-filled. */
export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string,
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
