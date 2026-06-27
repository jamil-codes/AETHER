import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ARTICLES } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Insights — AETHER",
  description: "Essays, case studies, and perspectives on design, engineering, and the future of digital experiences from the AETHER team.",
  openGraph: { title: "Insights — AETHER", description: "Essays, case studies, and perspectives on design, engineering, and the future of digital experiences from the AETHER team.", images: ["/og-image.svg"] },
};

export default function InsightsPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Journal</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              Ideas worth<br /><span className="gradient-text">sharing</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              Perspectives on design, technology, and the craft of building digital experiences.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.articles}>
        <div className="container">
          <div className={styles.grid}>
            {ARTICLES.map((article, i) => (
              <ScrollReveal key={article.slug} delay={i * 80} direction="up">
                <Link href={`/insights/${article.slug}`}>
                  <TiltCard className={styles.card} intensity={8}>
                    <div className={styles.cardImage} style={{ aspectRatio: "16/10" }}>
                      <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 768px) 100vw, 48vw" style={{ objectFit: "cover" }} />
                    </div>
                    <div className={styles.cardContent}>
                      <div className={styles.cardMeta}>
                        <span>{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className={styles.cardTitle}>{article.title}</h2>
                      <p className={styles.cardExcerpt}>{article.excerpt}</p>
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
