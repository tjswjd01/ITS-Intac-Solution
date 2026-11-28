import { Eyebrow } from "@/components/site/primitives";
import Reveal from "@/components/site/Reveal";
import { recruitV4 } from "@/content/directHire";

/**
 * 01 — the searches ITS runs, by function.
 *
 * The earlier version sorted roles into Core / Specialized / Scalable and
 * tagged each tier with an engagement model, which read as though seniority
 * decided who employs the hire. It does not: Direct Placement is defined by
 * the client employing the person, whatever the role. So the section is
 * organised by functional specialty, and the representative positions are
 * set as a line of type rather than two dozen chips.
 */
export default function WhoWePlace() {
  return (
    <section aria-labelledby="recruit-heading" className="bg-white py-12 md:py-16">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={1}>{recruitV4.label}</Eyebrow>
            <h2
              id="recruit-heading"
              className="mt-5 max-w-[620px] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-its-navy"
            >
              {recruitV4.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {recruitV4.copy}
          </p>
        </div>

        <ul className="mt-11 border-t border-its-line">
          {recruitV4.specialties.map((item, index) => (
            <li key={item.key}>
              <Reveal delay={(index % 3) * 0.04}>
                <div className="grid gap-2 border-b border-its-line py-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:items-baseline lg:gap-10">
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden
                      className="font-mono text-[12px] tabular-nums tracking-[0.12em] text-its-dusty"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[17.5px] font-semibold leading-[1.3] tracking-[-0.025em] text-its-navy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.7] text-its-slate-ink lg:pl-0">
                    {item.roles}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[760px] text-[13px] leading-[1.7] text-its-slate">
          {recruitV4.note}
        </p>
      </div>
    </section>
  );
}
