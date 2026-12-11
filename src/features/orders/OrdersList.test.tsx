import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { orders } from "../../../tests/fixtures/orders";
import { mockFetch } from "../../../tests/mockFetch";
import { OrdersList } from "./OrdersList";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("OrdersList", () => {
  it("affiche une ligne par commande", async () => {
    mockFetch(orders);
    render(<OrdersList />);

    const table = await screen.findByRole("table", { name: "Commandes" });
    expect(within(table).getAllByRole("row")).toHaveLength(orders.length + 1);
  });

  it("affiche le statut et le montant de chaque commande", async () => {
    mockFetch(orders);
    render(<OrdersList />);

    await screen.findByRole("table");
    expect(screen.getByText("Payée")).toBeInTheDocument();
    expect(screen.getByText("En attente")).toBeInTheDocument();
    expect(screen.getByText(/42,70/)).toBeInTheDocument();
  });

  it("propose de réessayer en cas d'erreur", async () => {
    mockFetch({ error: "Serveur indisponible" }, 500);
    render(<OrdersList />);

    expect(await screen.findByText("Serveur indisponible")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Réessayer" })).toBeInTheDocument();
  });
});
