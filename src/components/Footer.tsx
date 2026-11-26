import Image from "next/image";
import Link from "next/link";
import { coreServices } from "@/content/services";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

const serviceLinks = [
  ...coreServices.map(({ label, href }) => ({ label, href })),
  { label: "All Solutions", href: "/services" },
];

const contactLinks = [
  { label: "Get in Touch", href: "/contact" },
  { label: "Locations", href: "/contact#locations" },
];

function FooterColumn({
  title,
  links,
  className = "",
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9AA7B8]">
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[15px] leading-snug text-[#C6CFDB] transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#1A2838] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(120,150,195,0.085) 1px, transparent 1px), linear-gradient(180deg, rgba(120,150,195,0.055) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "linear-gradient(170deg, #000 0%, rgba(0,0,0,0.35) 58%, transparent 92%)",
          maskImage:
            "linear-gradient(170deg, #000 0%, rgba(0,0,0,0.35) 58%, transparent 92%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 80% at 12% 0%, rgba(43,95,180,0.16), transparent 58%)",
        }}
      />

      <div className="layout-container py-12 sm:py-14 md:py-16">
        <div className="flex flex-col items-start gap-7 border-b border-white/[0.12] pb-10 md:flex-row md:items-center md:justify-between md:gap-14 md:pb-12">
          <p className="max-w-[680px] text-[clamp(1.35rem,2.4vw,1.7rem)] font-semibold leading-[1.3] tracking-[-0.025em] text-white">
            Workforce, operations and the engineering behind them — carried by one partner.
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-2.5 rounded-full bg-white px-7 text-[15px] font-semibold text-[#1A2838] transition-colors duration-200 hover:bg-[#E8EDF1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get in Touch
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
        </div>

        <div className="mt-12 flex flex-col gap-10 sm:grid sm:grid-cols-2 sm:gap-12 lg:grid lg:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] lg:gap-0">
          <div className="max-w-md lg:pr-12">
            <Link href="/" className="inline-block">
              <Image
                src="/images/its-logo.png"
                alt="ITS Intac Solution"
                width={140}
                height={36}
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#A3AEBE] md:text-base md:leading-8">
              ITS is an integrated workforce and operations partner, providing
              Managed Operations, Staffing &amp; Workforce Management, Direct
              Placement, U.S. Market Entry, and Automation Solutions.
            </p>
          </div>

          <FooterColumn
            title="Company"
            links={companyLinks}
            className="border-t border-white/[0.12] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />

          <FooterColumn
            title="Solutions"
            links={serviceLinks}
            className="border-t border-white/[0.12] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />

          <FooterColumn
            title="Contact"
            links={contactLinks}
            className="border-t border-white/[0.12] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />
        </div>

        <div className="mt-12 border-t border-white/[0.10] pt-7 md:mt-14 md:pt-8">
          <p className="text-sm text-[#9AA7B8]">
            © {year} ITS Intac Solution. All rights reserved.
          </p>
        </div>

        {/* Silver, very light, and clipped to the glyphs: a vertical fade that
            starts visible and is gone before the baseline. No blur. */}
        <div
          aria-hidden="true"
          className="home-footer-wordmark pointer-events-none relative mt-10 h-[86px] select-none overflow-hidden sm:h-[116px] md:mt-12 md:h-[168px]"
        >
          <span
            className="absolute inset-x-0 bottom-[-0.06em] block whitespace-nowrap bg-clip-text text-center font-bold leading-[0.9] tracking-[-0.045em] text-transparent"
            style={{
              fontSize: "clamp(38px, 11.6vw, 184px)",
              backgroundImage:
                "linear-gradient(104deg, transparent 14%, rgba(244,249,255,0.30) 34%, rgba(255,255,255,0.40) 44%, rgba(214,228,245,0.16) 55%, transparent 72%), " +
                "linear-gradient(to bottom, rgba(226,234,244,0.42) 0%, rgba(196,209,226,0.24) 26%, rgba(163,179,201,0.10) 48%, rgba(140,156,177,0.03) 62%, rgba(140,156,177,0) 74%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 30%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.12) 70%, transparent 82%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 30%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.12) 70%, transparent 82%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            INTAC SOLUTION
          </span>
        </div>
      </div>
    </footer>
  );
}
