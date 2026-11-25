import Image from "next/image";
import Link from "next/link";
import HomeReveal from "./HomeReveal";
import styles from "./IntegratedSolutionsGrid.module.css";

export type SolutionImage = {
  src: string;
  alt: string;
};

export type Solution = {
  id:
    | "managed-operations"
    | "workforce-solutions"
    | "direct-hire"
    | "us-market-entry"
    | "automation";
  title: string;
  description: string;
  href: string;
  image: SolutionImage;
};

type Props = {
  solutions: readonly Solution[];
};

const ORDER: Solution["id"][] = [
  "managed-operations",
  "workforce-solutions",
  "direct-hire",
  "us-market-entry",
  "automation",
];

export default function IntegratedSolutionsGrid({ solutions }: Props) {
  const byId = new Map(solutions.map((solution) => [solution.id, solution]));
  const ordered = ORDER.map((id) => byId.get(id)).filter(
    (solution): solution is Solution => solution !== undefined,
  );

  return (
    <section
      className={styles.section}
      aria-labelledby="integrated-solutions-title"
    >
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Our Solutions</p>
          <h2 id="integrated-solutions-title">Our Integrated Solutions</h2>
          <p>
            A comprehensive suite of workforce and operations services designed
            to help your business operate, scale, and succeed in the U.S.
          </p>
        </header>

        <ul className={styles.grid}>
          {ordered.map((solution, index) => (
            <li key={solution.id} className={styles.item}>
              <HomeReveal delay={index * 0.08} className={styles.reveal}>
                <Link
                  href={solution.href}
                  className={`${styles.card} ${index < 2 ? styles.featured : styles.standard}`}
                  aria-label={`Explore ${solution.title}`}
                >
                  <Image
                    src={solution.image.src}
                    alt={solution.image.alt}
                    fill
                    sizes={
                      index < 2
                        ? "(max-width: 767px) 100vw, 50vw"
                        : "(max-width: 767px) 100vw, 33vw"
                    }
                    className={styles.image}
                  />
                  <span className={styles.gradient} aria-hidden="true" />
                  <span className={styles.content}>
                    <span className={styles.title}>{solution.title}</span>
                    <span className={styles.description}>{solution.description}</span>
                    <span className={styles.cta}>
                      Explore service <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </HomeReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
