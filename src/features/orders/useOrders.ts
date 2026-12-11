import type { Order, OrderStatus } from "../../../shared/types";
import { useApi } from "../../lib/useApi";

export function useOrders(status?: OrderStatus) {
  return useApi<Order[]>(status ? `/api/orders?status=${status}` : "/api/orders");
}
