// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { Order } from "../shared/types";
import { buildServer } from "./server";
import { createStore } from "./store";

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

  it("filtre par statut", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/orders?status=payee" });

    const orders = response.json<Order[]>();
    expect(orders.map((o) => o.id)).toEqual(["CMD-1040", "CMD-1039", "CMD-1038"]);
  });

  it("refuse un statut inconnu", async () => {
    const app = buildServer();
    const response = await app.inject({ method: "GET", url: "/api/orders?status=archivee" });

    expect(response.statusCode).toBe(400);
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

describe("POST /api/orders/:id/cancel", () => {
  function cancel(app: ReturnType<typeof buildServer>, id: string, payload: object) {
    return app.inject({ method: "POST", url: `/api/orders/${id}/cancel`, payload });
  }

  it("annule une commande payée, la rembourse et remet les articles en stock", async () => {
    const store = createStore();
    const app = buildServer(store);
    const stockBefore = store.products.find((p) => p.id === "p01")!.stock;

    const response = await cancel(app, "CMD-1039", { reason: "demande_client" });

    expect(response.statusCode).toBe(200);
    const order = response.json<Order>();
    expect(order.status).toBe("annulee");
    expect(order.cancellation).toMatchObject({ reason: "demande_client", refundCents: 6960 });
    expect(order.cancellation?.cancelledAt).toEqual(expect.any(String));
    expect(store.products.find((p) => p.id === "p01")!.stock).toBe(stockBefore + 3);
  });

  it("ne rembourse rien pour une commande en attente", async () => {
    const app = buildServer();
    const response = await cancel(app, "CMD-1041", { reason: "rupture_stock" });

    expect(response.json<Order>().cancellation?.refundCents).toBe(0);
  });

  it.each(["CMD-1036", "CMD-1031", "CMD-1034"])(
    "refuse d'annuler %s (expédiée, livrée ou déjà annulée)",
    async (id) => {
      const app = buildServer();
      const response = await cancel(app, id, { reason: "demande_client" });

      expect(response.statusCode).toBe(409);
    },
  );

  it("refuse une seconde annulation", async () => {
    const app = buildServer();
    await cancel(app, "CMD-1038", { reason: "demande_client" });
    const response = await cancel(app, "CMD-1038", { reason: "demande_client" });

    expect(response.statusCode).toBe(409);
  });

  it("exige un motif valide", async () => {
    const app = buildServer();

    expect((await cancel(app, "CMD-1038", {})).statusCode).toBe(400);
    expect((await cancel(app, "CMD-1038", { reason: "erreur" })).statusCode).toBe(400);
  });

  it("exige un commentaire pour le motif « autre »", async () => {
    const app = buildServer();

    const without = await cancel(app, "CMD-1038", { reason: "autre" });
    expect(without.statusCode).toBe(400);

    const withComment = await cancel(app, "CMD-1038", { reason: "autre", comment: "Doublon" });
    expect(withComment.json<Order>().cancellation?.comment).toBe("Doublon");
  });

  it("répond 404 pour une commande inconnue", async () => {
    const app = buildServer();
    const response = await cancel(app, "CMD-9999", { reason: "demande_client" });

    expect(response.statusCode).toBe(404);
  });
});
