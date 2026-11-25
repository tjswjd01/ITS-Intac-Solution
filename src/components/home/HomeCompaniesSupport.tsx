import { SectionTitle } from "@/components/site/primitives";

import CompaniesLogoMarquee, { type CompanyLogo } from "./CompaniesLogoMarquee";
import HomeReveal from "./HomeReveal";
import NumberedSectionEyebrow from "./NumberedSectionEyebrow";
import styles from "./HomeCompaniesSupport.module.css";

const approvedCompanyLogos: CompanyLogo[] = [
  { id: "samsung", name: "Samsung", src: "/images/logos/samsung.svg" },
  { id: "lx-pantos", name: "LX Pantos", src: "/images/logos/lx-pantos-en.png" },
  { id: "wonik-ips", name: "Wonik IPS", src: "/images/logos/wonik-ips.svg" },
];

export default function HomeCompaniesSupport() {
  return (
    <section aria-labelledby="companies-support-heading" className={styles.section}>
      <div className="layout-container">
        <HomeReveal className={styles.content}>
          <div className={styles.heading}>
            <NumberedSectionEyebrow number="07" label="Companies We Support" />
            <SectionTitle className={styles.title}>
              <span id="companies-support-heading">Trusted Across Operations</span>
            </SectionTitle>
          </div>
          <p className={styles.copy}>
            ITS supports teams working across workforce, engineering, logistics, and onsite
            operations.
          </p>
        </HomeReveal>
        <div className={styles.marqueeWrap}>
          <CompaniesLogoMarquee logos={approvedCompanyLogos} duration={57.14} />
        </div>
      </div>
    </section>
  );
}
