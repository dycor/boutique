# TICKET-142 : filtrer les commandes par statut

1. Un sélecteur « Statut » au-dessus de la liste des commandes, valeur par défaut : tous les statuts.
2. Le filtre est appliqué côté API : `GET /api/orders?status=<statut>`. Statut inconnu : 400.
3. Aucune commande pour le statut choisi : message dédié, le sélecteur reste visible.

Hors périmètre : filtres combinés, pagination, conservation du filtre dans l'URL.
