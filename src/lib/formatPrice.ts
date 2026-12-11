const formatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

/**
 * Formate un montant en centimes (entier) en euros.
 * Exemple : formatPrice(1990) renvoie "19,90 €".
 */
export function formatPrice(cents: number): string {
  return formatter.format(cents / 100);
}
