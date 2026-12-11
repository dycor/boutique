import type { CancellationReason, Order, OrderStatus } from "./types";

/** Règles d'annulation : voir docs/tickets/CMD-201.md. */

export const CANCELLATION_REASONS: Record<CancellationReason, string> = {
  demande_client: "Demande du client",
  rupture_stock: "Rupture de stock",
  fraude_suspectee: "Suspicion de fraude",
  autre: "Autre",
};

export const CANCELLATION_COMMENT_MAX_LENGTH = 500;

const CANCELLABLE_STATUSES: OrderStatus[] = ["en_attente", "payee"];

export function canCancel(order: Pick<Order, "status">): boolean {
  return CANCELLABLE_STATUSES.includes(order.status);
}

/** Montant à rembourser si la commande est annulée maintenant, en centimes. */
export function refundCentsFor(order: Pick<Order, "status" | "totalCents">): number {
  return order.status === "payee" ? order.totalCents : 0;
}

/** Renvoie un message d'erreur si la demande d'annulation est incomplète, sinon undefined. */
export function validateCancellation(reason: CancellationReason, comment?: string) {
  if (reason === "autre" && !comment?.trim()) {
    return "Un commentaire est obligatoire pour le motif « Autre ».";
  }
  if (comment && comment.length > CANCELLATION_COMMENT_MAX_LENGTH) {
    return `Le commentaire ne doit pas dépasser ${CANCELLATION_COMMENT_MAX_LENGTH} caractères.`;
  }
  return undefined;
}
