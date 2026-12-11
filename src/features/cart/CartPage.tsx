import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { MAX_QUANTITY_PER_PRODUCT } from "../../../shared/cartRules";
import type { Cart, CartItem, Order } from "../../../shared/types";
import {
  Button,
  Card,
  EmptyState,
  Input,
  Spinner,
  Table,
  type TableColumn,
} from "../../components";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatPrice";
import { useApi } from "../../lib/useApi";
import styles from "./CartPage.module.css";

export function CartPage() {
  const { data: cart, error, loading, reload } = useApi<Cart>("/api/cart");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string>();
  const [order, setOrder] = useState<Order>();

  async function run(action: () => Promise<unknown>) {
    setPending(true);
    setMessage(undefined);
    try {
      await action();
      reload();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setPending(false);
    }
  }

  function setQuantity(item: CartItem, quantity: number) {
    return run(() => api.patch(`/api/cart/items/${item.productId}`, { quantity }));
  }

  function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    return run(async () => {
      const created = await api.post<Order>("/api/cart/checkout", {
        name: form.get("name"),
        email: form.get("email"),
      });
      setOrder(created);
    });
  }

  if (order) {
    return (
      <EmptyState
        title={`Commande ${order.id} confirmée`}
        description={`Montant réglé : ${formatPrice(order.totalCents)}.`}
        action={<Link to="/">Retour au catalogue</Link>}
      />
    );
  }
  if (loading && !cart) return <Spinner label="Chargement du panier…" />;
  if (error || !cart)
    return <EmptyState title="Panier indisponible" description={error?.message} />;
  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Votre panier est vide"
        description="Parcourez le catalogue pour ajouter des articles."
        action={<Link to="/">Voir le catalogue</Link>}
      />
    );
  }

  const columns: TableColumn<CartItem>[] = [
    { key: "product", header: "Produit", render: (item) => item.productName },
    {
      key: "price",
      header: "Prix unitaire",
      align: "end",
      render: (item) => formatPrice(item.unitPriceCents),
    },
    {
      key: "quantity",
      header: "Quantité",
      render: (item) => (
        <div className={styles.quantity}>
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Retirer un ${item.productName}`}
            disabled={pending || item.quantity <= 1}
            onClick={() => setQuantity(item, item.quantity - 1)}
          >
            −
          </Button>
          <span>{item.quantity}</span>
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Ajouter un ${item.productName}`}
            title={
              item.quantity >= MAX_QUANTITY_PER_PRODUCT
                ? `${MAX_QUANTITY_PER_PRODUCT} exemplaires maximum par produit`
                : undefined
            }
            disabled={pending || item.quantity >= MAX_QUANTITY_PER_PRODUCT}
            onClick={() => setQuantity(item, item.quantity + 1)}
          >
            +
          </Button>
        </div>
      ),
    },
    {
      key: "subtotal",
      header: "Sous-total",
      align: "end",
      render: (item) => formatPrice(item.unitPriceCents * item.quantity),
    },
    {
      key: "remove",
      header: "Actions",
      render: (item) => (
        <Button
          variant="ghost"
          size="sm"
          disabled={pending}
          onClick={() => run(() => api.delete(`/api/cart/items/${item.productId}`))}
        >
          Supprimer
        </Button>
      ),
    },
  ];

  return (
    <section>
      <h1>Panier</h1>
      <p className={styles.hint}>{MAX_QUANTITY_PER_PRODUCT} exemplaires maximum par produit.</p>
      {message && (
        <p role="alert" className={styles.error}>
          {message}
        </p>
      )}
      <div className={styles.layout}>
        <Table
          caption="Articles du panier"
          columns={columns}
          rows={cart.items}
          getRowKey={(item) => item.productId}
        />
        <Card title={`Total : ${formatPrice(cart.totalCents)}`}>
          <form className={styles.form} onSubmit={checkout}>
            <Input label="Nom" name="name" autoComplete="name" required />
            <Input label="E-mail" name="email" type="email" autoComplete="email" required />
            <Button type="submit" loading={pending}>
              Commander
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
