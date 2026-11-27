/**
 * A small drawing of the NEMO interface.
 *
 * It exists to show that NEMO is a system rather than a claim, so it is
 * deliberately schematic: shift rows with a status, and nothing that could
 * be read as a figure. No attendance rate, no issue count, no productivity
 * number — those were invented in the old mock dashboard and are not going
 * back on a public page. Whoever places it labels it as an illustration.
 */
const ROWS = [
  { status: "On shift", tone: "ok" },
  { status: "Covered", tone: "ok" },
  { status: "Open", tone: "warn" },
  { status: "Follow-up", tone: "info" },
] as const;

const toneClass = {
  ok: "bg-[#E6F0E9] text-[#3C6B4E]",
  warn: "bg-[#FBECE4] text-[#8A5435]",
  info: "bg-its-accent-soft text-its-accent-ink",
} as const;

export default function NemoInterface({ rows = ROWS.length }: { rows?: number }) {
  return (
    <div>
      <div className="overflow-hidden rounded-[18px] border border-its-line bg-white shadow-[0_18px_44px_rgba(20,36,61,0.10)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-its-line bg-its-offwhite px-4 py-3">
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#D5DBE4]" />
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#D5DBE4]" />
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#D5DBE4]" />
          <span className="ml-2 text-[11px] font-semibold tracking-[0.14em] text-its-slate">
            NEMO
          </span>
        </div>

        <div className="grid grid-cols-[76px_minmax(0,1fr)] sm:grid-cols-[104px_minmax(0,1fr)]">
          {/* Nav rail */}
          <div aria-hidden className="space-y-2.5 border-r border-its-line bg-[#FAFBFC] p-3.5">
            <span className="block h-2 w-full rounded-full bg-its-navy/80" />
            <span className="block h-2 w-4/5 rounded-full bg-its-line" />
            <span className="block h-2 w-5/6 rounded-full bg-its-line" />
            <span className="block h-2 w-3/5 rounded-full bg-its-line" />
            <span className="block h-2 w-4/5 rounded-full bg-its-line" />
          </div>

          {/* Shift list */}
          <div className="p-3.5">
            <div aria-hidden className="flex items-center justify-between pb-2.5">
              <span className="block h-2 w-24 rounded-full bg-its-dusty" />
              <span className="block h-5 w-16 rounded-full bg-its-navy/85" />
            </div>

            <ul className="space-y-1.5">
              {ROWS.slice(0, rows).map((row, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-[10px] border border-its-line bg-white px-3 py-2.5"
                >
                  <span aria-hidden className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="h-5 w-5 shrink-0 rounded-full bg-its-dusty-soft" />
                    <span className="block h-2 w-[42%] rounded-full bg-[#DDE3EB]" />
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${toneClass[row.tone]}`}
                  >
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
