export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
}

/** Somme des lignes, en centimes. Les montants restent des entiers : jamais de flottants. */
export function computeTotalCents(lines: PricedLine[]): number {
  return lines.reduce((total, line) => total + line.unitPriceCents * line.quantity, 0);
}
