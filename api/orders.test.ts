// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { Order } from "../shared/types";
import { buildServer } from "./server";

describe("GET /api/orders", () => {
  it("renvoie toutes les commandes, les plus récentes d'abord", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/orders" });

    expect(response.statusCode).toBe(200);
    const orders = response.json<Order[]>();
    expect(orders).toHaveLength(12);
    expect(orders[0].id).toBe("CMD-1042");
    expect(orders.at(-1)?.id).toBe("CMD-1031");
  });
});

describe("GET /api/orders/:id", () => {
  it("renvoie la commande demandée", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/orders/CMD-1038" });

    expect(response.statusCode).toBe(200);
    expect(response.json<Order>()).toMatchObject({ id: "CMD-1038", status: "payee" });
  });

  it("répond 404 pour une référence inconnue", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/orders/CMD-9999" });

    expect(response.statusCode).toBe(404);
  });
});
