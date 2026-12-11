import { describe, expect, it } from "vitest";
import { canCancel, refundCentsFor, validateCancellation } from "./orderRules";

describe("canCancel", () => {
  it.each(["en_attente", "payee"] as const)("autorise l'annulation d'une commande %s", (status) => {
    expect(canCancel({ status })).toBe(true);
  });

  it.each(["expediee", "livree", "annulee"] as const)(
    "refuse l'annulation d'une commande %s",
    (status) => {
      expect(canCancel({ status })).toBe(false);
    },
  );
});

describe("refundCentsFor", () => {
  it("rembourse intégralement une commande payée", () => {
    expect(refundCentsFor({ status: "payee", totalCents: 6960 })).toBe(6960);
  });

  it("ne rembourse rien pour une commande en attente de paiement", () => {
    expect(refundCentsFor({ status: "en_attente", totalCents: 2290 })).toBe(0);
  });
});

describe("validateCancellation", () => {
  it("accepte un motif sans commentaire", () => {
    expect(validateCancellation("demande_client")).toBeUndefined();
  });

  it("exige un commentaire pour le motif « autre »", () => {
    expect(validateCancellation("autre")).toMatch(/commentaire est obligatoire/);
    expect(validateCancellation("autre", "   ")).toMatch(/commentaire est obligatoire/);
    expect(validateCancellation("autre", "Doublon de commande")).toBeUndefined();
  });

  it("limite le commentaire à 500 caractères", () => {
    expect(validateCancellation("autre", "x".repeat(501))).toMatch(/500 caractères/);
  });
});
