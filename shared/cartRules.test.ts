import { describe, expect, it } from "vitest";
import { MAX_QUANTITY_PER_PRODUCT, quantityError } from "./cartRules";

describe("quantityError", () => {
  it("accepte jusqu'à 5 exemplaires si le stock suffit", () => {
    expect(quantityError(MAX_QUANTITY_PER_PRODUCT, 40)).toBeUndefined();
  });

  it("refuse au-delà de 5 exemplaires, même avec du stock", () => {
    expect(quantityError(6, 40)).toBe("Limite de 5 exemplaires par produit atteinte.");
  });

  it("refuse au-delà du stock", () => {
    expect(quantityError(4, 3)).toBe("Stock insuffisant");
  });
});
