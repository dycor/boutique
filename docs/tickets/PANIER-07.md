# PANIER-07 : limiter la quantité par produit

Source : ticket PANIER-07 et page wiki `regles-panier`, lus via le serveur MCP backlog.

1. 5 exemplaires maximum par produit et par panier, quel que soit le stock.
2. La limite s'applique à l'ajout depuis le catalogue (cumul compris) et au changement de quantité dans le panier. Au-delà, l'API répond 409 avec « Limite de 5 exemplaires par produit atteinte. »
3. La règle du stock reste appliquée.
4. Dans le panier, le bouton « + » est désactivé à 5 exemplaires et la limite est rappelée.
