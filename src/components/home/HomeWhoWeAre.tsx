import CountUpNumber from "@/components/about/CountUpNumber";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import HomeReveal from "./HomeReveal";
import styles from "./HomeWhoWeAre.module.css";
import { whoWeAre } from "./homeContent";

export default function HomeWhoWeAre() {
  return (
    <section aria-labelledby="home-who-we-are-heading" className={styles.section}>
      <div className="layout-container">
        <HomeReveal>
          <NumberedSectionEyebrow number="01" label="Who We Are" />
          <h2 id="home-who-we-are-heading" className={styles.statement}>
            {whoWeAre.statementStart}{" "}
            <span>{whoWeAre.highlight}</span>{" "}
            {whoWeAre.statementEnd}
          </h2>
          <p className={styles.body}>{whoWeAre.body}</p>
        </HomeReveal>

        <ul className={styles.metrics} aria-label="ITS at a glance">
          {whoWeAre.metrics.map((metric, index) => (
            <li key={metric.title}>
              <HomeReveal delay={index * 0.07} className={styles.card}>
                <p className={styles.value}>
                  <CountUpNumber value={metric.value} suffix={metric.suffix} duration={1800} />
                </p>
                <div className={styles.copy}>
                  <p className={styles.title}>{metric.title}</p>
                  <p className={styles.description}>{metric.description}</p>
                </div>
              </HomeReveal>
            </li>
          ))}
        </ul>

        <p className={styles.note}>{whoWeAre.note}</p>
      </div>
    </section>
  );
}
