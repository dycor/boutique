/**
 * Serveur MCP « backlog » : donne à l'assistant de code l'accès au backlog et au wiki produit.
 *
 * Construire : npm run mcp:build   →   mcp/backlog/dist/index.js
 * Prérequis : le service backlog tourne (npm run backlog) et .env contient BACKLOG_TOKEN.
 * En transport stdio, stdout est réservé au protocole : journaliser avec console.error.
 */
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { backlog, type BacklogTicket } from "./backlogClient.js";

try {
  // Lit le .env à la racine du dépôt, sans écraser les variables déjà définies.
  process.loadEnvFile(new URL("../../../.env", import.meta.url));
} catch {
  // Pas de .env : on s'appuie sur l'environnement fourni par l'assistant.
}

const server = new McpServer({ name: "backlog", version: "1.0.0" });

/** Peu de champs, structurés : l'agent n'a pas besoin des champs techniques de Jira. */
function summarize(ticket: BacklogTicket) {
  return {
    id: ticket.id,
    title: ticket.title,
    status: ticket.status,
    priority: ticket.priority,
    labels: ticket.labels,
  };
}

function detail(ticket: BacklogTicket) {
  const comments = (ticket.comments as { author: string; body: string }[] | undefined) ?? [];
  return {
    ...summarize(ticket),
    description: ticket.description,
    epic: ticket.epic,
    comments: comments.map(({ author, body }) => ({ author, body })),
  };
}

async function respond(produce: () => Promise<unknown>) {
  try {
    const result = await produce();
    const text = typeof result === "string" ? result : JSON.stringify(result, null, 2);
    return { content: [{ type: "text" as const, text }] };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { content: [{ type: "text" as const, text: message }], isError: true };
  }
}

server.registerTool(
  "search_tickets",
  {
    title: "Rechercher dans le backlog",
    description:
      "Recherche des tickets du backlog par mot-clé (identifiant, titre ou description). " +
      "Renvoie identifiant, titre, statut, priorité et étiquettes. Utiliser get_ticket pour le détail.",
    inputSchema: { query: z.string().describe("Mot-clé, par exemple « panier » ou « CMD-201 »") },
    annotations: { readOnlyHint: true },
  },
  async ({ query }) => respond(async () => (await backlog.searchTickets(query)).map(summarize)),
);

server.registerTool(
  "get_ticket",
  {
    title: "Lire un ticket",
    description:
      "Détail d'un ticket du backlog : description, epic, commentaires. " +
      "À appeler avant d'implémenter un ticket.",
    inputSchema: { id: z.string().describe("Identifiant du ticket, par exemple « PANIER-07 »") },
    annotations: { readOnlyHint: true },
  },
  async ({ id }) => respond(async () => detail(await backlog.getTicket(id))),
);

server.registerTool(
  "get_doc",
  {
    title: "Lire une page du wiki",
    description:
      "Lit une page du wiki produit (règles métier, glossaire, design system). " +
      "Pages : regles-commandes, regles-panier, glossaire, design-system. " +
      "À consulter avant d'implémenter ou de modifier une règle métier.",
    inputSchema: {
      slug: z.string().describe("Identifiant de la page, par exemple « regles-panier »"),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ slug }) => respond(async () => (await backlog.getDoc(slug)).content),
);

// Bonus de l'atelier : les pages du wiki exposées aussi comme resources.
server.registerResource(
  "wiki",
  new ResourceTemplate("wiki://{slug}", {
    list: async () => ({
      resources: (await backlog.listDocs()).map(({ slug }) => ({
        uri: `wiki://${slug}`,
        name: slug,
        mimeType: "text/markdown",
      })),
    }),
  }),
  { title: "Wiki produit", description: "Pages du wiki produit", mimeType: "text/markdown" },
  async (uri, { slug }) => ({
    contents: [{ uri: uri.href, text: (await backlog.getDoc(String(slug))).content }],
  }),
);

await server.connect(new StdioServerTransport());
console.error("Serveur MCP backlog démarré (stdio)");
