import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Product } from "../../../shared/types";
import { ProductCard } from "./ProductCard";

const product: Product = {
  id: "p01",
  name: "Carnet pointillé A5",
  description: "192 pages.",
  category: "Papeterie",
  priceCents: 1490,
  stock: 40,
};

describe("ProductCard", () => {
  it("affiche le nom et le prix formaté", () => {
    render(<ProductCard product={product} onAdd={() => {}} />);

    expect(screen.getByRole("heading", { name: "Carnet pointillé A5" })).toBeInTheDocument();
    expect(screen.getByText(/14,90/)).toBeInTheDocument();
  });

  it("désactive l'ajout quand le produit est en rupture", () => {
    render(<ProductCard product={{ ...product, stock: 0 }} onAdd={() => {}} />);

    expect(screen.getByText("Rupture de stock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ajouter au panier" })).toBeDisabled();
  });
});
