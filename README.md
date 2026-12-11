# Boutique

Petite boutique en ligne : catalogue, panier, back-office des commandes, et son design system.

## Démarrer

```bash
npm install
cp .env.example .env   # puis renseigner BACKLOG_TOKEN
npm run dev            # front sur http://localhost:5173, API sur http://localhost:3001
```

## Commandes

| Commande              | Rôle                                                  |
| --------------------- | ----------------------------------------------------- |
| `npm run dev`         | Front et API en mode développement                    |
| `npm test`            | Tests unitaires et d'API (Vitest)                     |
| `npm run lint`        | ESLint et Prettier                                    |
| `npm run typecheck`   | Vérification TypeScript                               |
| `npm run storybook`   | Design system dans Storybook (http://localhost:6006)  |
| `npm run test:visual` | Captures d'écran Playwright                           |
| `npm run tokens`      | Régénère `src/tokens/tokens.css` depuis `tokens.json` |
| `npm run backlog`     | Service backlog + wiki local (http://localhost:4000)  |
| `npm run mcp:build`   | Construit le serveur MCP `mcp/backlog`                |

Structure du dépôt : [docs/architecture.md](docs/architecture.md).
