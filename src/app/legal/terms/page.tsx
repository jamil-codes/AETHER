import { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Terms of Service — AETHER",
  description: "Terms of service governing your use of the AETHER website and related services.",
};

export default function TermsPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow hero-anim d0" style={{ justifyContent: "center" }}>Legal</span>
          <h1 className={`${styles.heroTitle} hero-anim d1`}>Terms of Service</h1>
          <p className={styles.updated}>Last updated: January 2025</p>
        </div>
      </section>

      <div className={styles.content}>
        <p className="anim d1">
          These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the AETHER Studio website and services. By accessing or using our website, you agree to be bound by these Terms.
        </p>

        <h2 className="anim d2">1. Acceptance of Terms</h2>
        <p className="anim d2">
          By accessing our website, you accept these Terms in full. If you disagree with any part of these terms, you must not use our website.
        </p>

        <h2 className="anim d3">2. Use License</h2>
        <p className="anim d3">
          Permission is granted to temporarily view the materials on AETHER&rsquo;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
        </p>
        <p className="anim d3">Under this license you may not:</p>
        <ul>
          <li>Modify or copy the materials</li>
          <li>Use the materials for any commercial purpose</li>
          <li>Attempt to decompile or reverse engineer any software contained on the website</li>
          <li>Remove any copyright or other proprietary notations from the materials</li>
        </ul>

        <h2 className="anim d4">3. Disclaimer</h2>
        <p className="anim d4">
          The materials on AETHER&rsquo;s website are provided on an &ldquo;as is&rdquo; basis. AETHER makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>

        <h2 className="anim d5">4. Limitations</h2>
        <p className="anim d5">
          In no event shall AETHER or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the website.
        </p>

        <h2 className="anim d6">5. Intellectual Property</h2>
        <p className="anim d6">
          All content, design, graphics, and other materials on this website are the property of AETHER Studio or its licensors and are protected by intellectual property laws. Our name, logo, and all related names, logos, product and service names, designs, and slogans are trademarks of AETHER Studio.
        </p>

        <h2 className="anim d7">6. User Submissions</h2>
        <p className="anim d7">
          Any information you provide through our contact forms will be handled in accordance with our Privacy Policy. You represent that you have the right to provide such information and that it does not violate any third-party rights.
        </p>

        <h2 className="anim d8">7. Governing Law</h2>
        <p className="anim d8">
          These Terms shall be governed by and construed in accordance with the laws of Portugal, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of Lisbon, Portugal.
        </p>

        <h2 className="anim d9">8. Changes</h2>
        <p className="anim d9">
          AETHER reserves the right to modify these Terms at any time. Your continued use of the website after any changes constitutes your acceptance of the new Terms.
        </p>

        <h2 className="anim d10">9. Contact</h2>
        <p className="anim d10">
          For questions about these Terms, please contact us at:<br />
          AETHER Studio<br />
          legal@aether.studio<br />
          Rua das Janelas Verdes 12, Lisbon, Portugal
        </p>
      </div>
    </div>
  );
}
