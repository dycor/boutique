/** Types partagés entre le front (src/) et l'API (api/). */

export const ORDER_STATUSES = ["en_attente", "payee", "expediee", "livree", "annulee"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type CancellationReason = "demande_client" | "rupture_stock" | "fraude_suspectee" | "autre";

export interface Cancellation {
  reason: CancellationReason;
  comment?: string;
  /** Date ISO 8601. */
  cancelledAt: string;
  /** Montant remboursé en centimes. */
  refundCents: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  /** Prix TTC en centimes. */
  priceCents: number;
  stock: number;
}

export interface Customer {
  name: string;
  email: string;
}

export interface OrderLine {
  productId: string;
  productName: string;
  /** Prix unitaire TTC en centimes, figé au moment de la commande. */
  unitPriceCents: number;
  quantity: number;
}

export interface Order {
  /** Référence lisible, par exemple "CMD-1042". */
  id: string;
  /** Date ISO 8601. */
  createdAt: string;
  customer: Customer;
  status: OrderStatus;
  lines: OrderLine[];
  /** Total TTC en centimes. */
  totalCents: number;
  /** Présent uniquement si la commande a été annulée. */
  cancellation?: Cancellation;
}

export interface CartItem {
  productId: string;
  productName: string;
  unitPriceCents: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalCents: number;
}
