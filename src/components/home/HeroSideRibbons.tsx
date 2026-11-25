import styles from "./HeroBrandPanels.module.css";

export default function HeroSideRibbons() {
  return (
    <svg className={styles.ribbons} viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="home-ribbon-left" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E8EFFA" stopOpacity="0.02"/><stop offset="0.48" stopColor="#B9CBE0" stopOpacity="0.7"/><stop offset="1" stopColor="#E8EFFA" stopOpacity="0.02"/></linearGradient>
        <linearGradient id="home-ribbon-right" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#E8EFFA" stopOpacity="0.02"/><stop offset="0.5" stopColor="#B9CBE0" stopOpacity="0.65"/><stop offset="1" stopColor="#E8EFFA" stopOpacity="0.02"/></linearGradient>
      </defs>
      <g className={styles.leftRibbon}>
        <path d="M-130 48 C70 166 12 310 214 428 C338 500 412 584 470 840" fill="none" stroke="url(#home-ribbon-left)" strokeWidth="112"/>
        <path d="M-130 48 C70 166 12 310 214 428 C338 500 412 584 470 840" fill="none" stroke="#E8EFFA" strokeOpacity=".5" strokeWidth="2"/>
      </g>
      <g className={styles.rightRibbon}>
        <path d="M1580 28 C1388 142 1488 308 1298 408 C1144 488 1114 604 1046 846" fill="none" stroke="url(#home-ribbon-right)" strokeWidth="128"/>
        <path d="M1580 28 C1388 142 1488 308 1298 408 C1144 488 1114 604 1046 846" fill="none" stroke="#E8EFFA" strokeOpacity=".42" strokeWidth="2"/>
      </g>
    </svg>
  );
}
