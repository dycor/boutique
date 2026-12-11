/** Client du service backlog (npm run backlog). Prêt à l'emploi pour vos outils MCP. */

const baseUrl = process.env.BACKLOG_URL ?? "http://localhost:4000";

async function call<T>(path: string): Promise<T> {
  const token = process.env.BACKLOG_TOKEN;
  if (!token) throw new Error("BACKLOG_TOKEN manquant dans l'environnement du serveur MCP");

  const response = await fetch(`${baseUrl}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Backlog : erreur ${response.status} sur ${path}`);
  return (await response.json()) as T;
}

export interface BacklogTicket {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  labels: string[];
  [field: string]: unknown;
}

export const backlog = {
  searchTickets: (query: string) =>
    call<BacklogTicket[]>(`/tickets?q=${encodeURIComponent(query)}`),
  getTicket: (id: string) => call<BacklogTicket>(`/tickets/${encodeURIComponent(id)}`),
  listDocs: () => call<{ slug: string }[]>("/docs"),
  getDoc: (slug: string) =>
    call<{ slug: string; content: string }>(`/docs/${encodeURIComponent(slug)}`),
};
