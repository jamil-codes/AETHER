import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — AETHER`,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} — AETHER`,
      description: article.excerpt,
      type: "article",
      images: [{ url: article.coverImage, width: 1400, height: 700, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} — AETHER`,
      description: article.excerpt,
      images: [article.coverImage],
    },
    alternates: { canonical: `https://aether.studio/insights/${slug}` },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "Organization",
      name: "AETHER Studio",
      logo: { "@type": "ImageObject", url: "https://aether.studio/icon-512.svg" },
    },
    datePublished: article.date,
    mainEntityOfPage: `https://aether.studio/insights/${slug}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://aether.studio" },
      { "@type": "ListItem", position: 2, name: "Insights", item: "https://aether.studio/insights" },
      { "@type": "ListItem", position: 3, name: article.title, item: `https://aether.studio/insights/${slug}` },
    ],
  };

  return (
    <article className={styles.article}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className={styles.hero}>
        <ScrollReveal direction="up">
          <div className={styles.heroMeta}>
            <span className={styles.heroCategory}>{article.category}</span>
            <span className={styles.heroDate}>{article.date}</span>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100} direction="up">
          <h1 className={styles.heroTitle}>{article.title}</h1>
        </ScrollReveal>
        <ScrollReveal delay={200} direction="up">
          <p className={styles.heroAuthor}>By {article.author} &middot; {article.readTime}</p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={150} direction="scale">
        <div className={styles.coverWrapper}>
          <Image src={article.coverImage} alt={article.title} fill priority style={{ objectFit: "cover" }} />
        </div>
      </ScrollReveal>

      <div className={styles.content}>
        {article.content.map((paragraph, i) => (
          <ScrollReveal key={i} delay={Math.min(i * 60, 300)} direction="up">
            <p>{paragraph}</p>
          </ScrollReveal>
        ))}
      </div>

      <section className={styles.back}>
        <div className={styles.backInner}>
          <Link href="/insights" className={styles.backLink}>&larr; Back to all insights</Link>
        </div>
      </section>
    </article>
  );
}
