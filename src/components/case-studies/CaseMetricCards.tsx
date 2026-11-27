import OperationsSectionHeader from "@/components/services/operations/OperationsSectionHeader";

type Metric = {
  value: string;
  label: string;
  description: string;
};

/**
 * A row of account figures in the same card language as the rest of the
 * case-study pages. The note underneath says where the figures come from.
 */
export default function CaseMetricCards({
  eyebrow,
  title,
  description,
  items,
  note,
  background = "gray",
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly Metric[];
  note?: string;
  background?: "white" | "gray";
}) {
  return (
    <section
      className={`section-shell border-t border-black/[0.06] ${
        background === "gray" ? "bg-[#F5F6F8]" : "bg-white"
      }`}
    >
      <div className="layout-container">
        <OperationsSectionHeader eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.label}
              className="rounded-[24px] border border-black/[0.08] bg-white p-6 shadow-[0_14px_45px_rgba(15,23,42,0.07)]"
            >
              <p className="bg-gradient-to-r from-[#13243F] via-[#2B5FB4] to-[#8FA3BE] bg-clip-text text-[38px] font-semibold leading-[1.05] tracking-[-0.05em] text-transparent">
                {item.value}
              </p>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.03em] text-[#13243F]">
                {item.label}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#566173]">{item.description}</p>
            </article>
          ))}
        </div>

        {note ? (
          <p className="mt-8 max-w-[760px] text-[13px] leading-[1.7] text-[#8A94A3]">{note}</p>
        ) : null}
      </div>
    </section>
  );
}
