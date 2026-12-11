import Fastify from "fastify";
import { registerCartRoutes } from "./cart";
import { registerOrderRoutes } from "./orders";
import { registerProductRoutes } from "./products";
import { createStore, type Store } from "./store";

export function buildServer(store: Store = createStore()) {
  const app = Fastify();
  registerProductRoutes(app, store);
  registerCartRoutes(app, store);
  registerOrderRoutes(app, store);
  return app;
}
