import type { Order } from "../../../shared/types";
import { useApi } from "../../lib/useApi";

export function useOrder(id: string) {
  return useApi<Order>(`/api/orders/${encodeURIComponent(id)}`);
}
