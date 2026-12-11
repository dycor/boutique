import styles from "./Spinner.module.css";

export interface SpinnerProps {
  label?: string;
}

export function Spinner({ label = "Chargement…" }: SpinnerProps) {
  return (
    <div role="status" className={styles.spinner}>
      <span className={styles.circle} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
