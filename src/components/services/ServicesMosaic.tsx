import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";

import { coreServices, type CoreServiceKey } from "@/content/services";
import { servicesHubSolutions } from "@/content/servicesHub";
import styles from "./ServicesMosaic.module.css";

/**
 * Row copy for the services overview.
 *
 * Every sentence restates scope already published elsewhere on the site —
 * the ownership split in src/content/scope.ts and the service subtexts in
 * src/content/services.ts. No figures, client names or guarantees.
 * Automation stays described as equipment used inside the ITS facility.
 */
const serviceContent: {
  key: CoreServiceKey;
  title: string;
  description: string;
  highlights: readonly [
    { label: string; detail: string },
    { label: string; detail: string },
  ];
}[] = [
  {
    key: "managed-operations",
    title: "Managed Operations",
    description:
      "Engineering-led onsite management, quality control and operational execution. Within an agreed scope ITS carries the whole function: recruiting and employing the crew, supervising the floor, owning process and quality, and reporting the results back to you.",
    highlights: [
      {
        label: "Onsite operations & supervision",
        detail:
          "Shift leads, scheduling and attendance run by ITS, so the floor has one owner instead of a split chain of command.",
      },
      {
        label: "Quality & productivity management",
        detail:
          "Workflows, QA and productivity sit with us, managed against defined measures with structured reporting on how the operation performs.",
      },
    ],
  },
  {
    key: "staffing",
    title: "Staffing & Workforce Management",
    description:
      "Flexible workforce deployment, coordination and administration for logistics, warehouse, manufacturing and professional roles. ITS is the employer of record; day-to-day work direction is shared with your team according to the assignment.",
    highlights: [
      {
        label: "Workforce planning & deployment",
        detail:
          "Sourcing, screening and onboarding a crew sized to your volume, with employment, payroll and benefits carried by ITS.",
      },
      {
        label: "Day-to-day workforce coordination",
        detail:
          "Attendance, scheduling and replacements handled alongside your supervisors, with reporting on how the crew is performing.",
      },
    ],
  },
  {
    key: "direct-hire",
    title: "Direct Placement",
    description:
      "Professional, technical and Korean–English bilingual recruiting. ITS runs the search from first brief to offer stage, and your company employs the hire directly.",
    highlights: [
      {
        label: "Targeted talent sourcing",
        detail:
          "Searches built around the role you actually need to fill, across engineering, analytics, finance, HR, supply chain and leadership.",
      },
      {
        label: "End-to-end recruitment support",
        detail:
          "Screening, presentation, interview coordination and offer stage, so your team spends its time only on candidates worth meeting.",
      },
    ],
  },
  {
    key: "market-entry",
    title: "U.S. Market Entry",
    description:
      "Operational and workforce setup support for companies expanding into the U.S. Workforce planning, facility support and local coordination from a Texas base, in Korean and English.",
    highlights: [
      {
        label: "U.S. workforce setup",
        detail:
          "Hiring plan, employment structure and the first crews, so a new site can start operating rather than waiting on headcount.",
      },
      {
        label: "Local operational coordination",
        detail:
          "On-the-ground coordination with your head office, bridging Korean and English across management and the floor.",
      },
    ],
  },
  {
    key: "automation",
    title: "Automation Solutions",
    description:
      "Automation applied inside the ITS refurbishment operation: equipment our engineers design and build for the process, and the robots that move material through the facility.",
    highlights: [
      {
        label: "Custom process automation equipment",
        detail:
          "Inspection, testing and grading equipment built for the refurbishment line by the same engineers who run it.",
      },
      {
        label: "Facility AMRs",
        detail:
          "Autonomous mobile robots moving material between stations inside the refurbishment facility.",
      },
    ],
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
                  sizes="(min-width: 1100px) 46vw, (min-width: 768px) 42vw, 100vw"
                  className={styles.photo}
                />
              </div>

              <div className={styles.copy}>
                <p className={styles.number}>0{index + 1}</p>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
                <ul className={styles.highlights}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight.label}>
                      <CircleCheck aria-hidden="true" />
                      <span>
                        <strong>{highlight.label}:</strong> {highlight.detail}
                      </span>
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
