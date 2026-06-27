import styles from "./logo.module.css";

export function Logo() {
  return (
    <a href="/" className={styles.logo} aria-label="AETHER home">
      <svg viewBox="0 0 32 32" className={styles.icon} aria-hidden="true">
        <path d="M16 2L2 28h28L16 2z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 8L8 24h16L16 8z" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
      </svg>
      <span className={styles.wordmark}>AETHER</span>
    </a>
  );
}
