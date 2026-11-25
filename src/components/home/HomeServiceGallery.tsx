import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/site/primitives";
import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import styles from "./HomeServiceGallery.module.css";
import { serviceGallery } from "./homeContent";

export default function HomeServiceGallery() {
  return (
    <section aria-labelledby="home-service-gallery-heading" className={styles.section}>
      <div className="layout-container">
        <HomeReveal className={styles.heading}>
          <div>
            <NumberedSectionEyebrow number="03" label="Our Services" />
            <SectionTitle className="mt-3 text-[clamp(1.65rem,2.7vw,2.3rem)]">
              <span id="home-service-gallery-heading">{serviceGallery.title}</span>
            </SectionTitle>
          </div>
          <p>{serviceGallery.copy}</p>
        </HomeReveal>

        <div
          className={styles.viewport}
          role="region"
          aria-label="Service photography. Focus or hover to pause the motion."
          tabIndex={0}
        >
          <div className={styles.track}>
            <div className={styles.group}>
              {serviceGallery.items.map((item) => (
                <Link key={item.title} href={item.href} className={styles.card}>
                  <span className={styles.imageFrame}>
                    <Image src={item.image} alt={item.alt} fill sizes="256px" className={styles.image} />
                  </span>
                  <span className={styles.label}>{item.title}</span>
                </Link>
              ))}
            </div>
            <div className={styles.group} aria-hidden="true" inert>
              {serviceGallery.items.map((item) => (
                <div key={item.title} className={styles.card}>
                  <span className={styles.imageFrame}>
                    <Image src={item.image} alt="" fill sizes="256px" className={styles.image} />
                  </span>
                  <span className={styles.label}>{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
