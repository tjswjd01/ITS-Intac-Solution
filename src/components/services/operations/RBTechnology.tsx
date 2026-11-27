import ImageSurface from "@/components/ui/ImageSurface";
import OperationsSectionHeader from "./OperationsSectionHeader";

/**
 * Five capabilities, one real video.
 *
 * Every card used to carry a VIDEO badge, a play button and a grey
 * placeholder still, which promised five clips that do not exist. ITS has one
 * usable clip of its equipment running, so one card plays it and the rest
 * carry photographs of the line with no play affordance.
 *
 * TODO(owner): confirm which machine each photograph shows so the captions
 * can name it; add a clip to a card only when real footage exists.
 */
const technologies = [
  {
    title: "AMR Moving Robot",
    description:
      "Autonomous material movement between applicable workstations and staging areas.",
    image: "/images/IMG_E8917.JPG",
    size: "large",
  },
  {
    title: "Auto Screw Machine",
    description:
      "Automated screw handling to support device disassembly or assembly.",
    video: "/videos/its-refurbishment-equipment.mp4",
    image: "/images/IMG_E8913.JPG",
    size: "large",
  },
  {
    title: "RF Test System",
    description:
      "Radio-frequency testing for connectivity, signal integrity, and device performance.",
    image: "/images/IMG_E8937.JPG",
    size: "small",
  },
  {
    title: "Waterproof Test System",
    description:
      "Water-resistance verification as required by device specifications and workflow.",
    image: "/images/IMG_E8943.JPG",
    size: "small",
  },
  {
    title: "Functional QA System",
    description:
      "Functional testing and validation of key device capabilities.",
    image: "/images/IMG_E8936.JPG",
    size: "small",
  },
] as const;

function TechnologyCard({
  item,
}: {
  item: (typeof technologies)[number];
}) {
  const isLarge = item.size === "large";
  const hasVideo = "video" in item;

  return (
    <article
      className={`group overflow-hidden rounded-[24px] border border-black/[0.08] bg-white shadow-[0_14px_45px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)] ${
        isLarge ? "lg:col-span-3" : "lg:col-span-2"
      }`}
    >
      <div className="relative">
        {hasVideo ? (
          <video
            className={`w-full bg-[#0B1626] object-cover ${
              isLarge ? "aspect-[16/9]" : "aspect-[16/10]"
            }`}
            src={item.video}
            controls
            preload="metadata"
            playsInline
          />
        ) : (
          <ImageSurface
            src={item.image}
            alt={item.title}
            className={`w-full ${isLarge ? "aspect-[16/9]" : "aspect-[16/10]"}`}
            overlayClassName="bg-[linear-gradient(180deg,rgba(8,15,20,0.06),rgba(8,15,20,0.35))]"
          />
        )}
      </div>

      <div className="p-6">
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#13243F]">
          {item.title}
        </h3>

        <p className="mt-2 max-w-[520px] text-[14px] leading-[1.65] text-[#566173]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function RBTechnology() {
  return (
    <section className="section-shell border-t border-black/[0.06] bg-[#F5F6F8]">
      <div className="layout-container">
        <OperationsSectionHeader
          eyebrow="Refurbishment Technology"
          title="Technology Built Into the Process."
          description="Specialized equipment, testing systems, and automation support consistent execution, controlled quality, and efficient material movement within the refurbishment operation."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          {technologies.map((item) => (
            <TechnologyCard key={item.title} item={item} />
          ))}
        </div>

        <p className="mt-8 max-w-[760px] text-[13px] leading-[1.7] text-[#8A94A3]">
          ITS designs and builds the refurbishment equipment on this line. The
          AMR logistics robot is partner equipment. Footage is shown where real
          footage of the equipment exists.
        </p>
      </div>
    </section>
  );
}