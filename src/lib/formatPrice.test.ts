import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

// Intl utilise des espaces insécables : on les normalise pour comparer.
const normalize = (value: string) => value.replace(/\s/g, " ");

describe("formatPrice", () => {
  it("convertit les centimes en euros", () => {
    expect(normalize(formatPrice(1990))).toBe("19,90 €");
  });

  it("sépare les milliers", () => {
    expect(normalize(formatPrice(123456))).toBe("1 234,56 €");
  });

  it("affiche zéro", () => {
    expect(normalize(formatPrice(0))).toBe("0,00 €");
  });
});
