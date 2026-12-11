# API : conventions REST

- Une ressource = un fichier `api/<ressource>.ts` qui exporte `register<Ressource>Routes(app, store)`, branché dans `server.ts`.
- Routes sous `/api`, noms au pluriel. Action métier : `POST /api/<ressource>/:id/<action>`.
- Valider le corps et la query avec un schéma JSON Fastify.
- Erreurs : `{ "error": "message en français" }`. 400 entrée invalide, 404 introuvable, 409 règle métier non respectée.
- Règles métier dans `shared/` ; la route orchestre et ne décide pas.
- Tests : `buildServer()` et `app.inject`, un `createStore()` neuf par test, fichier commençant par `// @vitest-environment node`.
