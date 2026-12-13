# Atelier M4 : serveur MCP « backlog »

Objectif : donner à l'assistant de code un accès au backlog et au wiki produit, pour qu'il retrouve seul le contexte d'un ticket avant de le coder.

## Point de départ

- `src/index.ts` : au début de l'atelier, le serveur démarre en stdio mais n'expose aucun outil.
- `src/backlogClient.ts` : client du service backlog, prêt à l'emploi. Il fournit `searchTickets(query)`, `getTicket(id)`, `listDocs()` et `getDoc(slug)`.
- Le service backlog (`npm run backlog`, port 4000) simule Jira et Confluence. Il exige le jeton `BACKLOG_TOKEN` du fichier `.env`.

Le client lit `BACKLOG_TOKEN` dans l'environnement du serveur MCP. Deux façons de le lui donner :

- le passer par la clé `env` de la configuration de l'assistant ;
- ou charger le `.env` du dépôt au démarrage du serveur, avec `process.loadEnvFile`.

## 1. Exposer les outils

Déclarer trois outils, en lecture seule, avec `server.registerTool` :

| Outil            | Rôle                                                     |
| ---------------- | -------------------------------------------------------- |
| `search_tickets` | Rechercher des tickets par mot-clé                       |
| `get_ticket`     | Lire un ticket : description, commentaires               |
| `get_doc`        | Lire une page du wiki (règles métier, glossaire, design) |

Pourquoi trois : une recherche renvoie un résumé de chaque ticket, le détail se lit ticket par ticket, et les tickets renvoient souvent vers une page du wiki pour les règles métier. Avec un seul outil, l'agent s'arrête en chemin ou va lire les fichiers du dépôt.

Commencer par `search_tickets`, le tester, puis ajouter les deux autres.

C'est à vous de choisir le nom, la description, le schéma d'entrée et les champs renvoyés de chaque outil. Ce sont eux que l'agent lit pour décider quoi appeler.

## Contraintes

- **La description est un prompt.** L'agent choisit l'outil d'après son nom et sa description : dites quand l'appeler.
- **Renvoyer peu, et structuré.** Le service renvoie des champs inutiles (`customFields`, `watchers`…). Ne gardez que ce qui sert à l'agent.
- **Lecture seule.** Aucun outil ne modifie le backlog.
- **Secrets hors du dépôt.** Le jeton reste dans `.env`, qui n'est pas versionné, ou dans l'environnement. Jamais en dur dans le code ni dans la configuration de l'assistant.
- **stdout est réservé au protocole.** Pour journaliser, utiliser `console.error`.
- **Une erreur n'arrête pas le serveur.** Si le service backlog répond mal, l'outil renvoie un message lisible (`isError: true`).

## 2. Construire et brancher

```bash
npm run backlog      # dans un terminal à part : service backlog sur le port 4000
npm run mcp:build    # construit mcp/backlog/dist/index.js
```

Déclarer ensuite le serveur dans l'assistant. Le nom du fichier et ses clés varient selon l'outil :

| Assistant               | Fichier            | Racine         |
| ----------------------- | ------------------ | -------------- |
| Claude Code             | `.mcp.json`        | `"mcpServers"` |
| GitHub Copilot, VS Code | `.vscode/mcp.json` | `"servers"`    |
| Cursor                  | `.cursor/mcp.json` | `"mcpServers"` |

Chaque entrée lance `node` avec le chemin `mcp/backlog/dist/index.js`.

Vérifier que le serveur et ses outils apparaissent dans l'assistant, par exemple avec `/mcp` dans Claude Code.

Après chaque modification de `src/`, relancer `npm run mcp:build`, puis redémarrer le serveur dans l'assistant.

## 3. Le faire utiliser

Dans une nouvelle session, sans citer les outils :

> Implémente le ticket prioritaire lié au panier.

## Critères de réussite

- L'agent appelle les outils de lui-même.
- Il trouve le bon ticket, puis la règle métier du wiki qui le précise.
- Il ne lit pas `backlog/tickets.json` ni `backlog/wiki/` directement dans le dépôt. S'il le fait, retravaillez les descriptions des outils, ou indiquez-les dans le fichier d'instructions du dépôt.
- Les réponses des outils ne contiennent que des champs utiles.

## Bonus

- Exposer les pages du wiki comme resources (`wiki://{slug}`).
- Ajouter un outil de lecture qui filtre les tickets par statut ou par étiquette : le service accepte `?status=` et `?label=` sur `/tickets`.
