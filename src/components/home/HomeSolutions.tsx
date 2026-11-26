import IntegratedSolutionsGrid, {
  type Solution,
} from "./IntegratedSolutionsGrid";
import { solutions, type SolutionKey } from "./homeContent";

const displayTitles: Record<SolutionKey, string> = {
  "managed-operations": "Managed Operations",
  staffing: "Staffing & Workforce",
  "direct-hire": "Direct Placement",
  "market-entry": "U.S. Market Entry",
  automation: "Automation Solutions",
};

const displayIds: Record<SolutionKey, Solution["id"]> = {
  "managed-operations": "managed-operations",
  staffing: "workforce-solutions",
  "direct-hire": "direct-hire",
  "market-entry": "us-market-entry",
  automation: "automation",
};

const homeSolutions: Solution[] = solutions.map((solution) => ({
  id: displayIds[solution.key],
  title: displayTitles[solution.key],
  description: solution.description,
  href: solution.href,
  image: {
    src: solution.image,
    alt: solution.alt,
  },
}));

export default function HomeSolutions() {
  return <IntegratedSolutionsGrid solutions={homeSolutions} />;
}
