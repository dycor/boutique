/** Règles du panier : voir le wiki (regles-panier) et docs/tickets/PANIER-07.md. */

export const MAX_QUANTITY_PER_PRODUCT = 5;

/** Renvoie un message d'erreur si la quantité demandée n'est pas autorisée, sinon undefined. */
export function quantityError(quantity: number, stock: number): string | undefined {
  if (quantity > MAX_QUANTITY_PER_PRODUCT) {
    return `Limite de ${MAX_QUANTITY_PER_PRODUCT} exemplaires par produit atteinte.`;
  }
  if (quantity > stock) return "Stock insuffisant";
  return undefined;
}
