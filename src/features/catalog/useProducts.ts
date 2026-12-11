import type { Product } from "../../../shared/types";
import { useApi } from "../../lib/useApi";

export function useProducts() {
  return useApi<Product[]>("/api/products");
}
