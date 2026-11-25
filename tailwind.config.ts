import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F14",
        navy: "#14243D", // legacy alias of its-navy
        "navy-dark": "#0F1B2E",
        "navy-accent": "#1D3252",
        muted: "#566173",
        surface: "#F5F6F8",
        border: "#E3E5E8",
        // Home redesign palette (Nov 2026). Additive: existing tokens above are unchanged.
        its: {
          navy: "#13243F", // headings, primary CTAs, the single dark module
          slate: "#8A94A3", // dividers, icons, large supporting type only (3.1:1)
          "slate-ink": "#566173", // body copy (5.3:1 on cool)
          offwhite: "#F5F6F8", // quiet surface on inner pages
          cool: "#EAEDF2", // section bands and proof cards
          dusty: "#A5B5C5", // icon strokes
          "dusty-soft": "#EDF1F5", // icon tiles
          mint: "#8FA3BE", // decorative rules and dots only
          "mint-ink": "#3D5578", // secondary eyebrow text (7.0:1 on offwhite)
          accent: "#2B5FB4", // the one highlight per section (white text 6.2:1)
          "accent-ink": "#2B5FB4", // accent text and numbered eyebrows (6.2:1 on white)
          "accent-soft": "#E8EFFA", // highlighted card background
          line: "#E2E5EA", // card borders
          charcoal: "#1C2430", // the one mid-page dark section and dark tiles
          warm: "#E5E8ED", // mid-tone gray bands and tiles
          "soft-slate": "#A3AEBE", // lines, icons and secondary text on dark
        },
      },
      boxShadow: {
        premium: "0 18px 50px rgba(15, 23, 42, 0.06)",
        glow:
          "0 0 0 1px rgba(5, 38, 89, 0.06), 0 0 24px rgba(5, 71, 160, 0.16)",
        "glow-strong":
          "0 0 0 1px rgba(5, 38, 89, 0.08), 0 0 32px rgba(5, 71, 160, 0.22)",
      },
      borderRadius: {
        premium: "28px",
        xl2: "32px",
      },
      maxWidth: {
        shell: "1380px",
        "shell-desktop": "1520px",
      },
      fontFamily: {
        sans: [
          "var(--font-pretendard)",
          "var(--font-pretendard-kr)",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        "footer-shine": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(320%)" },
        },
        floatChart: {
          "0%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(6px)" },
          "100%": { transform: "translateX(0px)" },
        },
        aurora: {
          "0%": { backgroundPosition: "50% 50%, 50% 50%" },
          "100%": { backgroundPosition: "350% 50%, 350% 50%" },
        },
        // The list is rendered twice, so -50% lands on an identical frame.
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "footer-shine": "footer-shine 14s ease-in-out infinite",
        floatChart: "floatChart 6s ease-in-out infinite",
        aurora: "aurora 60s linear infinite",
        marquee: "marquee 46s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
