import Link from "next/link";
import { Logo } from "./logo";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.tagline}>
              Creative technology studio crafting digital experiences at the intersection of design, engineering, and human emotion.
            </p>
          </div>
          <div className={styles.columns}>
            <div>
              <h4 className={styles.heading}>Studio</h4>
              <Link href="/about">About</Link>
              <Link href="/work">Work</Link>
              <Link href="/services">Services</Link>
              <Link href="/pricing">Pricing</Link>
            </div>
            <div>
              <h4 className={styles.heading}>Connect</h4>
              <Link href="/contact">Contact</Link>
              <Link href="/insights">Insights</Link>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            <div>
              <h4 className={styles.heading}>Legal</h4>
              <Link href="/legal/privacy">Privacy Policy</Link>
              <Link href="/legal/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <span className={styles.copy}>© {new Date().getFullYear()} AETHER Studio. All rights reserved.</span>
          <span className={styles.made}>Crafted with obsession in Lisbon & Tokyo</span>
        </div>
      </div>
    </footer>
  );
}
