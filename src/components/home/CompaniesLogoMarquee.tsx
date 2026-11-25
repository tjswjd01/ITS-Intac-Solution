import Image from "next/image";
import type { CSSProperties } from "react";

import styles from "./HomeCompaniesSupport.module.css";

export type CompanyLogo = {
  id: string;
  name: string;
  src: string;
};

type CompaniesLogoMarqueeProps = {
  logos: CompanyLogo[];
  duration?: number;
};

const SEQUENCES_PER_GROUP = 8;

export default function CompaniesLogoMarquee({
  logos,
  duration = 57.14,
}: CompaniesLogoMarqueeProps) {
  if (logos.length === 0) return null;

  const repeatedLogos = Array.from({ length: SEQUENCES_PER_GROUP }, () => logos).flat();

  return (
    <div
      className={styles.marqueeRegion}
      role="region"
      aria-label="Companies we support"
      tabIndex={0}
    >
      <div className={styles.marqueeRows}>
        {[0, 1].map((rowIndex) => (
          <div
            key={rowIndex}
            className={styles.marqueeRow}
            aria-hidden={rowIndex === 1}
          >
            <div
              className={styles.marqueeTrack}
              style={
                {
                  "--marquee-duration": `${duration}s`,
                  "--marquee-delay": rowIndex === 1 ? `${duration / -2}s` : "0s",
                } as CSSProperties
              }
            >
              {[0, 1].map((copyIndex) => (
                <div
                  key={copyIndex}
                  className={styles.logoGroup}
                  aria-hidden={copyIndex === 1}
                >
                  {repeatedLogos.map((logo, logoIndex) => (
                    <div key={`${copyIndex}-${logo.id}-${logoIndex}`} className={styles.logoTile}>
                      <Image
                        src={logo.src}
                        alt={
                          rowIndex === 0 && copyIndex === 0 && logoIndex < logos.length
                            ? logo.name
                            : ""
                        }
                        width={135}
                        height={54}
                        className={styles.logoImage}
                        unoptimized
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
