import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";

import { coreServices, type CoreServiceKey } from "@/content/services";
import { servicesHubSolutions } from "@/content/servicesHub";
import styles from "./ServicesMosaic.module.css";

const serviceContent: {
  key: CoreServiceKey;
  title: string;
  description: string;
  highlights: readonly [string, string];
}[] = [
  {
    key: "managed-operations",
    title: "Managed Operations",
    description:
      "Engineering-led onsite management, quality control, and operational execution.",
    highlights: ["Onsite operations & supervision", "Quality & productivity management"],
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    description:
      "Flexible workforce deployment, coordination, and administration.",
    highlights: ["Workforce planning & deployment", "Day-to-day workforce coordination"],
  },
  {
    key: "direct-hire",
    title: "Direct Placement",
    description:
      "Professional, technical, and Korean-English bilingual recruiting.",
    highlights: ["Targeted talent sourcing", "End-to-end recruitment support"],
  },
  {
    key: "market-entry",
    title: "U.S. Market Entry",
    description:
      "Operational and workforce setup support for companies expanding to the U.S.",
    highlights: ["U.S. workforce setup", "Local operational coordination"],
  },
  {
    key: "automation",
    title: "Automation Solutions",
    description:
      "Refurbishment process automation and facility AMR solutions.",
    highlights: ["Custom process automation equipment", "Facility AMRs"],
  },
];

const imageByService: Partial<Record<CoreServiceKey, { src: string; alt: string }>> = {
  "managed-operations": {
    src: "/images/its-hhp.png",
    alt: "ITS operations floor with active workstations",
  },
  staffing: {
    src: "/images/who-warehouse.jpeg",
    alt: "ITS warehouse and production work area",
  },
  "direct-hire": {
    src: "/images/IMG_8973.JPG",
    alt: "ITS team members working on a production line",
  },
  "market-entry": {
    src: "/images/its-2022.png",
    alt: "ITS facility prepared for operational work",
  },
  automation: {
    src: "/images/its-automation.jpeg",
    alt: "ITS automation equipment and inspection stations",
  },
};

export default function ServicesMosaic() {
  return (
    <section aria-label="Integrated service overview" className={styles.section}>
      <div className={`layout-container ${styles.list}`}>
        {serviceContent.map((item, index) => {
          const route = coreServices.find((service) => service.key === item.key);
          const image = imageByService[item.key];
          if (!route || !image) return null;

          const imageFirst = index % 2 === 0;

          return (
            <article
              key={item.key}
              className={styles.panel}
              data-image-first={imageFirst}
            >
              <div className={styles.photoFrame}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 250px, (min-width: 640px) 28vw, 32vw"
                  className={styles.photo}
                />
              </div>

              <div className={styles.copy}>
                <p className={styles.number}>0{index + 1}</p>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
                <ul className={styles.highlights}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>
                      <CircleCheck aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={route.href}
                  className={styles.link}
                  aria-label={`Explore ${item.title}`}
                >
                  <span>Explore service</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowRight />
                  </span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
