import { useState } from "react";
import {
  CANCELLATION_REASONS,
  refundCentsFor,
  validateCancellation,
} from "../../../shared/orderRules";
import type { CancellationReason, Order } from "../../../shared/types";
import { Button, Input, Modal, Select } from "../../components";
import { formatPrice } from "../../lib/formatPrice";
import { cancelOrder } from "./ordersApi";
import styles from "./CancelOrderModal.module.css";

const reasonOptions = Object.entries(CANCELLATION_REASONS).map(([value, label]) => ({
  value,
  label,
}));

interface CancelOrderModalProps {
  order: Order;
  open: boolean;
  onClose: () => void;
  onCancelled: () => void;
}

export function CancelOrderModal({ order, open, onClose, onCancelled }: CancelOrderModalProps) {
  const [reason, setReason] = useState<CancellationReason>("demande_client");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  const validationError = validateCancellation(reason, comment);
  const refundCents = refundCentsFor(order);

  async function confirm() {
    setSubmitted(true);
    if (validationError) return;
    setPending(true);
    setError(undefined);
    try {
      await cancelOrder(order.id, reason, comment.trim() || undefined);
      onCancelled();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal
      open={open}
      title={`Annuler la commande ${order.id} ?`}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={pending}>
            Retour
          </Button>
          <Button variant="danger" onClick={confirm} loading={pending}>
            Confirmer l'annulation
          </Button>
        </>
      }
    >
      <div className={styles.form}>
        <p className={styles.refund}>
          {refundCents > 0
            ? `Le client sera remboursé de ${formatPrice(refundCents)}. Les articles seront remis en stock.`
            : "Paiement non confirmé : aucun remboursement. Les articles seront remis en stock."}
        </p>
        <Select
          label="Motif"
          options={reasonOptions}
          value={reason}
          onChange={(value) => setReason(value as CancellationReason)}
        />
        <Input
          label={reason === "autre" ? "Commentaire (obligatoire)" : "Commentaire (facultatif)"}
          value={comment}
          maxLength={500}
          onChange={(event) => setComment(event.target.value)}
          error={submitted ? validationError : undefined}
        />
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
      </div>
    </Modal>
  );
}
