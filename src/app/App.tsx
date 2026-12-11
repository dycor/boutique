import { Route, Routes } from "react-router";
import { EmptyState } from "../components";
import { CartPage } from "../features/cart/CartPage";
import { CatalogPage } from "../features/catalog/CatalogPage";
import { OrdersPage } from "../features/orders/OrdersPage";
import { AppShell } from "./AppShell";

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/panier" element={<CartPage />} />
        <Route path="/admin/commandes" element={<OrdersPage />} />
        <Route path="*" element={<EmptyState title="Page introuvable" />} />
      </Routes>
    </AppShell>
  );
}
