import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { orders } from "../../../tests/fixtures/orders";
import { mockFetch } from "../../../tests/mockFetch";
import { OrdersList } from "./OrdersList";

// Les références sont des liens vers le détail : le composant a besoin d'un routeur.
function renderList() {
  return render(
    <MemoryRouter>
      <OrdersList />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("OrdersList", () => {
  it("affiche une ligne par commande", async () => {
    mockFetch(orders);
    renderList();

    const table = await screen.findByRole("table", { name: "Commandes" });
    expect(within(table).getAllByRole("row")).toHaveLength(orders.length + 1);
  });

  it("affiche le statut et le montant de chaque commande", async () => {
    mockFetch(orders);
    renderList();

    const table = await screen.findByRole("table");
    expect(within(table).getByText("Payée")).toBeInTheDocument();
    expect(within(table).getByText("En attente")).toBeInTheDocument();
    expect(within(table).getByText(/42,70/)).toBeInTheDocument();
  });

  it("propose de réessayer en cas d'erreur", async () => {
    mockFetch({ error: "Serveur indisponible" }, 500);
    renderList();

    expect(await screen.findByText("Serveur indisponible")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Réessayer" })).toBeInTheDocument();
  });

  it("filtre par statut via l'API", async () => {
    const fetchMock = mockFetch(orders);
    renderList();
    await screen.findByRole("table");

    await userEvent.selectOptions(screen.getByLabelText("Statut"), "payee");

    expect(fetchMock).toHaveBeenLastCalledWith("/api/orders?status=payee", expect.anything());
  });

  it("indique quand aucune commande ne correspond au filtre", async () => {
    const fetchMock = mockFetch(orders);
    renderList();
    await screen.findByRole("table");

    fetchMock.mockImplementation(async () => Response.json([]));
    await userEvent.selectOptions(screen.getByLabelText("Statut"), "livree");

    expect(await screen.findByText("Aucune commande avec ce statut")).toBeInTheDocument();
    expect(screen.getByLabelText("Statut")).toBeInTheDocument();
  });
});
