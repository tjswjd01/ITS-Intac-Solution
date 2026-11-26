import { Cog, UsersRound, Workflow, type LucideIcon } from "lucide-react";

const capabilities: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Operations Management",
    description: "Reliable site operations and day-to-day execution.",
    icon: Cog,
  },
  {
    title: "Staffing & Workforce Management",
    description: "Flexible workforce support for logistics, warehouse, and production.",
    icon: UsersRound,
  },
  {
    title: "Automation",
    description: "Practical process improvement through automation.",
    icon: Workflow,
  },
];

export default function ServicesCapabilities() {
  return (
    <section aria-label="Our capabilities" className="bg-white py-7 md:py-9">
      <div className="layout-container">
        <ul className="grid gap-2 md:grid-cols-3 md:gap-0">
          {capabilities.map(({ title, description, icon: Icon }, index) => (
            <li
              key={title}
              className={`flex min-w-0 items-center gap-4 px-3 py-4 md:px-6 lg:px-8 ${index ? "md:border-l md:border-its-line" : ""}`}
            >
              <Icon
                className="h-9 w-9 shrink-0 text-[#2B5FB4]"
                strokeWidth={1.65}
                aria-hidden
              />
              <div className="min-w-0">
                <h2 className="text-[17px] font-semibold leading-tight tracking-[-0.02em] text-its-navy sm:text-[18px]">
                  {title}
                </h2>
                <p className="mt-1 text-[14px] leading-[1.5] text-its-slate-ink">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
