import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Cart } from "../../../shared/types";
import { mockFetch } from "../../../tests/mockFetch";
import { CartPage } from "./CartPage";

function cartWith(quantity: number): Cart {
  return {
    items: [
      { productId: "p01", productName: "Carnet pointillé A5", unitPriceCents: 1490, quantity },
    ],
    totalCents: 1490 * quantity,
  };
}

function renderPage() {
  return render(
    <MemoryRouter>
      <CartPage />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("CartPage", () => {
  it("permet d'ajouter un exemplaire sous la limite", async () => {
    mockFetch(cartWith(4));
    renderPage();

    expect(
      await screen.findByRole("button", { name: "Ajouter un Carnet pointillé A5" }),
    ).toBeEnabled();
  });

  it("bloque l'ajout à 5 exemplaires (PANIER-07)", async () => {
    mockFetch(cartWith(5));
    renderPage();

    expect(
      await screen.findByRole("button", { name: "Ajouter un Carnet pointillé A5" }),
    ).toBeDisabled();
    expect(screen.getByText("5 exemplaires maximum par produit.")).toBeInTheDocument();
  });

  it("indique un panier vide", async () => {
    mockFetch({ items: [], totalCents: 0 });
    renderPage();

    expect(await screen.findByText("Votre panier est vide")).toBeInTheDocument();
  });
});
