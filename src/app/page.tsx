import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { CASE_STUDIES, STATS, CLIENT_LOGOS, ARTICLES, SITE } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import { Magnetic } from "@/components/magnetic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AETHER — Creative Technology Studio",
  description: SITE.description,
  openGraph: { title: "AETHER — Creative Technology Studio", description: SITE.description, images: ["/og-image.png"] },
};

export default function Home() {
  const featuredCases = CASE_STUDIES.slice(0, 4);
  const latestArticle = ARTICLES[0];

  return (
    <div className={styles.page}>
      {/* ========== HERO ========== */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGradient} />
          <div className={styles.heroGrid} />
        </div>
        <div className={styles.floatingShapes} aria-hidden="true">
          <div className={styles.floatShape} />
          <div className={styles.floatShape} />
          <div className={styles.floatShape} />
          <div className={styles.floatShape} />
          <div className={styles.floatShape} />
          <div className={styles.floatShape} />
        </div>

        <div className="container">
          <div className={styles.heroInner}>
            <ScrollReveal delay={0} direction="up">
              <div className={styles.heroBadge}>
                <span className={styles.dot} />
                Creative Technology Studio
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100} direction="up">
              <h1 className={styles.heroTitle}>
                <span className={styles.line1}>We design digital</span>
                <span className={styles.line2}>experiences that <span className={styles.wordAccent}>feel alive</span></span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200} direction="up">
              <p className={styles.heroSubtitle}>
                AETHER is where design meets engineering meets emotion. We build
                products, platforms, and brands for the world&rsquo;s most ambitious companies.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300} direction="up">
              <div className={styles.heroActions}>
                <Magnetic>
                  <Link href="/work" className="btn btn-primary">
                    See our work
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link href="/contact" className="btn btn-secondary">Start a project</Link>
                </Magnetic>
              </div>
            </ScrollReveal>
          </div>
        </div>

      </section>

      {/* ========== MARQUEE ========== */}
      <section className={styles.marqueeSection} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          <div className={styles.marquee}>
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((name, i) => (
              <span key={i} className={styles.marqueeItem}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INTRO / PHILOSOPHY ========== */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introLeft}>
              <ScrollReveal direction="up">
                <span className="eyebrow">Our philosophy</span>
              </ScrollReveal>
              <ScrollReveal delay={100} direction="up">
                <h2 className={styles.introTitle}>
                  Great design is invisible.<br />
                  <span className="accent-text">Great experience is unforgettable.</span>
                </h2>
              </ScrollReveal>
            </div>
            <div className={styles.introRight}>
              <ScrollReveal delay={150} direction="left">
                <p className={styles.introText}>
                  We believe the best digital experiences are the ones you don&rsquo;t notice.
                  They just work. They feel natural, intuitive, almost inevitable.
                  That level of seamlessness doesn&rsquo;t happen by accident.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={250} direction="left">
                <p className={styles.introText}>
                  Since 2019, AETHER has been the studio behind some of the most
                  celebrated digital products of the last decade.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={350} direction="left">
                <Magnetic>
                  <Link href="/about" className="btn btn-ghost">Our story →</Link>
                </Magnetic>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 80} direction="up">
                <div className={styles.stat}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WORK ========== */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <ScrollReveal direction="up">
                <span className="eyebrow">Selected work</span>
              </ScrollReveal>
              <ScrollReveal delay={80} direction="up">
                <h2 className={styles.sectionTitle}>Projects we&rsquo;re proud of</h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={160} direction="left">
              <Magnetic>
                <Link href="/work" className="btn btn-secondary">View all work</Link>
              </Magnetic>
            </ScrollReveal>
          </div>
          <div className={styles.workGrid}>
            {featuredCases.map((cs, i) => (
              <ScrollReveal key={cs.slug} delay={i * 100} direction="up">
                <Link href={`/work/${cs.slug}`}>
                  <TiltCard className={styles.workCard} intensity={6}>
                    <div className={styles.workCardImage} style={{ aspectRatio: "16/10" }}>
                      <Image src={cs.coverImage} alt={cs.title} fill sizes="(max-width: 768px) 100vw, 48vw" style={{ objectFit: "cover" }} />
                    </div>
                    <div className={styles.workCardContent}>
                      <div className={styles.workCardMeta}>
                        <span>{cs.category}</span>
                        <span>{cs.year}</span>
                      </div>
                      <h3 className={styles.workCardTitle}>{cs.title}</h3>
                      <p className={styles.workCardDescription}>{cs.summary}</p>
                    </div>
                  </TiltCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIAL ========== */}
      <section className={styles.testimonialSection}>
        <div className="container">
          <ScrollReveal direction="scale">
            <div className={styles.testimonialCard}>
              <svg className={styles.quoteIcon} width="40" height="28" viewBox="0 0 40 28" fill="none" aria-hidden="true">
                <path d="M0 28V16C0 7.16344 7.16344 0 16 0v4c-6.62742 0-12 5.37258-12 12h12v12H0zm24 0V16C24 7.16344 31.1634 0 38 0v4c-6.6274 0-12 5.37258-12 12h12v12H24z" fill="var(--accent)" opacity="0.3"/>
              </svg>
              <p className={styles.testimonialQuote}>
                &ldquo;AETHER didn&rsquo;t just redesign our platform — they changed how our clients feel about managing their wealth.&rdquo;
              </p>
              <div className={styles.testimonialAuthor}>
                <span className={styles.testimonialName}>Sarah Chen</span>
                <span className={styles.testimonialRole}>CEO, Meridian Capital Partners</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========== PHILOSOPHY ========== */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.philosophyGrid}>
            <div>
              <ScrollReveal direction="up">
                <span className="eyebrow">Our approach</span>
              </ScrollReveal>
              <ScrollReveal delay={100} direction="up">
                <h2 className={styles.philosophyTitle}>
                  Craft is not a buzzword.<br />
                  <span className="accent-text">It&rsquo;s a promise.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={200} direction="up">
                <p className={styles.philosophyText}>
                  We treat every project as if it were our own. Every line of code,
                  every color choice, every transition curve is a decision that affects
                  how someone, somewhere, feels in a moment that matters to them.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={300} direction="up">
                <p className={styles.philosophyText}>
                  That&rsquo;s why we say no to projects that don&rsquo;t align with our values,
                  why we push back when something isn&rsquo;t right.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400} direction="up">
                <Magnetic>
                  <Link href="/about" className="btn btn-ghost">Read our values →</Link>
                </Magnetic>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={200} direction="right">
              <div className={styles.philosophyVisual} aria-hidden="true">
                <div className={styles.philosophyRing} />
                <div className={styles.philosophyRing} />
                <div className={styles.philosophyRing} />
                <span className={styles.philosophyCenter}>A</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========== LATEST INSIGHT ========== */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <ScrollReveal direction="up">
                <span className="eyebrow">Latest insight</span>
              </ScrollReveal>
              <ScrollReveal delay={80} direction="up">
                <h2 className={styles.sectionTitle}>From our journal</h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={160} direction="left">
              <Magnetic>
                <Link href="/insights" className="btn btn-secondary">All insights</Link>
              </Magnetic>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={200} direction="up">
            <Link href={`/insights/${latestArticle.slug}`} style={{ display: "block" }}>
              <TiltCard className={styles.workCard} intensity={6}>
                <div className={styles.workCardImage} style={{ aspectRatio: "21/9" }}>
                  <Image src={latestArticle.coverImage} alt={latestArticle.title} fill sizes="(max-width: 768px) 100vw, 80vw" style={{ objectFit: "cover" }} />
                </div>
                <div className={styles.workCardContent}>
                  <div className={styles.workCardMeta}>
                    <span>{latestArticle.category}</span>
                    <span>{latestArticle.readTime}</span>
                  </div>
                  <h3 className={styles.workCardTitle}>{latestArticle.title}</h3>
                </div>
              </TiltCard>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Let&rsquo;s talk</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.ctaTitle}>
              Have an idea<br />
              <span className="gradient-text">worth building?</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.ctaText}>
              We&rsquo;re always excited to hear about ambitious projects.
              If you want to create something extraordinary, we should talk.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300} direction="up">
            <div className={styles.ctaActions}>
              <Magnetic>
                <Link href="/contact" className="btn btn-primary">Start a project</Link>
              </Magnetic>
              <Magnetic>
                <Link href="/pricing" className="btn btn-secondary">See pricing</Link>
              </Magnetic>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
