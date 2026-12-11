---
name: nouveau-composant
description: Créer un composant du design system Boutique (composant, styles, story, test, Code Connect). À utiliser dès qu'il faut un nouveau composant ou une nouvelle variante dans src/components.
---

# Nouveau composant du design system

1. Vérifier qu'aucun composant de `src/components` ne couvre déjà le besoin, au besoin avec une nouvelle variante. Dans le doute, demander.
2. Lire les tokens disponibles dans `src/tokens/tokens.json`.
3. Créer `src/components/<Nom>/` à partir de [template.tsx](template.tsx) : `<Nom>.tsx`, `<Nom>.module.css`, `<Nom>.stories.tsx` (une story par variante et par état), `<Nom>.test.tsx` si le composant a de la logique.
4. Exporter le composant dans `src/components/index.ts`.
5. Si le composant existe dans Figma, ajouter `<Nom>.figma.tsx` (Code Connect) sur le modèle de `Button.figma.tsx`.
6. Valider avec [checklist.md](checklist.md), puis lancer `npm run lint && npm run typecheck && npm test`.
