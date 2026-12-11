/**
 * Faux service « backlog + wiki », qui joue le rôle de Jira et Confluence pendant la formation.
 * Démarrage : npm run backlog (port 4000). Authentification par jeton : variable BACKLOG_TOKEN.
 */
import Fastify from "fastify";
import { readdirSync, readFileSync } from "node:fs";

try {
  process.loadEnvFile(".env");
} catch {
  // Pas de fichier .env : on s'appuie sur les variables déjà définies.
}

const token = process.env.BACKLOG_TOKEN;
if (!token) {
  console.error("BACKLOG_TOKEN manquant. Copiez .env.example vers .env puis relancez.");
  process.exit(1);
}

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  labels: string[];
  [field: string]: unknown;
}

const tickets = JSON.parse(
  readFileSync(new URL("./tickets.json", import.meta.url), "utf8"),
) as Ticket[];
const wikiDir = new URL("./wiki/", import.meta.url);

const app = Fastify();

app.addHook("onRequest", async (request, reply) => {
  if (request.headers.authorization !== `Bearer ${token}`) {
    return reply.code(401).send({ error: "Jeton invalide ou absent" });
  }
});

app.get<{ Querystring: { q?: string; status?: string; label?: string } }>(
  "/tickets",
  async (request) => {
    const { q, status, label } = request.query;
    const needle = q?.toLowerCase();
    return tickets.filter(
      (t) =>
        (!needle || `${t.id} ${t.title} ${t.description}`.toLowerCase().includes(needle)) &&
        (!status || t.status === status) &&
        (!label || t.labels.includes(label)),
    );
  },
);

app.get<{ Params: { id: string } }>("/tickets/:id", async (request, reply) => {
  const ticket = tickets.find((t) => t.id === request.params.id);
  if (!ticket) return reply.code(404).send({ error: "Ticket introuvable" });
  return ticket;
});

app.get("/docs", async () =>
  readdirSync(wikiDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({ slug: file.replace(/\.md$/, "") })),
);

app.get<{ Params: { slug: string } }>("/docs/:slug", async (request, reply) => {
  if (!/^[a-z0-9-]+$/.test(request.params.slug)) {
    return reply.code(400).send({ error: "Identifiant invalide" });
  }
  try {
    const content = readFileSync(new URL(`${request.params.slug}.md`, wikiDir), "utf8");
    return { slug: request.params.slug, content };
  } catch {
    return reply.code(404).send({ error: "Page introuvable" });
  }
});

const port = Number(process.env.BACKLOG_PORT ?? 4000);
await app.listen({ port, host: "127.0.0.1" });
console.log(`Backlog prêt sur http://localhost:${port}`);
