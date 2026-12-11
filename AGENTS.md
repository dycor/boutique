# Boutique

Boutique en ligne : catalogue, panier, back-office des commandes. Front React + Vite, API Fastify, design system maison.

## Commandes

- `npm run dev` : front (http://localhost:5173) et API (http://localhost:3001)
- `npm test` : Vitest (unitaires, composants, API)
- `npm run lint` : ESLint et Prettier ; `npm run format` corrige le formatage
- `npm run typecheck` : TypeScript
- `npm run test:visual` : captures Playwright

Avant de rendre la main : `npm run lint && npm run typecheck && npm test` passent.

## Architecture

- `src/features/<domaine>/` : écrans et hooks par domaine (catalog, cart, orders)
- `src/components/` : design system, voir `src/components/AGENTS.md`
- `api/` : routes Fastify par ressource, voir `api/AGENTS.md`
- `shared/` : types et règles métier partagés entre front et API. Une règle métier vit ici, jamais dans un composant.
- Règles métier détaillées : wiki du backlog (`backlog/wiki/`). Critères d'acceptation : `docs/tickets/`.

## Conventions

- Montants : entiers en centimes TTC partout. Affichage avec `formatPrice` (`src/lib/formatPrice.ts`). Jamais de `toFixed`, jamais de flottants.
- Dates : `formatDate` (`src/lib/formatDate.ts`).
- Appels HTTP côté front : `api` (`src/lib/api.ts`) et le hook `useApi`. Jamais de `fetch` direct dans un composant.
- Interface : réutiliser les composants de `src/components` avant d'en créer un. Aucune couleur, taille ni espacement en dur : tokens uniquement (`var(--…)`).
- Chaque écran gère les états chargement, erreur et vide.
- Textes de l'interface en français.
- Nouvelle dépendance : la signaler et la justifier avant de l'ajouter.

## Backlog et wiki (serveur MCP `backlog`)

- Outils : `search_tickets`, `get_ticket`, `get_doc` (pages : regles-commandes, regles-panier, glossaire, design-system).
- Avant d'implémenter un ticket : lire le ticket avec `get_ticket` et les pages du wiki qu'il cite.
- Prérequis : `npm run backlog` dans un terminal et `npm run mcp:build` après toute modification de `mcp/backlog/src`.

## Intégrer une maquette Figma

- Récupérer la maquette par le serveur MCP de Figma ; les composants reliés par Code Connect se réutilisent tels quels.
- Lister les composants et tokens à réutiliser avant d'écrire du code.
- Vérifier visuellement : `npm run test:visual`, puis comparer à la capture Figma et corriger les écarts.

Checklist avant de rendre un écran :

- [ ] Aucune couleur ni taille en dur
- [ ] Composants existants réutilisés, variantes passées par les props
- [ ] États vide, chargement et erreur présents
- [ ] Responsive vérifié à 375 px et à 1280 px
- [ ] Libellés, contrastes, navigation clavier
- [ ] Story ajoutée ou mise à jour pour tout composant modifié
- [ ] Capture comparée à la maquette

## Méthode

- Ticket flou : poser ses questions avant de coder (commande `/griller`), écrire les critères dans `docs/tickets/<ID>.md`.
- Proposer un plan (fichiers touchés, tests prévus, hors périmètre) et attendre sa validation avant d'implémenter.
- Écrire les tests d'abord, à partir des critères d'acceptation.

## Tests

- Tests à côté du code : `Composant.test.tsx`, `api/<ressource>.test.ts`, `shared/<module>.test.ts`.
- Une règle métier = au moins un test.

## Revue de code (`/review` et job CI)

- Signaler en priorité : règle de ce fichier enfreinte, test supprimé ou affaibli, secret dans le code, montant en flottant, composant recréé, valeur en dur.
- Ne pas commenter le formatage ni ce que vérifient déjà ESLint, Prettier et TypeScript.
- La revue IA commente, elle ne bloque pas : un humain décide du merge.

## Interdits

- Modifier ou supprimer un test existant pour le faire passer. Si un test semble faux : s'arrêter et le signaler.
- Secrets, jetons ou clés dans le code : variables d'environnement (`.env`, non versionné).
- Modifier `src/tokens/tokens.css` à la main : modifier `tokens.json` puis `npm run tokens`.
