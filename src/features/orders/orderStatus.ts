import type { OrderStatus } from "../../../shared/types";
import type { BadgeTone } from "../../components";

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  en_attente: { label: "En attente", tone: "warning" },
  payee: { label: "Payée", tone: "info" },
  expediee: { label: "Expédiée", tone: "success" },
  livree: { label: "Livrée", tone: "neutral" },
  annulee: { label: "Annulée", tone: "neutral" },
};
