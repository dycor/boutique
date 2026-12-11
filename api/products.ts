import type { FastifyInstance } from "fastify";
import type { Store } from "./store";

export function registerProductRoutes(app: FastifyInstance, store: Store) {
  app.get("/api/products", async () => store.products);

  app.get<{ Params: { id: string } }>("/api/products/:id", async (request, reply) => {
    const product = store.products.find((p) => p.id === request.params.id);
    if (!product) return reply.code(404).send({ error: "Produit introuvable" });
    return product;
  });
}
