import { cn } from "@/lib/utils";

export default function NumberedSectionEyebrow({
  number,
  label,
  onDark = false,
  className,
}: {
  number: string;
  label: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-[11px] text-[12px] font-semibold uppercase tracking-[0.1em]",
        onDark ? "text-white" : "text-its-navy",
        className,
      )}
    >
      <span className="tabular-nums text-[#C8614F]">{number}</span>
      <span>{label}</span>
    </p>
  );
}
