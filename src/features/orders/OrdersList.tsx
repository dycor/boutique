import { useState } from "react";
import { Link } from "react-router";
import { ORDER_STATUSES, type Order, type OrderStatus } from "../../../shared/types";
import {
  Badge,
  Button,
  EmptyState,
  Select,
  Spinner,
  Table,
  type TableColumn,
} from "../../components";
import { formatDate } from "../../lib/formatDate";
import { formatPrice } from "../../lib/formatPrice";
import { ORDER_STATUS } from "./orderStatus";
import { useOrders } from "./useOrders";
import styles from "./OrdersList.module.css";

const columns: TableColumn<Order>[] = [
  {
    key: "id",
    header: "Référence",
    render: (order) => <Link to={`/admin/commandes/${order.id}`}>{order.id}</Link>,
  },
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

const statusOptions = [
  { value: "", label: "Tous les statuts" },
  ...ORDER_STATUSES.map((status) => ({ value: status, label: ORDER_STATUS[status].label })),
];

export function OrdersList() {
  const [status, setStatus] = useState<OrderStatus | "">("");
  const { data: orders, error, loading, reload } = useOrders(status || undefined);

  function renderContent() {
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
    if (orders.length === 0) {
      return (
        <EmptyState
          title={status ? "Aucune commande avec ce statut" : "Aucune commande pour le moment"}
        />
      );
    }
    return (
      <Table caption="Commandes" columns={columns} rows={orders} getRowKey={(order) => order.id} />
    );
  }

  return (
    <>
      <div className={styles.filters}>
        <Select
          label="Statut"
          options={statusOptions}
          value={status}
          onChange={(value) => setStatus(value as OrderStatus | "")}
        />
      </div>
      {renderContent()}
    </>
  );
}
