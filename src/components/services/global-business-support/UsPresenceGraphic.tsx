import Image from "next/image";
import { MapPin } from "lucide-react";

/**
 * Korea to the U.S., drawn.
 *
 * The owner's layout puts a world map behind two pins. ITS has no map asset
 * on file and an invented coastline would be worse than none, so the
 * backdrop is a longitude-and-latitude field: the same reading — two places
 * on one globe — without pretending to be cartography. Under it, an
 * original line drawing of a plant, a warehouse and an office skyline, which
 * is what ITS actually sets up and runs here.
 */
function Skyline() {
  return (
    <svg
      viewBox="0 0 520 120"
      fill="none"
      className="h-auto w-full"
      aria-hidden
      preserveAspectRatio="xMidYMax meet"
    >
      <g stroke="#A5B5C5" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
        {/* Warehouse */}
        <path d="M16 112V74l34-14 34 14v38" />
        <path d="M30 112V92h18v20M58 92h16v12H58z" />
        {/* Low block */}
        <path d="M96 112V62h40v50" />
        <path d="M104 72h8v8h-8zM120 72h8v8h-8zM104 88h8v8h-8zM120 88h8v8h-8z" />
        {/* Tree */}
        <path d="M156 112v-14" />
        <circle cx="156" cy="90" r="9" />
        {/* Mid block */}
        <path d="M184 112V78h34v34" />
        <path d="M192 86h18M192 94h18M192 102h10" />
        {/* Tower */}
        <path d="M236 112V40h30v72" />
        <path d="M251 40V30" />
        <path d="M243 50h6v8h-6zM255 50h6v8h-6zM243 66h6v8h-6zM255 66h6v8h-6zM243 82h6v8h-6zM255 82h6v8h-6z" />
        {/* Tall tower */}
        <path d="M288 112V24h38v88" />
        <path d="M296 36h8v10h-8zM312 36h8v10h-8zM296 56h8v10h-8zM312 56h8v10h-8zM296 76h8v10h-8zM312 76h8v10h-8z" />
        {/* Tree */}
        <path d="M350 112v-14" />
        <circle cx="350" cy="90" r="9" />
        {/* Slim block */}
        <path d="M376 112V56h26v56" />
        <path d="M383 66h12M383 76h12M383 86h12M383 96h12" />
        {/* Office block */}
        <path d="M418 112V46h36v66" />
        <path d="M426 58h8v8h-8zM440 58h8v8h-8zM426 74h8v8h-8zM440 74h8v8h-8zM426 90h8v8h-8zM440 90h8v8h-8z" />
        {/* Tree */}
        <path d="M486 112v-12" />
        <circle cx="486" cy="92" r="8" />
        {/* Ground */}
        <path d="M4 112h512" stroke="#8A94A3" />
      </g>
    </svg>
  );
}

function Pin({ label, className }: { label: string; className: string }) {
  return (
    <div className={`absolute flex items-center gap-2 ${className}`}>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-its-navy text-white shadow-[0_6px_16px_rgba(19,36,63,0.22)]">
        <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden />
      </span>
      <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-its-navy sm:text-[13px]">
        {label}
      </span>
    </div>
  );
}

export default function UsPresenceGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative aspect-[13/10] w-full">
        {/* Longitude and latitude, very faint. */}
        <svg
          viewBox="0 0 520 400"
          fill="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <g stroke="#13243F" strokeOpacity="0.07">
            <ellipse cx="260" cy="180" rx="236" ry="140" />
            <ellipse cx="260" cy="180" rx="236" ry="78" />
            <path d="M24 180h472" />
            <ellipse cx="260" cy="180" rx="140" ry="140" />
            <path d="M260 40v280" />
          </g>
        </svg>

        {/* The route, Korea to the U.S. */}
        <svg
          viewBox="0 0 520 400"
          fill="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <path
            d="M132 112C206 58 330 58 404 112"
            stroke="#2B5FB4"
            strokeWidth="1.6"
            strokeDasharray="5 6"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>

        <Pin label="Korea" className="left-[6%] top-[22%]" />
        <Pin label="U.S." className="right-[6%] top-[22%]" />

        {/* Who is on the ground here. */}
        <div className="absolute left-1/2 top-[48%] w-[30%] max-w-[124px] -translate-x-1/2">
          <Image
            src="/images/its-logo.png"
            alt="ITS, INTAC Solution"
            width={420}
            height={132}
            className="h-auto w-full"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <Skyline />
        </div>
      </div>
    </div>
  );
}
