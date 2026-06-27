import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — AETHER`,
    description: cs.summary,
    openGraph: {
      title: `${cs.title} — AETHER`,
      description: cs.summary,
      type: "article",
      images: [{ url: cs.coverImage, width: 1400, height: 700, alt: cs.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} — AETHER`,
      description: cs.summary,
      images: [cs.coverImage],
    },
    alternates: { canonical: `https://aether.studio/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const currentIndex = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const nextCase = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.title,
    description: cs.summary,
    image: cs.coverImage,
    author: { "@type": "Organization", name: "AETHER Studio" },
    publisher: {
      "@type": "Organization",
      name: "AETHER Studio",
      logo: { "@type": "ImageObject", url: "https://aether.studio/icon-512.svg" },
    },
    datePublished: cs.year,
    mainEntityOfPage: `https://aether.studio/work/${slug}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://aether.studio" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://aether.studio/work" },
      { "@type": "ListItem", position: 3, name: cs.title, item: `https://aether.studio/work/${slug}` },
    ],
  };

  return (
    <article className={styles.article}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className={styles.heroMax}>
        <div className={styles.hero}>
          <ScrollReveal direction="up">
            <div className={styles.heroMeta}>
              <span className={styles.heroCategory}>{cs.category}</span>
              <span className={styles.heroYear}>{cs.year}</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>{cs.title}</h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroClient}>For {cs.client}</p>
          </ScrollReveal>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <ScrollReveal delay={100} direction="scale">
          <div className={styles.coverWrapper}>
            <Image src={cs.coverImage} alt={cs.title} fill priority style={{ objectFit: "cover" }} />
          </div>
        </ScrollReveal>

      </div>

      <div className="container">
        <section className={styles.section}>
          <div className={styles.sectionGrid}>
            <ScrollReveal direction="up"><div className={styles.sectionLabel}>The challenge</div></ScrollReveal>
            <ScrollReveal delay={100} direction="left"><p className={styles.sectionContent}>{cs.challenge}</p></ScrollReveal>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionGrid}>
            <ScrollReveal direction="up"><div className={styles.sectionLabel}>Our approach</div></ScrollReveal>
            <ScrollReveal delay={100} direction="left"><p className={styles.sectionContent}>{cs.approach}</p></ScrollReveal>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionGrid}>
            <ScrollReveal direction="up"><div className={styles.sectionLabel}>The result</div></ScrollReveal>
            <ScrollReveal delay={100} direction="left"><p className={styles.sectionContent}>{cs.result}</p></ScrollReveal>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionGrid}>
            <ScrollReveal direction="up"><div className={styles.sectionLabel}>Services</div></ScrollReveal>
            <ScrollReveal delay={100} direction="left">
              <div className={styles.servicesList}>
                {cs.services.map((s) => (<span key={s} className={styles.serviceTag}>{s}</span>))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {cs.testimonial && (
          <section className={styles.testimonial}>
            <div className={styles.testimonialQuote}>&ldquo;{cs.testimonial.quote}&rdquo;</div>
            <div>
              <span className={styles.testimonialName}>{cs.testimonial.name}</span>
              <span className={styles.testimonialRole}>{cs.testimonial.role}</span>
            </div>
          </section>
        )}

        <section className={styles.nav}>
          <div className={styles.navInner}>
            <Link href="/work" className={styles.navLink} style={{ textAlign: "left" }}>
              <span className={styles.navLabel}>&larr; All work</span>
            </Link>
            <Link href={`/work/${nextCase.slug}`} className={styles.navLink} style={{ textAlign: "right" }}>
              <span className={styles.navLabel}>Next project &rarr;</span>
              {nextCase.title}
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
