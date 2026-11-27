import { Activity, BadgeCheck, Gauge, RotateCcw, ShieldCheck, Timer } from "lucide-react";

import { StatementBand } from "@/components/site/primitives";

import OperationsSectionHeader from "./OperationsSectionHeader";

const metricCards = [
  {
    type: "hero",
    value: "0.0003%",
    label: "Defect Rate",
    description:
      "Measured under the inspection and reporting method agreed with the customer, and reviewed with them on the agreed cadence.",
  },
  {
    type: "icon",
    icon: BadgeCheck,
    label: "First Pass Yield",
    description:
      "Share of devices passing the relevant process without rework on the first pass.",
  },
  {
    type: "chart",
    icon: Activity,
    label: "Functional Pass Rate",
    description:
      "Devices meeting required functional and RF testing standards.",
  },
  {
    type: "wideChart",
    icon: Timer,
    label: "Turnaround Time",
    description:
      "Processing time from a defined intake event to outbound completion.",
  },
  {
    type: "widePeople",
    icon: ShieldCheck,
    label: "Quality Score",
    description:
      "Customer-defined composite or audit quality indicators, where used.",
  },
] as const;

function MiniLineChart() {
  return (
    <svg className="h-[120px] w-full" viewBox="0 0 360 120" fill="none">
      <path
        d="M8 82 C38 48, 64 76, 92 50 C118 24, 134 88, 168 56 C198 26, 218 80, 246 48 C278 14, 304 42, 352 28"
        stroke="#13243F"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 82 C38 48, 64 76, 92 50 C118 24, 134 88, 168 56 C198 26, 218 80, 246 48 C278 14, 304 42, 352 28 L352 120 L8 120 Z"
        fill="url(#kpiGradient)"
        opacity="0.18"
      />
      <defs>
        <linearGradient id="kpiGradient" x1="0" y1="20" x2="0" y2="120">
          <stop stopColor="#13243F" />
          <stop offset="1" stopColor="#13243F" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MetricCard({ card }: { card: (typeof metricCards)[number] }) {
  if (card.type === "hero") {
    return (
      <article className="relative col-span-full flex min-h-[300px] overflow-hidden rounded-[24px] border border-black/10 bg-white p-8 shadow-[0_8px_32px_rgba(15,23,42,0.05)] lg:col-span-2">
        <div className="m-auto text-center">
          <div className="relative mx-auto flex h-32 w-72 items-center justify-center">
            <div className="absolute inset-x-4 top-1/2 h-24 -translate-y-1/2 rounded-[50%] border-[10px] border-[#13243F]/5" />
            <div className="absolute inset-x-8 top-1/2 h-16 -translate-y-1/2 rotate-[-8deg] rounded-[50%] border-[6px] border-[#8FA3BE]/10" />
            <p className="relative bg-gradient-to-r from-[#13243F] via-[#2B5FB4] to-[#8FA3BE] bg-clip-text text-[56px] font-semibold tracking-[-0.07em] text-transparent md:text-[64px]">
              {card.value}
            </p>
          </div>

          <h3 className="mt-6 text-[34px] font-semibold tracking-[-0.05em] text-[#13243F]">
            {card.label}
          </h3>

          <p className="mx-auto mt-4 max-w-[420px] text-[15px] leading-[1.7] text-[#566173]">
            {card.description}
          </p>
        </div>
      </article>
    );
  }

  if (card.type === "chart") {
    return (
      <article className="col-span-full overflow-hidden rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_8px_32px_rgba(15,23,42,0.05)] sm:col-span-3 lg:col-span-2">
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF1F5] text-[#13243F]">
            <Gauge className="h-5 w-5" />
          </div>
          <p className="text-[18px] font-semibold tracking-[-0.04em] text-[#13243F]">
            Performance
          </p>
        </div>

        <div className="mt-8">
          <MiniLineChart />
        </div>

        <h3 className="mt-8 text-center text-[22px] font-semibold tracking-[-0.04em] text-[#13243F]">
          {card.label}
        </h3>
        <p className="mx-auto mt-3 max-w-[380px] text-center text-[14px] leading-[1.65] text-[#566173]">
          {card.description}
        </p>
      </article>
    );
  }

  if (card.type === "wideChart") {
    return (
      <article className="relative col-span-full overflow-hidden rounded-[24px] border border-black/10 bg-white p-7 shadow-[0_8px_32px_rgba(15,23,42,0.05)] lg:col-span-3">
        <div className="grid gap-8 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-[#13243F]">
              <Timer className="h-5 w-5" />
            </div>
            <h3 className="mt-16 text-[24px] font-semibold tracking-[-0.04em] text-[#13243F] sm:mt-24">
              {card.label}
            </h3>
            <p className="mt-3 max-w-[320px] text-[15px] leading-[1.7] text-[#566173]">
              {card.description}
            </p>
          </div>

          <div className="rounded-tl-[20px] border-l border-t border-black/10 p-5">
            <div className="mb-4 flex gap-1.5">
              <span className="h-2 w-2 rounded-full border border-black/10" />
              <span className="h-2 w-2 rounded-full border border-black/10" />
              <span className="h-2 w-2 rounded-full border border-black/10" />
            </div>
            <MiniLineChart />
          </div>
        </div>
      </article>
    );
  }

  if (card.type === "widePeople") {
    return (
      <article className="relative col-span-full overflow-hidden rounded-[24px] border border-black/10 bg-white p-7 shadow-[0_8px_32px_rgba(15,23,42,0.05)] lg:col-span-3">
        <div className="grid gap-8 sm:grid-cols-[0.95fr_1.05fr] sm:items-center">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-[#13243F]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-16 text-[24px] font-semibold tracking-[-0.04em] text-[#13243F] sm:mt-24">
              {card.label}
            </h3>
            <p className="mt-3 max-w-[360px] text-[15px] leading-[1.7] text-[#566173]">
              {card.description}
            </p>
          </div>

          <div className="relative min-h-[220px]">
            {["Inspection", "Testing", "QA", "Returns"].map((label, index) => (
              <div
                key={label}
                className="absolute rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-[#13243F] shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
                style={{
                  top: `${20 + index * 42}px`,
                  right: `${index % 2 === 0 ? 40 : 100}px`,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </article>
    );
  }

  const Icon = card.icon;

  return (
    <article className="relative col-span-full overflow-hidden rounded-[24px] border border-black/10 bg-white p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.05)] sm:col-span-3 lg:col-span-2">
      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-black/10 bg-[#F5F6F8] text-[#13243F]">
        <Icon className="h-10 w-10" strokeWidth={1.5} />
      </div>

      <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.04em] text-[#13243F]">
        {card.label}
      </h3>
      <p className="mx-auto mt-3 max-w-[340px] text-[15px] leading-[1.7] text-[#566173]">
        {card.description}
      </p>
    </article>
  );
}

export default function RBKPI() {
  return (
    <section className="section-shell border-t border-black/[0.06] bg-white">
      <div className="layout-container">
        <OperationsSectionHeader
          eyebrow="Customer-Defined KPIs"
          title="Measured Against the Standards That Matter."
          description="ITS monitors refurbishment quality, first-pass performance, throughput, and turnaround against the metrics and reporting cadence agreed with each customer. Performance reviews help identify exceptions, guide corrective actions, and support continuous improvement."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-6">
          {metricCards.map((card) => (
            <MetricCard key={card.label} card={card} />
          ))}
        </div>

        <div className="mt-10 grid gap-6 rounded-[24px] border border-black/10 bg-[#F5F6F8] px-7 py-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-its-accent-ink">
              KPI operating loop
            </p>
            <p className="mt-3 text-[18px] font-semibold tracking-[-0.03em] text-[#13243F]">
              Measure → Review → Correct → Improve
            </p>
          </div>
          <div>
            <p className="text-[14px] leading-[1.7] text-[#566173]">
              Reported where operational records support them: daily throughput
              against the agreed plan, rework rate, on-time delivery, recovery
              or yield rate under a defined grading standard, and productivity
              per direct labor hour.
            </p>
            <p className="mt-3 text-[13px] leading-[1.7] text-[#8A94A3]">
              Measures, targets and reporting cadence are set per contract.
              Figures other than the defect rate above are reported to the
              customer rather than published here.
            </p>
          </div>
        </div>

        <StatementBand className="mt-10" highlight="managed as one operation.">
          People, process, materials, quality, delivery and KPIs,
        </StatementBand>
      </div>
    </section>
  );
}