import type { Product } from "../../../shared/types";
import { Badge, Button, Card } from "../../components";
import { formatPrice } from "../../lib/formatPrice";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
  adding?: boolean;
}

export function ProductCard({ product, onAdd, adding }: ProductCardProps) {
  const outOfStock = product.stock === 0;
  return (
    <Card
      title={product.name}
      footer={
        <Button size="sm" onClick={onAdd} disabled={outOfStock} loading={adding}>
          Ajouter au panier
        </Button>
      }
    >
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>{product.description}</p>
      <div className={styles.meta}>
        <span className={styles.price}>{formatPrice(product.priceCents)}</span>
        {outOfStock && <Badge tone="warning">Rupture de stock</Badge>}
      </div>
    </Card>
  );
}
