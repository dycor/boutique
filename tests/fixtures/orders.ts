import type { Order } from "../../shared/types";

export const orders: Order[] = [
  {
    id: "CMD-1042",
    createdAt: "2026-12-09T08:07:00Z",
    customer: { name: "Louis Fontaine", email: "louis.fontaine@example.com" },
    status: "en_attente",
    lines: [
      { productId: "p03", productName: "Mug « Beffroi »", unitPriceCents: 1290, quantity: 1 },
    ],
    totalCents: 1290,
  },
  {
    id: "CMD-1038",
    createdAt: "2026-12-02T17:03:00Z",
    customer: { name: "Mathis Fournier", email: "mathis.fournier@example.com" },
    status: "payee",
    lines: [
      {
        productId: "p08",
        productName: "Bougie parfumée genièvre",
        unitPriceCents: 1890,
        quantity: 1,
      },
    ],
    totalCents: 1890,
  },
  {
    id: "CMD-1031",
    createdAt: "2026-11-14T09:12:00Z",
    customer: { name: "Camille Durand", email: "camille.durand@example.com" },
    status: "livree",
    lines: [
      { productId: "p01", productName: "Carnet pointillé A5", unitPriceCents: 1490, quantity: 2 },
      { productId: "p03", productName: "Mug « Beffroi »", unitPriceCents: 1290, quantity: 1 },
    ],
    totalCents: 4270,
  },
];
