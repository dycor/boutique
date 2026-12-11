import { useState } from "react";
import { Link, useParams } from "react-router";
import { CANCELLATION_REASONS, canCancel } from "../../../shared/orderRules";
import type { OrderLine } from "../../../shared/types";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Spinner,
  Table,
  type TableColumn,
} from "../../components";
import { ApiError } from "../../lib/api";
import { formatDate } from "../../lib/formatDate";
import { formatPrice } from "../../lib/formatPrice";
import { CancelOrderModal } from "./CancelOrderModal";
import { ORDER_STATUS } from "./orderStatus";
import { useOrder } from "./useOrder";
import styles from "./OrderDetailPage.module.css";

const lineColumns: TableColumn<OrderLine>[] = [
  { key: "product", header: "Produit", render: (line) => line.productName },
  {
    key: "unit",
    header: "Prix unitaire",
    align: "end",
    render: (line) => formatPrice(line.unitPriceCents),
  },
  { key: "quantity", header: "Quantité", align: "end", render: (line) => line.quantity },
  {
    key: "subtotal",
    header: "Sous-total",
    align: "end",
    render: (line) => formatPrice(line.unitPriceCents * line.quantity),
  },
];

export function OrderDetailPage() {
  const { id = "" } = useParams();
  const { data: order, error, loading, reload } = useOrder(id);
  const [cancelOpen, setCancelOpen] = useState(false);

  const backLink = (
    <Link to="/admin/commandes" className={styles.back}>
      ← Toutes les commandes
    </Link>
  );

  if (loading && !order) return <Spinner label="Chargement de la commande…" />;
  if (error instanceof ApiError && error.status === 404) {
    return <EmptyState title={`Commande ${id} introuvable`} action={backLink} />;
  }
  if (error || !order) {
    return (
      <EmptyState
        title="Impossible de charger la commande"
        description={error?.message}
        action={
          <Button variant="secondary" onClick={reload}>
            Réessayer
          </Button>
        }
      />
    );
  }

  const status = ORDER_STATUS[order.status];

  return (
    <section>
      {backLink}
      <div className={styles.header}>
        <div className={styles.title}>
          <h1>Commande {order.id}</h1>
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
        {canCancel(order) && (
          <Button variant="danger" onClick={() => setCancelOpen(true)}>
            Annuler la commande
          </Button>
        )}
      </div>

      <div className={styles.layout}>
        <Card title="Articles">
          <Table
            caption={`Articles de la commande ${order.id}`}
            columns={lineColumns}
            rows={order.lines}
            getRowKey={(line) => line.productId}
          />
          <p className={styles.total}>
            Total <strong>{formatPrice(order.totalCents)}</strong>
          </p>
        </Card>

        <div className={styles.aside}>
          <Card title="Client">
            <dl className={styles.details}>
              <dt>Nom</dt>
              <dd>{order.customer.name}</dd>
              <dt>E-mail</dt>
              <dd>{order.customer.email}</dd>
              <dt>Commandé le</dt>
              <dd>{formatDate(order.createdAt)}</dd>
            </dl>
          </Card>

          {order.cancellation && (
            <Card title="Annulation">
              <dl className={styles.details}>
                <dt>Motif</dt>
                <dd>{CANCELLATION_REASONS[order.cancellation.reason]}</dd>
                {order.cancellation.comment && (
                  <>
                    <dt>Commentaire</dt>
                    <dd>{order.cancellation.comment}</dd>
                  </>
                )}
                <dt>Annulée le</dt>
                <dd>{formatDate(order.cancellation.cancelledAt)}</dd>
                <dt>Remboursement</dt>
                <dd>{formatPrice(order.cancellation.refundCents)}</dd>
              </dl>
            </Card>
          )}
        </div>
      </div>

      {cancelOpen && (
        <CancelOrderModal
          order={order}
          open
          onClose={() => setCancelOpen(false)}
          onCancelled={() => {
            setCancelOpen(false);
            reload();
          }}
        />
      )}
    </section>
  );
}
