import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionTitle } from "@/components/site/primitives";

import { caseStudies } from "./homeContent";
import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import { CardSticky, ContainerScroll } from "./CaseStudiesStickyStack";
import styles from "./HomeCaseStudies.module.css";

export default function HomeCaseStudies() {
  return (
    <section aria-labelledby="track-record-heading" className={styles.section}>
      <div className="layout-container">
        <HomeReveal className={styles.heading}>
          <div>
            <NumberedSectionEyebrow number="04" label="Case Studies" />
            <SectionTitle className="mt-3 text-[clamp(1.65rem,2.7vw,2.3rem)]">
              <span id="track-record-heading">{caseStudies.title}</span>
            </SectionTitle>
          </div>
          <p>{caseStudies.copy}</p>
        </HomeReveal>

        <ContainerScroll
          className={styles.stack}
          role="list"
          aria-label="ITS case studies"
        >
          {caseStudies.items.map((item, index) => (
            <CardSticky
              key={item.title}
              index={index}
              incrementY={12}
              incrementZ={10}
              stickyTop={112}
              className={styles.stackCard}
              role="listitem"
              aria-label={item.title}
            >
              <article className={styles.card}>
                <div className={styles.imageFrame}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1200px) 1100px, (min-width: 768px) 90vw, 100vw"
                    className={styles.image}
                    priority={index === 0}
                  />
                  <div className={styles.scrim} aria-hidden="true" />
                </div>
                <div className={styles.tags}>
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className={tagIndex === 0 ? styles.primaryTag : styles.secondaryTag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className={styles.copyPanel}>
                  <h3>{item.title}</h3>
                  <p className={styles.summary}>{item.summary}</p>
                  <p className={styles.description}>{item.description}</p>
                  <ul className={styles.metrics} aria-label={`${item.title} operational scope`}>
                    {item.metrics.map((metric) => <li key={metric}>{metric}</li>)}
                  </ul>
                  {item.note ? <p className={styles.note}>{item.note}</p> : null}
                </div>
                <Link href={item.href ?? "/case-studies"} className={styles.cta}>
                  View Case Study <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              </article>
            </CardSticky>
          ))}
          <div className={styles.stackSpacer} aria-hidden="true" />
        </ContainerScroll>
      </div>
    </section>
  );
}
