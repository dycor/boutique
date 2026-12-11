# Design system : conventions

- Un dossier par composant : `Nom.tsx`, `Nom.module.css`, `Nom.stories.tsx`, `Nom.test.tsx` si le composant a de la logique, `Nom.figma.tsx` s'il existe dans Figma.
- Exporter le composant dans `src/components/index.ts`.
- Styles : tokens uniquement. Variantes exposées par des props typées (`variant`, `tone`, `size`).
- Accessibilité : libellé pour chaque champ, rôle et nom accessibles, utilisable au clavier.
- Pour créer un composant : skill `nouveau-composant`.
