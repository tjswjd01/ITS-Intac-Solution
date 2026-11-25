import Image from "next/image";
import styles from "./HeroBrandPanels.module.css";

const panels = [
  { image: "/images/who-team.jpeg", alt: "ITS workforce coordinating onsite operations", letter: "I" },
  { image: "/images/its-hhp.png", alt: "Technicians working on the ITS operations floor", letter: "T" },
  { image: "/images/automation/equipment/grader.jpg", alt: "ITS technical equipment used in refurbishment operations", letter: "S" },
];

export default function HeroBrandPanels() {
  return (
    <div className={styles.panels} role="img" aria-label="ITS operations photography arranged as the letters I, T and S">
      {panels.map((panel, index) => (
        <div className={styles.panel} key={panel.letter}>
          <Image src={panel.image} alt="" fill priority sizes="(min-width: 768px) 210px, 28vw" className={styles.photo} />
          <svg className={styles.cutouts} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {index === 0 && <><rect x="0" y="0" width="31" height="100"/><rect x="69" y="0" width="31" height="100"/></>}
            {index === 1 && <><rect x="0" y="0" width="28" height="27"/><rect x="72" y="0" width="28" height="27"/><rect x="0" y="27" width="39" height="73"/><rect x="61" y="27" width="39" height="73"/></>}
            {index === 2 && <><rect x="0" y="0" width="15" height="100"/><rect x="85" y="0" width="15" height="100"/><rect x="15" y="28" width="50" height="13"/><rect x="35" y="60" width="50" height="13"/></>}
          </svg>
        </div>
      ))}
    </div>
  );
}
