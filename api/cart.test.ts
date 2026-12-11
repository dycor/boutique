// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { Cart, Order } from "../shared/types";
import { buildServer } from "./server";
import { createStore } from "./store";

function addItem(app: ReturnType<typeof buildServer>, productId: string, quantity: number) {
  return app.inject({ method: "POST", url: "/api/cart/items", payload: { productId, quantity } });
}

describe("panier", () => {
  it("est vide au démarrage", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/cart" });

    expect(response.json<Cart>()).toEqual({ items: [], totalCents: 0 });
  });

  it("ajoute un produit et calcule le total en centimes", async () => {
    const app = buildServer();
    await addItem(app, "p01", 2);
    const response = await addItem(app, "p03", 1);

    expect(response.statusCode).toBe(200);
    expect(response.json<Cart>().totalCents).toBe(2 * 1490 + 1290);
  });

  it("cumule les quantités d'un même produit", async () => {
    const app = buildServer();
    await addItem(app, "p01", 1);
    const response = await addItem(app, "p01", 2);

    expect(response.json<Cart>().items).toEqual([
      expect.objectContaining({ productId: "p01", quantity: 3 }),
    ]);
  });

  it("refuse une quantité supérieure au stock", async () => {
    const app = buildServer();
    const response = await addItem(app, "p06", 4);

    expect(response.statusCode).toBe(409);
  });

  it("refuse plus de 5 exemplaires d'un même produit (PANIER-07)", async () => {
    const app = buildServer();
    await addItem(app, "p01", 3);
    const response = await addItem(app, "p01", 3);

    expect(response.statusCode).toBe(409);
    expect(response.json()).toEqual({ error: "Limite de 5 exemplaires par produit atteinte." });
  });

  it("refuse de passer la quantité au-delà de 5 (PANIER-07)", async () => {
    const app = buildServer();
    await addItem(app, "p01", 5);
    const response = await app.inject({
      method: "PATCH",
      url: "/api/cart/items/p01",
      payload: { quantity: 6 },
    });

    expect(response.statusCode).toBe(409);
  });

  it("refuse un produit en rupture", async () => {
    const app = buildServer();
    const response = await addItem(app, "p04", 1);

    expect(response.statusCode).toBe(409);
  });

  it("refuse une quantité nulle", async () => {
    const app = buildServer();
    const response = await addItem(app, "p01", 0);

    expect(response.statusCode).toBe(400);
  });

  it("modifie puis retire un article", async () => {
    const app = buildServer();
    await addItem(app, "p01", 1);

    const patched = await app.inject({
      method: "PATCH",
      url: "/api/cart/items/p01",
      payload: { quantity: 4 },
    });
    expect(patched.json<Cart>().items[0].quantity).toBe(4);

    const deleted = await app.inject({ method: "DELETE", url: "/api/cart/items/p01" });
    expect(deleted.json<Cart>().items).toEqual([]);
  });
});

describe("POST /api/cart/checkout", () => {
  it("crée une commande payée, décrémente le stock et vide le panier", async () => {
    const store = createStore();
    const app = buildServer(store);
    await addItem(app, "p06", 2);

    const response = await app.inject({
      method: "POST",
      url: "/api/cart/checkout",
      payload: { name: "Alice Test", email: "alice@example.com" },
    });

    expect(response.statusCode).toBe(201);
    expect(response.json<Order>()).toMatchObject({
      id: "CMD-1043",
      status: "payee",
      totalCents: 2 * 2290,
    });
    expect(store.products.find((p) => p.id === "p06")?.stock).toBe(1);
    expect(store.cart).toEqual([]);
  });

  it("refuse un panier vide", async () => {
    const app = buildServer();
    const response = await app.inject({
      method: "POST",
      url: "/api/cart/checkout",
      payload: { name: "Alice Test", email: "alice@example.com" },
    });

    expect(response.statusCode).toBe(400);
  });
});
