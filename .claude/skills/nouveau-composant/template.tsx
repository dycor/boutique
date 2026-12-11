// Modèle de composant : remplacer « Nom » par le nom du composant.
import type { ReactNode } from "react";
import styles from "./Nom.module.css";

export type NomVariant = "default";

export interface NomProps {
  variant?: NomVariant;
  children: ReactNode;
}

export function Nom({ variant = "default", children }: NomProps) {
  return <div className={`${styles.root} ${styles[variant]}`}>{children}</div>;
}
