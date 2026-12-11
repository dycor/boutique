import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Order } from "../../../shared/types";
import { orders } from "../../../tests/fixtures/orders";
import { OrderDetailPage } from "./OrderDetailPage";

const paidOrder = orders.find((o) => o.status === "payee")!;
const deliveredOrder = orders.find((o) => o.status === "livree")!;

/** Simule l'API : GET renvoie la commande, POST .../cancel renvoie la commande annulée. */
function mockOrderApi(order: Order) {
  let current = order;
  return vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
    if (init?.method === "POST") {
      const body = JSON.parse(String(init.body));
      current = {
        ...current,
        status: "annulee",
        cancellation: {
          reason: body.reason,
          comment: body.comment,
          cancelledAt: "2026-12-10T10:00:00Z",
          refundCents: current.totalCents,
        },
      };
    }
    return String(input).endsWith(current.id) || init?.method === "POST"
      ? Response.json(current)
      : Response.json({ error: "Commande introuvable" }, { status: 404 });
  });
}

function renderPage(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/admin/commandes/${id}`]}>
      <Routes>
        <Route path="/admin/commandes/:id" element={<OrderDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("OrderDetailPage", () => {
  it("affiche le client, les articles et le total", async () => {
    mockOrderApi(paidOrder);
    renderPage(paidOrder.id);

    expect(await screen.findByRole("heading", { name: `Commande ${paidOrder.id}` })).toBeVisible();
    expect(screen.getByText(paidOrder.customer.email)).toBeInTheDocument();
    expect(screen.getByText("Payée")).toBeInTheDocument();
    expect(screen.getByRole("table", { name: /Articles/ })).toBeInTheDocument();
  });

  it("ne propose pas l'annulation d'une commande livrée", async () => {
    mockOrderApi(deliveredOrder);
    renderPage(deliveredOrder.id);

    await screen.findByRole("heading", { name: `Commande ${deliveredOrder.id}` });
    expect(screen.queryByRole("button", { name: "Annuler la commande" })).not.toBeInTheDocument();
  });

  it("annule une commande payée avec un motif", async () => {
    const fetchMock = mockOrderApi(paidOrder);
    renderPage(paidOrder.id);

    await userEvent.click(await screen.findByRole("button", { name: "Annuler la commande" }));
    const dialog = screen.getByRole("dialog", { name: `Annuler la commande ${paidOrder.id} ?` });
    expect(within(dialog).getByText(/sera remboursé de 18,90/)).toBeInTheDocument();

    await userEvent.selectOptions(within(dialog).getByLabelText("Motif"), "rupture_stock");
    await userEvent.click(within(dialog).getByRole("button", { name: "Confirmer l'annulation" }));

    expect(fetchMock).toHaveBeenCalledWith(
      `/api/orders/${paidOrder.id}/cancel`,
      expect.objectContaining({ method: "POST" }),
    );
    expect(await screen.findByText("Annulée")).toBeInTheDocument();
    expect(screen.getByText("Rupture de stock")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("exige un commentaire pour le motif « Autre »", async () => {
    const fetchMock = mockOrderApi(paidOrder);
    renderPage(paidOrder.id);

    await userEvent.click(await screen.findByRole("button", { name: "Annuler la commande" }));
    const dialog = screen.getByRole("dialog");
    await userEvent.selectOptions(within(dialog).getByLabelText("Motif"), "autre");
    await userEvent.click(within(dialog).getByRole("button", { name: "Confirmer l'annulation" }));

    expect(within(dialog).getByText(/commentaire est obligatoire/)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalledWith(
      expect.stringContaining("/cancel"),
      expect.anything(),
    );
  });

  it("indique une commande introuvable", async () => {
    mockOrderApi(paidOrder);
    renderPage("CMD-9999");

    expect(await screen.findByText("Commande CMD-9999 introuvable")).toBeInTheDocument();
  });
});
