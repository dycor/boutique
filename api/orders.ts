import type { FastifyInstance } from "fastify";
import type { Store } from "./store";

export function registerOrderRoutes(app: FastifyInstance, store: Store) {
  app.get("/api/orders", async () =>
    [...store.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

  app.get<{ Params: { id: string } }>("/api/orders/:id", async (request, reply) => {
    const order = store.orders.find((o) => o.id === request.params.id);
    if (!order) return reply.code(404).send({ error: "Commande introuvable" });
    return order;
  });
}
