import Image from "next/image";
import { Metadata } from "next";
import { TEAM, VALUES, TIMELINE } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Magnetic } from "@/components/magnetic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About — AETHER",
  description: "Meet the team behind AETHER — designers, engineers, and strategists crafting world-class digital experiences from Lisbon and Tokyo.",
  openGraph: { title: "About — AETHER", description: "Meet the team behind AETHER — designers, engineers, and strategists crafting world-class digital experiences from Lisbon and Tokyo.", images: ["/og-image.svg"] },
};

export default function AboutPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Our story</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h1 className={styles.heroTitle}>
              We&rsquo;re building the future<br /><span className="gradient-text">of digital craft</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="up">
            <p className={styles.heroSubtitle}>
              AETHER was founded on a simple belief: that technology should feel human.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.story}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div>
              <ScrollReveal direction="up">
                <span className="eyebrow">Our origin</span>
              </ScrollReveal>
              <ScrollReveal delay={100} direction="up">
                <h2 className={styles.storyTitle}>
                  Born from frustration<br />with the status quo
                </h2>
              </ScrollReveal>
            </div>
            <div className={styles.storyText}>
              <ScrollReveal delay={150} direction="left">
                <p>
                  In 2019, our founder Elena Vasquez was leading design at a major agency
                  and kept running into the same problem: the work was good, but it was
                  never great. Ships were hit. Budgets were met. But the spark was always missing.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={250} direction="left">
                <p>
                  She started AETHER in a small studio in Lisbon with a radical idea:
                  what if we treated every project as if it were our own?
                </p>
              </ScrollReveal>
              <ScrollReveal delay={350} direction="left">
                <p>
                  Five years later, we&rsquo;re a team of 18 across Lisbon and Tokyo.
                  We&rsquo;ve worked with startups and Fortune 500s. We&rsquo;ve won 12 industry awards.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>What we believe</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.valuesTitle}>Our values</h2>
          </ScrollReveal>
          <div className={styles.valuesGrid}>
            {VALUES.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 100} direction="up">
                <div className={styles.valueCard}>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueDescription}>{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.team}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>The people</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.teamTitle}>Meet the team</h2>
          </ScrollReveal>
          <div className={styles.teamGrid}>
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 60} direction="scale">
                <div className={styles.teamMember}>
                  <div className={styles.teamImage}>
                    <Image src={member.image} alt={member.name} width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div className={styles.teamName}>{member.name}</div>
                  <div className={styles.teamRole}>{member.role}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className="container">
          <ScrollReveal direction="up">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Our journey</span>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="up">
            <h2 className={styles.timelineTitle}>Milestones</h2>
          </ScrollReveal>
          <div className={styles.timelineList}>
            {TIMELINE.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 60} direction="left">
                <div className={styles.timelineItem}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <span className={styles.timelineEvent}>{item.event}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
