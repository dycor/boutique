import { readFileSync } from "node:fs";
import type { Order, Product } from "../shared/types";

export interface StoredCartItem {
  productId: string;
  quantity: number;
}

export interface Store {
  products: Product[];
  orders: Order[];
  cart: StoredCartItem[];
}

interface Seed {
  products: Product[];
  orders: Order[];
}

const seedUrl = new URL("./data/seed.json", import.meta.url);

/** Crée un magasin en mémoire à partir des données de démo. Chaque appel repart de zéro. */
export function createStore(): Store {
  const seed = JSON.parse(readFileSync(seedUrl, "utf8")) as Seed;
  return { products: seed.products, orders: seed.orders, cart: [] };
}
