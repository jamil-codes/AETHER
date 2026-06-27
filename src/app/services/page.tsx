import { Metadata } from "next";
import { SERVICES } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import { Magnetic } from "@/components/magnetic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Services — AETHER",
  description: "From brand strategy and product design to engineering and motion — AETHER offers end-to-end digital craft under one roof.",
  openGraph: { title: "Services — AETHER", description: "From brand strategy and product design to engineering and motion — AETHER offers end-to-end digital craft under one roof.", images: ["/og-image.svg"] },
};

export default function ServicesPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>What we do</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              Services built on<br /><span className="gradient-text">obsessive craft</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              From strategy to shipping, we cover every dimension of digital creation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.services}>
        <div className="container">
          <div className={styles.grid}>
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 80} direction="up">
                <TiltCard className={styles.card} intensity={10}>
                  <span className={styles.icon}>{service.icon}</span>
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p className={styles.cardDescription}>{service.description}</p>
                  <div className={styles.capabilities}>
                    {service.capabilities.map((cap) => (
                      <span key={cap} className={styles.capability}>{cap}</span>
                    ))}
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.process}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>How we work</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.processTitle}>Our process</h2>
          </ScrollReveal>
          <div className={styles.processGrid}>
            {[
              { num: "01", title: "Discover", desc: "We listen, research, and understand before we create." },
              { num: "02", title: "Design", desc: "We craft with intention. Every pixel is a deliberate choice." },
              { num: "03", title: "Build", desc: "Clean code, fast performance, lasting architecture." },
              { num: "04", title: "Deliver", desc: "We launch with precision and support with dedication." },
            ].map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 100} direction="up">
                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>{step.num}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
