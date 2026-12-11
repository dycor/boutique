import { describe, expect, it } from "vitest";
import { computeTotalCents } from "./pricing";

describe("computeTotalCents", () => {
  it("additionne prix unitaire × quantité", () => {
    expect(
      computeTotalCents([
        { unitPriceCents: 1490, quantity: 2 },
        { unitPriceCents: 1290, quantity: 1 },
      ]),
    ).toBe(4270);
  });

  it("renvoie 0 pour une liste vide", () => {
    expect(computeTotalCents([])).toBe(0);
  });
});
