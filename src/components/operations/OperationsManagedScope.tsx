import {
  BarChart3,
  Cog,
  ClipboardCheck,
  ShieldCheck,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

import Reveal from "@/components/site/Reveal";
import { accentAt } from "@/components/site/accents";
import { Eyebrow, IconTile, SectionTitle } from "@/components/site/primitives";
import { managed } from "@/content/managedOperations";

const icons: Record<(typeof managed.items)[number]["key"], LucideIcon> = {
  workforce: Users,
  supervision: UserCog,
  process: ClipboardCheck,
  quality: ShieldCheck,
  equipment: Cog,
  reporting: BarChart3,
};

/** The six things ITS carries under Managed Operations. */
export default function OperationsManagedScope() {
  return (
    <section aria-labelledby="managed-scope-heading" className="bg-white py-16 md:py-24">
      <div className="layout-container">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow rule index={1}>
              {managed.eyebrow}
            </Eyebrow>
            <SectionTitle className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)]">
              <span id="managed-scope-heading">{managed.title}</span>
            </SectionTitle>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.7] text-its-slate-ink lg:border-l lg:border-its-line lg:pl-8">
            {managed.copy}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {managed.items.map((item, index) => (
            <li key={item.key}>
              <Reveal delay={index * 0.04} className="h-full">
                <div className="flex h-full flex-col rounded-[20px] border border-its-line bg-its-offwhite p-6">
                  <IconTile icon={icons[item.key]} accent={accentAt(index)} size="lg" />
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em] text-its-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-its-slate-ink">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
