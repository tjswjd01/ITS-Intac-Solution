import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users, Workflow, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { lightButtonClassName } from "@/components/site/primitives";
import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import styles from "./HomeWhyIts.module.css";
import { whyIts } from "./homeContent";

const icons: Record<(typeof whyIts.points)[number]["key"], LucideIcon> = {
  engineering: Wrench,
  workforce: Users,
  quality: ShieldCheck,
  integrated: Workflow,
};

export default function HomeWhyIts() {
  return (
    <section aria-labelledby="why-its-heading" className={styles.section}>
      <div className="layout-container">
        <HomeReveal className={styles.header}>
          <NumberedSectionEyebrow number="02" label="Why ITS" />
          <h2 id="why-its-heading" className={styles.heading}>
            {whyIts.title}
          </h2>
        </HomeReveal>

        <div className={styles.composition}>
          <ul className={styles.cards}>
            {whyIts.points.map((point, index) => {
              const Icon = icons[point.key];
              return (
                <li key={point.key}>
                  <HomeReveal delay={index * 0.08} className={styles.card}>
                    <Icon className={styles.icon} strokeWidth={1.6} aria-hidden />
                    <h3 className={styles.cardTitle}>{point.title}</h3>
                    <p className={styles.description}>{point.description}</p>
                  </HomeReveal>
                </li>
              );
            })}
          </ul>

          <HomeReveal className={styles.bannerWrap} delay={0.12}>
            <div className={styles.banner}>
              <Image
                src={whyIts.image}
                alt={whyIts.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 32vw"
                className={styles.photo}
              />
              <div aria-hidden="true" className={styles.gradient} />
              <div className={styles.overlay}>
                <h3>{whyIts.imageHeading}</h3>
                <Link href={whyIts.cta.href} className={lightButtonClassName}>
                  {whyIts.cta.label}
                </Link>
              </div>
            </div>
          </HomeReveal>
        </div>
      </div>
    </section>
  );
}
