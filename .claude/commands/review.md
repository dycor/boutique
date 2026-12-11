---
description: Relire les changements de la branche selon les règles du dépôt
---

Relis les changements de la branche courante par rapport à `main` (`git diff main...HEAD`, plus les fichiers non commités).
Applique les règles de `AGENTS.md` et des `AGENTS.md` des dossiers touchés.
Ne signale que les problèmes réels : bug, règle du dépôt enfreinte, test manquant, modifié ou supprimé, faille de sécurité.
Format : une ligne par problème, `fichier:ligne — problème — correction proposée`. Si tout est bon, dis-le en une phrase.
