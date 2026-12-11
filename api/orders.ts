import type { FastifyInstance } from "fastify";
import {
  CANCELLATION_COMMENT_MAX_LENGTH,
  CANCELLATION_REASONS,
  canCancel,
  refundCentsFor,
  validateCancellation,
} from "../shared/orderRules";
import { ORDER_STATUSES, type CancellationReason, type OrderStatus } from "../shared/types";
import type { Store } from "./store";

export function registerOrderRoutes(app: FastifyInstance, store: Store) {
  app.get<{ Querystring: { status?: OrderStatus } }>(
    "/api/orders",
    {
      schema: {
        querystring: {
          type: "object",
          properties: { status: { type: "string", enum: [...ORDER_STATUSES] } },
        },
      },
    },
    async (request) => {
      const { status } = request.query;
      return store.orders
        .filter((order) => !status || order.status === status)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
  );

  app.get<{ Params: { id: string } }>("/api/orders/:id", async (request, reply) => {
    const order = store.orders.find((o) => o.id === request.params.id);
    if (!order) return reply.code(404).send({ error: "Commande introuvable" });
    return order;
  });

  app.post<{ Params: { id: string }; Body: { reason: CancellationReason; comment?: string } }>(
    "/api/orders/:id/cancel",
    {
      schema: {
        body: {
          type: "object",
          required: ["reason"],
          properties: {
            reason: { type: "string", enum: Object.keys(CANCELLATION_REASONS) },
            comment: { type: "string", maxLength: CANCELLATION_COMMENT_MAX_LENGTH },
          },
        },
      },
    },
    async (request, reply) => {
      const order = store.orders.find((o) => o.id === request.params.id);
      if (!order) return reply.code(404).send({ error: "Commande introuvable" });
      if (!canCancel(order)) {
        return reply.code(409).send({ error: "Cette commande ne peut plus être annulée." });
      }

      const { reason } = request.body;
      const comment = request.body.comment?.trim() || undefined;
      const invalid = validateCancellation(reason, comment);
      if (invalid) return reply.code(400).send({ error: invalid });

      for (const line of order.lines) {
        const product = store.products.find((p) => p.id === line.productId);
        if (product) product.stock += line.quantity;
      }
      order.cancellation = {
        reason,
        comment,
        cancelledAt: new Date().toISOString(),
        refundCents: refundCentsFor(order),
      };
      order.status = "annulee";
      return order;
    },
  );
}
