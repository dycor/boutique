import type { FastifyInstance } from "fastify";
import { quantityError } from "../shared/cartRules";
import { computeTotalCents } from "../shared/pricing";
import type { Cart, Order } from "../shared/types";
import type { Store } from "./store";

const quantitySchema = { type: "integer", minimum: 1 } as const;

export function toCart(store: Store): Cart {
  const items = store.cart.map((item) => {
    const product = store.products.find((p) => p.id === item.productId)!;
    return {
      productId: product.id,
      productName: product.name,
      unitPriceCents: product.priceCents,
      quantity: item.quantity,
    };
  });
  return { items, totalCents: computeTotalCents(items) };
}

function nextOrderId(store: Store): string {
  const max = Math.max(0, ...store.orders.map((o) => Number(o.id.replace("CMD-", ""))));
  return `CMD-${max + 1}`;
}

export function registerCartRoutes(app: FastifyInstance, store: Store) {
  app.get("/api/cart", async () => toCart(store));

  app.post<{ Body: { productId: string; quantity: number } }>(
    "/api/cart/items",
    {
      schema: {
        body: {
          type: "object",
          required: ["productId", "quantity"],
          properties: { productId: { type: "string" }, quantity: quantitySchema },
        },
      },
    },
    async (request, reply) => {
      const { productId, quantity } = request.body;
      const product = store.products.find((p) => p.id === productId);
      if (!product) return reply.code(404).send({ error: "Produit introuvable" });

      const existing = store.cart.find((item) => item.productId === productId);
      const wanted = (existing?.quantity ?? 0) + quantity;
      const error = quantityError(wanted, product.stock);
      if (error) return reply.code(409).send({ error });

      if (existing) existing.quantity = wanted;
      else store.cart.push({ productId, quantity });
      return toCart(store);
    },
  );

  app.patch<{ Params: { productId: string }; Body: { quantity: number } }>(
    "/api/cart/items/:productId",
    {
      schema: {
        body: {
          type: "object",
          required: ["quantity"],
          properties: { quantity: quantitySchema },
        },
      },
    },
    async (request, reply) => {
      const item = store.cart.find((i) => i.productId === request.params.productId);
      if (!item) return reply.code(404).send({ error: "Article absent du panier" });

      const product = store.products.find((p) => p.id === item.productId)!;
      const error = quantityError(request.body.quantity, product.stock);
      if (error) return reply.code(409).send({ error });
      item.quantity = request.body.quantity;
      return toCart(store);
    },
  );

  app.delete<{ Params: { productId: string } }>("/api/cart/items/:productId", async (request) => {
    store.cart = store.cart.filter((i) => i.productId !== request.params.productId);
    return toCart(store);
  });

  app.post<{ Body: { name: string; email: string } }>(
    "/api/cart/checkout",
    {
      schema: {
        body: {
          type: "object",
          required: ["name", "email"],
          properties: {
            name: { type: "string", minLength: 1 },
            email: { type: "string", pattern: "^[^@\\s]+@[^@\\s]+$" },
          },
        },
      },
    },
    async (request, reply) => {
      const cart = toCart(store);
      if (cart.items.length === 0) return reply.code(400).send({ error: "Le panier est vide" });

      for (const item of cart.items) {
        const product = store.products.find((p) => p.id === item.productId)!;
        product.stock -= item.quantity;
      }

      const order: Order = {
        id: nextOrderId(store),
        createdAt: new Date().toISOString(),
        customer: { name: request.body.name, email: request.body.email },
        status: "payee",
        lines: cart.items,
        totalCents: cart.totalCents,
      };
      store.orders.push(order);
      store.cart = [];
      return reply.code(201).send(order);
    },
  );
}
