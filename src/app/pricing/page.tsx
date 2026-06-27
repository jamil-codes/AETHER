import { Metadata } from "next";
import { PRICING_TIERS, FAQ } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import { Magnetic } from "@/components/magnetic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Pricing — AETHER",
  description: "Transparent pricing for world-class digital craft. Foundation, Signature, and Enterprise tiers for startups to Fortune 500 companies.",
  openGraph: { title: "Pricing — AETHER", description: "Transparent pricing for world-class digital craft. Foundation, Signature, and Enterprise tiers for startups to Fortune 500 companies.", images: ["/og-image.svg"] },
};

export default function PricingPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Investment</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              Pricing that<br /><span className="gradient-text">respects craft</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              Transparent pricing. Every tier includes our full creative process.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.tiers}>
        <div className="container">
          <div className={styles.grid}>
            {PRICING_TIERS.map((tier, i) => (
              <ScrollReveal key={tier.name} delay={i * 120} direction="up">
                <TiltCard className={`${styles.tier} ${tier.highlighted ? styles.highlighted : ""}`} intensity={6}>
                  <h2 className={styles.tierName}>{tier.name}</h2>
                  <div className={styles.tierPrice}>{tier.price}</div>
                  <div className={styles.tierPeriod}>{tier.period}</div>
                  <p className={styles.tierDescription}>{tier.description}</p>
                  <div className={styles.tierFeatures}>
                    {tier.features.map((f) => (
                      <span key={f} className={styles.tierFeature}>{f}</span>
                    ))}
                  </div>
                  <Magnetic>
                    <a href="/contact" className={`${styles.tierCta} ${tier.highlighted ? styles.tierCtaPrimary : styles.tierCtaSecondary}`}>
                      {tier.cta}
                    </a>
                  </Magnetic>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Questions</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.faqTitle}>Frequently asked</h2>
          </ScrollReveal>
          <div className={styles.faqList}>
            {FAQ.map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 60} direction="up">
                <div className={styles.faqItem}>
                  <h3 className={styles.faqQuestion}>{item.q}</h3>
                  <p className={styles.faqAnswer}>{item.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
