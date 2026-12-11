import { useState } from "react";
import type { Product } from "../../../shared/types";
import { Button, EmptyState, Spinner } from "../../components";
import { api } from "../../lib/api";
import { ProductCard } from "./ProductCard";
import { useProducts } from "./useProducts";
import styles from "./CatalogPage.module.css";

export function CatalogPage() {
  const { data: products, error, loading, reload } = useProducts();
  const [addingId, setAddingId] = useState<string>();
  const [message, setMessage] = useState<string>();

  async function addToCart(product: Product) {
    setAddingId(product.id);
    try {
      await api.post("/api/cart/items", { productId: product.id, quantity: 1 });
      setMessage(`${product.name} ajouté au panier.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setAddingId(undefined);
    }
  }

  if (loading) return <Spinner label="Chargement du catalogue…" />;
  if (error || !products) {
    return (
      <EmptyState
        title="Catalogue indisponible"
        description={error?.message}
        action={
          <Button variant="secondary" onClick={reload}>
            Réessayer
          </Button>
        }
      />
    );
  }

  return (
    <section>
      <h1>Catalogue</h1>
      <p role="status" className={styles.status}>
        {message}
      </p>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            adding={addingId === product.id}
            onAdd={() => addToCart(product)}
          />
        ))}
      </div>
    </section>
  );
}
