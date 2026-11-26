import { coreServices, type CoreServiceKey } from "@/content/services";

const labels: Record<CoreServiceKey, string> = {
  "managed-operations": "Managed Operations",
  staffing: "Staffing & Workforce Management",
  "direct-hire": "Direct Placement",
  "market-entry": "U.S. Market Entry",
  automation: "Automation",
};

const summaries: Record<CoreServiceKey, string> = {
  "managed-operations":
    "End-to-end operational support for consistent performance.",
  staffing:
    "Flexible staffing and workforce coordination for ongoing operations.",
  "direct-hire": "Targeted recruiting for long-term talent needs.",
  "market-entry":
    "Operational and workforce setup support for companies entering the U.S.",
  automation: "Scalable automation that improves efficiency and quality.",
};

const images: Record<CoreServiceKey, { src: string; alt: string }> = {
  "managed-operations": {
    src: "/images/its-hhp.png",
    alt: "Technicians and workstations on an ITS operations floor",
  },
  staffing: {
    src: "/images/who-team.jpeg",
    alt: "Team members working in an ITS production facility",
  },
  "direct-hire": {
    src: "/images/global-business-support/korean-business-meeting.jpg",
    alt: "Business meeting in an operations setting",
  },
  "market-entry": {
    src: "/images/its-2022.png",
    alt: "Production floor prepared for U.S. operations",
  },
  automation: {
    src: "/images/its-2025.png",
    alt: "ITS custom refurbishment process equipment",
  },
};

export const servicesHubSolutions = coreServices.map((service) => ({
  ...service,
  title: labels[service.key],
  summary: summaries[service.key],
  image: images[service.key],
}));
