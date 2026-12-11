import type { Order } from "../../../shared/types";
import { useApi } from "../../lib/useApi";

export function useOrders() {
  return useApi<Order[]>("/api/orders");
}
