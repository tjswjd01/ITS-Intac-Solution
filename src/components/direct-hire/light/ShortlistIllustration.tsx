/**
 * Direct Placement hero visual.
 *
 * The owner's mockup frames the right-hand side as a leaf-shaped panel —
 * two deeply rounded opposite corners — with a pale shape offset behind it.
 * The frame is reproduced here; what sits inside it is an original drawing,
 * not a photograph of people: this page has no ITS photography of its own,
 * and a stock office scene passed off as ITS recruiters is exactly what the
 * design system rules out. Initials only, so no one can be read as a real
 * candidate or a member of staff.
 *
 * TODO(owner): if ITS has its own photograph of a real interview or office,
 * it can replace the drawing inside the same frame.
 */
export default function ShortlistIllustration() {
  const rows = [
    { initials: "JK", width: "62%", tag: "Verified" },
    { initials: "SM", width: "48%", tag: "Verified" },
    { initials: "DH", width: "56%", tag: "In review" },
  ];

  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[560px]" aria-hidden>
      {/* The pale shape behind, offset to the left. */}
      <div className="absolute bottom-0 left-0 h-[78%] w-[62%] rounded-[96px_24px_96px_24px] bg-its-accent-soft/80" />

      {/* The shaped panel. */}
      <div className="absolute right-0 top-0 h-[92%] w-[84%] overflow-hidden rounded-[116px_28px_116px_28px] border border-its-line bg-[linear-gradient(158deg,#FFFFFF_0%,#F3F6FB_58%,#EAEFF7_100%)] shadow-[0_24px_60px_rgba(20,36,61,0.10)]">
        {/* A quiet grid, so the panel is not an empty wash. */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(19,36,63,0)_0px,rgba(19,36,63,0.035)_1px,rgba(19,36,63,0)_2px,rgba(19,36,63,0)_44px)]" />

        <div className="absolute inset-0 flex items-center justify-center px-8 sm:px-10">
          <div className="w-full max-w-[330px] rounded-[22px] border border-its-line bg-white p-5 shadow-[0_18px_44px_rgba(20,36,61,0.10)]">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-2 w-24 rounded-full bg-its-navy/80" />
                <div className="mt-2 h-1.5 w-16 rounded-full bg-[#C9D2DC]" />
              </div>
              <span className="rounded-full bg-its-accent-soft px-2.5 py-1 text-[11px] font-semibold text-its-accent-ink">
                Shortlist
              </span>
            </div>

            <ul className="mt-5 space-y-2.5">
              {rows.map((row) => (
                <li
                  key={row.initials}
                  className="flex items-center gap-3 rounded-2xl border border-its-line px-3 py-2.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6ECF6] text-[12px] font-semibold text-its-navy">
                    {row.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className="block h-2 rounded-full bg-its-navy/70"
                      style={{ width: row.width }}
                    />
                    <span className="mt-1.5 block h-1.5 w-[38%] rounded-full bg-[#D5DCE5]" />
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                      row.tag === "Verified"
                        ? "bg-[#E3E9EE] text-[#3F5E70]"
                        : "bg-its-offwhite text-its-slate-ink"
                    }`}
                  >
                    {row.tag}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-its-offwhite px-4 py-3">
              <span className="h-1.5 w-[36%] rounded-full bg-[#C9D2DC]" />
              <span className="h-7 w-[32%] rounded-full bg-its-accent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
