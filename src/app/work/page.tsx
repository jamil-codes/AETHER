import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { CASE_STUDIES } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import { Magnetic } from "@/components/magnetic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Work — AETHER",
  description: "Explore AETHER's portfolio of award-winning digital experiences — from fintech platforms to healthcare ecosystems and headless commerce.",
  openGraph: { title: "Work — AETHER", description: "Explore AETHER's portfolio of award-winning digital experiences — from fintech platforms to healthcare ecosystems and headless commerce.", images: ["/og-image.svg"] },
};

export default function WorkPage() {
  const categories = ["All", ...Array.from(new Set(CASE_STUDIES.map((cs) => cs.category.split(" · ")[0])))];

  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Our work</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              Projects that<br /><span className="gradient-text">define craft</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              Every project is a chance to push boundaries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <div className="container">
          <div className={styles.filters}>
            {categories.map((cat, i) => (
              <button key={cat} className={`${styles.filterBtn} ${i === 0 ? styles.filterBtnActive : ""}`}>
                {cat}
              </button>
            ))}
          </div>
          <div className={styles.grid}>
            {CASE_STUDIES.map((cs, i) => (
              <ScrollReveal key={cs.slug} delay={i * 80} direction="up">
                <Link href={`/work/${cs.slug}`}>
                  <TiltCard className={styles.card} intensity={8}>
                    <div className={styles.cardImage} style={{ aspectRatio: "16/10" }}>
                      <Image src={cs.coverImage} alt={cs.title} fill sizes="(max-width: 768px) 100vw, 48vw" style={{ objectFit: "cover" }} />
                    </div>
                    <div className={styles.cardContent}>
                      <div className={styles.cardMeta}>
                        <span>{cs.category}</span>
                        <span>{cs.year}</span>
                      </div>
                      <h2 className={styles.cardTitle}>{cs.title}</h2>
                      <p className={styles.cardDescription}>{cs.summary}</p>
                    </div>
                  </TiltCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
