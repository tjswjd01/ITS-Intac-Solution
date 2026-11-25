import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { navyButtonClassName } from "@/components/site/primitives";

import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import styles from "./HomeOurGoal.module.css";

export default function HomeOurGoal() {
  return (
    <section aria-labelledby="home-goal-heading" className={styles.section}>
      <div className="layout-container">
        <div className={styles.grid}>
          <HomeReveal className={styles.panelReveal}>
            <div className={styles.textPanel}>
              <NumberedSectionEyebrow number="05" label="Our Goal" className={styles.eyebrow} />
              <h2 id="home-goal-heading" className={styles.title}>
                Your Total HR &amp; Operations Management Partner.
              </h2>
              <p className={styles.copy}>
                Our goal is to simplify workforce and HR management by bringing recruiting,
                employment administration, onsite operations, and performance management
                together under one integrated approach.
              </p>
              <p className={styles.copy}>
                From a single hire to a fully managed operation, ITS helps businesses focus
                on growth while we support the people and processes behind it.
              </p>
              <Link href="/contact" className={`${navyButtonClassName} ${styles.cta}`}>
                Contact Us <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </HomeReveal>

          <HomeReveal delay={0.12} className={styles.imageReveal}>
            <div className={styles.imagePanel}>
              <Image
                src="/images/its-2022.png"
                alt="Team members working across an ITS production and refurbishment floor"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={styles.image}
              />
            </div>
          </HomeReveal>
        </div>
      </div>
    </section>
  );
}
