import type { CancellationReason, Order } from "../../../shared/types";
import { api } from "../../lib/api";

export function cancelOrder(id: string, reason: CancellationReason, comment?: string) {
  return api.post<Order>(`/api/orders/${encodeURIComponent(id)}/cancel`, { reason, comment });
}
