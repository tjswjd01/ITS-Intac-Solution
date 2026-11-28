import Image from "next/image";

/**
 * Direct Placement hero visual.
 *
 * The owner's mockup frames the right-hand side as a leaf-shaped panel —
 * two deeply rounded opposite corners — with a pale shape offset behind it.
 * The photograph inside was supplied by the owner for this page.
 *
 * It is a general business image, not documentary evidence of ITS: the alt
 * text says so, nothing on the page names the people in it as ITS staff,
 * clients or candidates, and no caption claims otherwise.
 *
 * TODO(owner): confirm the licence or source on file for this image, as the
 * revision plan asks, and swap in ITS's own photography if it exists.
 */
export default function ShortlistIllustration() {
  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[560px]">
      {/* The pale shape behind, offset to the left. */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-[78%] w-[62%] rounded-[96px_24px_96px_24px] bg-its-accent-soft/80"
      />

      {/* The shaped panel. */}
      <div className="absolute right-0 top-0 h-[92%] w-[84%] overflow-hidden rounded-[116px_28px_116px_28px] shadow-[0_24px_60px_rgba(20,36,61,0.14)]">
        <Image
          src="/images/direct-placement-hero.jpg"
          alt="Colleagues talking across a table in an office meeting"
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 92vw"
          className="object-cover object-[52%_center]"
        />
        {/* A whisper of navy at the foot, so the shape reads against the page. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,36,63,0)_62%,rgba(19,36,63,0.16)_100%)]"
        />
      </div>
    </div>
  );
}
