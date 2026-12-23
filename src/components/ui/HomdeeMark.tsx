import styles from "./HomdeeMark.module.css";

export function HomdeeMark({ loading = false }: { loading?: boolean }) {
  return <span className={styles.mark} data-loading={loading || undefined} aria-hidden="true" />;
}

export function HomdeeLoading({ label, preview = false }: { label: string; preview?: boolean }) {
  return (
    <span
      role="status"
      className={preview ? `${styles.loading} ${styles.preview}` : styles.loading}
    >
      <HomdeeMark loading />
      <span className="sr-only">{label}</span>
    </span>
  );
}
