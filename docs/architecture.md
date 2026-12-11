# Architecture

```
src/            Front React (Vite)
  app/          Routes et mise en page
  components/   Design system : un dossier par composant (composant, styles, story, test)
  features/     Écrans par domaine : catalog, cart, orders
  lib/          Client HTTP, formatage, hooks partagés
  tokens/       Design tokens (tokens.json → tokens.css)
api/            API REST Fastify, données en mémoire (api/data/seed.json)
shared/         Types et calculs partagés entre front et API
backlog/        Faux service backlog + wiki (joue Jira et Confluence)
mcp/backlog/    Serveur MCP qui expose le backlog aux assistants de code
tests/          Configuration de test, fixtures, tests visuels Playwright
```

- Le front appelle l'API via le proxy Vite : `/api/*` → `http://localhost:3001`.
- Les données sont réinitialisées à chaque redémarrage de l'API.
