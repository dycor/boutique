# Design system : conventions

- Un dossier par composant : `Nom.tsx`, `Nom.module.css`, `Nom.stories.tsx`, `Nom.test.tsx` si le composant a de la logique, `Nom.figma.tsx` s'il existe dans Figma.
- Exporter le composant dans `src/components/index.ts`.
- Styles : tokens uniquement. Variantes exposées par des props typées (`variant`, `tone`, `size`).
- Accessibilité : libellé pour chaque champ, rôle et nom accessibles, utilisable au clavier.
- Variante présente dans la maquette mais absente du code : la signaler à l'équipe design, puis l'ajouter au composant (story et Code Connect compris). Jamais de variante recréée localement dans un écran.
- Pour créer un composant : skill `nouveau-composant`.
