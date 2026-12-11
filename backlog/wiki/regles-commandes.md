# Règles métier : commandes

_Page maintenue par l'équipe produit. Dernière mise à jour : 1er décembre 2026._

## Statuts

| Statut       | Signification                                 |
| ------------ | --------------------------------------------- |
| `en_attente` | Commande créée, paiement non confirmé         |
| `payee`      | Paiement confirmé, en préparation             |
| `expediee`   | Remise au transporteur                        |
| `livree`     | Livraison confirmée par le transporteur       |
| `annulee`    | Commande annulée, plus aucune action possible |

Transitions normales : `en_attente` → `payee` → `expediee` → `livree`.

## Annulation

- Une commande ne peut plus être annulée une fois remise au transporteur.
- Une commande payée et annulée est remboursée intégralement, sur le moyen de paiement d'origine.
- Les articles d'une commande annulée sont remis en stock.
- Le service client doit pouvoir retrouver pourquoi une commande a été annulée. Motifs utilisés aujourd'hui : demande du client, rupture de stock, suspicion de fraude, autre.

## Montants

- Tous les montants sont TTC et stockés en centimes (entiers).
- TVA unique de 20 % sur tout le catalogue.
