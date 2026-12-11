/**
 * Serveur MCP « backlog » : squelette de départ de l'atelier du module 4.
 * Il démarre, mais n'expose encore aucun outil.
 *
 * Construire : npm run mcp:build   →   mcp/backlog/dist/index.js
 * Important : en transport stdio, stdout est réservé au protocole. Pour journaliser, utiliser console.error.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({ name: "backlog", version: "1.0.0" });

// Atelier M4 : déclarer ici vos outils avec server.registerTool(...).
// Le client du service backlog est prêt dans ./backlogClient.ts.

await server.connect(new StdioServerTransport());
console.error("Serveur MCP backlog démarré (stdio)");
