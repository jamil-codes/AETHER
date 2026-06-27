import { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact — AETHER",
  description: "Start a project with AETHER. Tell us about your vision and we'll get back to you within 24 hours with a tailored proposal.",
  openGraph: { title: "Contact — AETHER", description: "Start a project with AETHER. Tell us about your vision and we'll get back to you within 24 hours with a tailored proposal.", images: ["/og-image.svg"] },
};

export default function ContactPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Get in touch</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              Let&rsquo;s build<br /><span className="gradient-text">something great</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              Every great project starts with a conversation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.contact}>
        <div className="container">
          <div className={styles.grid}>
            <ScrollReveal direction="right">
              <div className={styles.info}>
                <div className={styles.infoBlock}>
                  <span className={styles.infoLabel}>Email</span>
                  <span className={styles.infoValue}><a href="mailto:hello@aether.studio">hello@aether.studio</a></span>
                </div>
                <div className={styles.infoBlock}>
                  <span className={styles.infoLabel}>Lisbon</span>
                  <span className={styles.infoValue}>Rua das Janelas Verdes 12<br />1200-690 Lisbon, Portugal</span>
                </div>
                <div className={styles.infoBlock}>
                  <span className={styles.infoLabel}>Tokyo</span>
                  <span className={styles.infoValue}>2-1-1 Nishi-Shinjuku<br />Shinjuku, Tokyo 163-8001, Japan</span>
                </div>
                <div className={styles.infoBlock}>
                  <span className={styles.infoLabel}>Hours</span>
                  <span className={styles.infoValue}>Monday – Friday<br />9:00 – 18:00 (local time)</span>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150} direction="left">
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
