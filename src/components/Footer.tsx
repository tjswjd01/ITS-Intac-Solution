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
      <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-its-accent-ink">
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[15px] leading-snug text-[#566173] transition-colors duration-200 hover:text-[#13243F]"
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
    <footer className="relative bg-[#FFFFFF] text-[#13243F]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[#E2E5EA]" />
        <div className="absolute inset-y-0 w-1/2 animate-footer-shine bg-[linear-gradient(90deg,transparent_0%,rgba(10,58,134,0.14)_35%,rgba(17,17,17,0.55)_50%,rgba(10,58,134,0.14)_65%,transparent_100%)] shadow-[0_0_20px_rgba(10,58,134,0.22),0_0_8px_rgba(17,17,17,0.12)]" />
      </div>

      <div className="layout-container py-12 sm:py-14 md:py-16 lg:py-20">
        <div className="flex flex-col gap-10 sm:grid sm:grid-cols-2 sm:gap-12 lg:grid lg:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] lg:gap-0">
          <div className="max-w-md lg:pr-12">
            <Link href="/" className="inline-block">
              <Image
                src="/images/its-logo.png"
                alt="ITS Intac Solution"
                width={140}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#566173] md:text-base md:leading-8">
              ITS is an integrated workforce and operations partner, providing
              Managed Operations, Staffing &amp; Workforce Solutions, Direct
              Hire, U.S. Market Entry, and Automation &amp; Robotics.
            </p>
          </div>

          <FooterColumn
            title="Company"
            links={companyLinks}
            className="border-t border-[#E2E5EA] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />

          <FooterColumn
            title="Solutions"
            links={serviceLinks}
            className="border-t border-[#E2E5EA] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />

          <FooterColumn
            title="Contact"
            links={contactLinks}
            className="border-t border-[#E2E5EA] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          />
        </div>

        <div className="mt-12 border-t border-[#E2E5EA] pt-8 md:mt-14 md:pt-9">
          <p className="text-sm text-[#566173]">
            © {year} ITS Intac Solution. All rights reserved.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="home-footer-wordmark relative mt-12 mb-[-3rem] hidden h-[125px] overflow-hidden sm:mb-[-3.5rem] md:mb-[-4rem] md:h-[170px] lg:mb-[-5rem]"
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-[-10px] flex select-none justify-center md:bottom-[-42px]">
            <span
              className="block whitespace-nowrap bg-clip-text font-semibold leading-[0.85] tracking-[-0.055em] text-transparent"
              style={{
                fontSize: "clamp(40px, 13vw, 210px)",
                backgroundImage:
                  "linear-gradient(to bottom, rgba(102,121,145,0.20) 0%, rgba(102,121,145,0.14) 35%, rgba(102,121,145,0.07) 68%, rgba(102,121,145,0.02) 88%, rgba(102,121,145,0) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                filter: "blur(1.5px)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 35%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.18) 90%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 35%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.18) 90%, transparent 100%)",
              }}
            >
              INTAC SOLUTION
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
