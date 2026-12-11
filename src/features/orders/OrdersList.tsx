import type { Order } from "../../../shared/types";
import { Badge, Button, EmptyState, Spinner, Table, type TableColumn } from "../../components";
import { formatDate } from "../../lib/formatDate";
import { formatPrice } from "../../lib/formatPrice";
import { ORDER_STATUS } from "./orderStatus";
import { useOrders } from "./useOrders";

const columns: TableColumn<Order>[] = [
  { key: "id", header: "Référence", render: (order) => order.id },
  { key: "date", header: "Date", render: (order) => formatDate(order.createdAt) },
  { key: "customer", header: "Client", render: (order) => order.customer.name },
  {
    key: "total",
    header: "Montant",
    align: "end",
    render: (order) => formatPrice(order.totalCents),
  },
  {
    key: "status",
    header: "Statut",
    render: (order) => (
      <Badge tone={ORDER_STATUS[order.status].tone}>{ORDER_STATUS[order.status].label}</Badge>
    ),
  },
];

export function OrdersList() {
  const { data: orders, error, loading, reload } = useOrders();

  if (loading) return <Spinner label="Chargement des commandes…" />;
  if (error || !orders) {
    return (
      <EmptyState
        title="Impossible de charger les commandes"
        description={error?.message}
        action={
          <Button variant="secondary" onClick={reload}>
            Réessayer
          </Button>
        }
      />
    );
  }
  if (orders.length === 0) return <EmptyState title="Aucune commande pour le moment" />;

  return (
    <Table caption="Commandes" columns={columns} rows={orders} getRowKey={(order) => order.id} />
  );
}
