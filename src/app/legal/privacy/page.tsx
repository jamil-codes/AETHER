import { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — AETHER",
  description: "AETHER's privacy policy explains how we collect, use, and protect your personal information in accordance with GDPR.",
};

export default function PrivacyPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow hero-anim d0" style={{ justifyContent: "center" }}>Legal</span>
          <h1 className={`${styles.heroTitle} hero-anim d1`}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated: January 2025</p>
        </div>
      </section>

      <div className={styles.content}>
        <p className="anim d1">
          AETHER Studio (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
        </p>

        <h2 className="anim d2">1. Information We Collect</h2>
        <p className="anim d2">We may collect the following types of information:</p>
        <ul>
          <li><strong>Personal Information:</strong> Name, email address, company name, and contact details that you voluntarily provide through our contact forms or when communicating with us.</li>
          <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, browser type, and device information.</li>
          <li><strong>Cookies:</strong> We use essential cookies to operate our website and analytics cookies to understand usage patterns.</li>
        </ul>

        <h2 className="anim d3">2. How We Use Your Information</h2>
        <p className="anim d3">We use the information we collect to:</p>
        <ul>
          <li>Respond to your inquiries and provide our services</li>
          <li>Improve our website and service offerings</li>
          <li>Send relevant updates about our work (only with your consent)</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2 className="anim d4">3. Data Sharing</h2>
        <p className="anim d4">
          We do not sell, trade, or rent your personal information to third parties. We may share your information only with trusted service providers who assist us in operating our website and conducting our business, as long as they agree to keep your information confidential.
        </p>

        <h2 className="anim d5">4. Data Security</h2>
        <p className="anim d5">
          We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
        </p>

        <h2 className="anim d6">5. Your Rights</h2>
        <p className="anim d6">
          You have the right to access, correct, or delete your personal information. You may also opt out of receiving communications from us at any time. To exercise these rights, contact us at <a href="mailto:privacy@aether.studio" style={{ color: 'var(--accent)' }}>privacy@aether.studio</a>.
        </p>

        <h2 className="anim d7">6. Changes to This Policy</h2>
        <p className="anim d7">
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &ldquo;Last updated&rdquo; date.
        </p>

        <h2 className="anim d8">7. Contact Us</h2>
        <p className="anim d8">
          If you have any questions about this Privacy Policy, please contact us at:<br />
          AETHER Studio<br />
          privacy@aether.studio<br />
          Rua das Janelas Verdes 12, Lisbon, Portugal
        </p>
      </div>
    </div>
  );
}
