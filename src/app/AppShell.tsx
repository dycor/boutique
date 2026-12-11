import type { ReactNode } from "react";
import { NavLink } from "react-router";
import styles from "./AppShell.module.css";

const links = [
  { to: "/", label: "Catalogue" },
  { to: "/panier", label: "Panier" },
  { to: "/admin/commandes", label: "Commandes" },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <span className={styles.brand}>Boutique</span>
        <nav aria-label="Navigation principale">
          <ul className={styles.nav}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </>
  );
}
