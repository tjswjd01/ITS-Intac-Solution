import Image from "next/image";
import {
  Cog,
  Gauge,
  Layers3,
  MonitorCog,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { SectionTitle } from "@/components/site/primitives";

import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import styles from "./HomeItsDifference.module.css";

const differenceCards: {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    id: "01",
    title: "Direct Operational Management",
    description:
      "Hands-on supervision and daily execution, with direct accountability for workforce and site operations.",
    Icon: UsersRound,
  },
  {
    id: "02",
    title: "KPI-Driven Performance",
    description:
      "Structured performance tracking across productivity, quality, staffing, and operational outcomes.",
    Icon: Gauge,
  },
  {
    id: "03",
    title: "Proprietary NEMO Technology",
    description:
      "Internal management technology supporting operational visibility, workforce coordination, and reporting.",
    Icon: MonitorCog,
  },
  {
    id: "04",
    title: "Engineering & Automation",
    description:
      "In-house engineering capabilities supporting refurbishment process automation and facility AMRs.",
    Icon: Cog,
  },
  {
    id: "05",
    title: "End-to-End Service Scope",
    description:
      "From direct hire and workforce support to fully managed operations, ITS connects the entire execution process.",
    Icon: Layers3,
  },
];

export default function HomeItsDifference() {
  return (
    <section aria-labelledby="its-difference-heading" className={styles.section}>
      <div className="layout-container">
        <div className={styles.content}>
          <HomeReveal className={styles.heading}>
            <NumberedSectionEyebrow number="06" label="The ITS Difference" />
            <SectionTitle className={styles.title}>
              <span id="its-difference-heading">
                Beyond Staffing. Built for Operational Execution.
              </span>
            </SectionTitle>
            <p className={styles.intro}>
              From direct hire to fully managed operations, ITS combines hands-on
              management, measurable performance, proprietary technology, and engineering
              capabilities.
            </p>
          </HomeReveal>

          <div className={styles.columns}>
            <div className={styles.photoSticky}>
              <div className={styles.photoFrame}>
                <Image
                  src="/images/its-hhp.png"
                  alt="Team members working across an ITS refurbishment and assembly operation"
                  fill
                  sizes="(min-width: 1100px) 48vw, 100vw"
                  className={styles.photo}
                  priority={false}
                />
              </div>
            </div>

            <div className={styles.cards} role="list" aria-label="What makes ITS different">
              {differenceCards.map(({ id, title, description, Icon }, index) => (
                <HomeReveal
                  key={id}
                  delay={index * 0.055}
                  className={styles.cardReveal}
                >
                  <article className={styles.card} role="listitem">
                    <div className={styles.cardTop}>
                      <span className={styles.iconTile}>
                        <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                      </span>
                      <span className={styles.cardNumber}>{id}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{title}</h3>
                    <p className={styles.cardDescription}>{description}</p>
                  </article>
                </HomeReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
