"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./theme-toggle.module.css";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("aether-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      setTheme(prefersLight ? "light" : "dark");
    }
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("aether-theme", next); } catch {}
      return next;
    });
  }, []);

  if (theme === null) {
    return (
      <span className={styles.wrapper} aria-hidden="true">
        <button className={styles.toggle} aria-label="Toggle theme" tabIndex={-1}>
          <span className={styles.icon}>●</span>
        </button>
      </span>
    );
  }

  return (
    <button
      className={styles.toggle}
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      <span className={`${styles.icon} ${theme === "light" ? styles.visible : ""}`} aria-hidden="true">☀</span>
      <span className={`${styles.icon} ${theme === "dark" ? styles.visible : ""}`} aria-hidden="true">☾</span>
    </button>
  );
}
