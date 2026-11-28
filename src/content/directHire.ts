/**
 * Direct Placement page wording. Edit text here; the layout lives in
 * `src/components/direct-hire`.
 *
 * Business accuracy rules for this page:
 * - Direct Placement: ITS manages recruiting, sourcing, screening, candidate
 *   presentation and hiring coordination. The client employs the candidate.
 * - Staffing: ITS is the employer of record and carries the whole workforce —
 *   employment, payroll, benefits, attendance, replacements, employee issues
 *   and workforce reporting. The client directs the daily work and stays
 *   responsible for operational performance. Never describe Staffing as
 *   ITS-managed operations.
 * - Managed Operations: ITS may manage the wider function (workforce,
 *   supervisors, processes, systems, KPIs) depending on the agreed scope.
 * - No metrics, testimonials, client logos or guarantees.
 *
 * Blocks marked DRAFT were written for layout from those rules and from the
 * earlier four-step copy. TODO(owner): review and approve each DRAFT block
 * before publishing.
 */

export const hero = {
  label: "Direct Placement",
  headline: ["The Right Talent.", "Carefully Selected."],
  copy: "Executive, professional, technical and bilingual recruiting tailored to your business.",
  primary: { label: "Request Talent", href: "/contact" },
  secondary: { label: "Explore Our Expertise", href: "#specializations" },
};

export const strengths = [
  {
    key: "search",
    title: "Specialized Search",
    description: "Targeted talent acquisition for critical roles and business needs.",
  },
  {
    key: "bilingual",
    title: "Bilingual Advantage",
    description: "Access to Korean–English bilingual talent for U.S. business operations.",
  },
  {
    key: "market",
    title: "U.S. Market Knowledge",
    description: "Local insight and hiring expertise to help your business grow in the U.S.",
  },
] as const;

export const specializations = {
  label: "Our Services",
  title: "Talent for Every Critical Function",
  copy: "We recruit high-performing professionals across key business areas, from leadership to technical and operational roles.",
  items: [
    { key: "executive", label: "Executive & Leadership" },
    { key: "hr", label: "HR & Administration" },
    { key: "finance", label: "Finance & Accounting" },
    { key: "it", label: "IT & Software" },
    { key: "engineering", label: "Engineering & Technical" },
    { key: "supply-chain", label: "Supply Chain & Operations" },
  ],
} as const;

export type HiringOutcome = {
  key: string;
  title: string;
  description: string;
  /** True for the model this page is about. */
  current?: boolean;
  href?: string;
  linkLabel?: string;
};

// DRAFT. TODO(owner): approve the three questions and the outcome wording.
export const hiringModel: {
  label: string;
  title: string;
  copy: string;
  steps: { question: string; outcome: HiringOutcome }[];
  fallback: { text: string; label: string; href: string };
} = {
  label: "Choosing a Hiring Model",
  title: "Which Hiring Model Fits Your Need?",
  copy: "Three questions point to the right structure. The models differ in who employs the worker and how much ITS manages.",
  steps: [
    {
      question: "Will the person join your own payroll as a long-term employee?",
      outcome: {
        key: "direct-hire",
        title: "Direct Placement",
        description:
          "ITS manages the search, screening and hiring coordination. Your company employs the candidate you select.",
        current: true,
      },
    },
    {
      question: "Do you need flexible workforce capacity, with the workers employed by ITS?",
      outcome: {
        key: "staffing",
        title: "Staffing & Workforce Management",
        description:
          "ITS is the employer of record and carries the workforce: payroll, benefits, attendance, replacements and employee issues. Your team directs the daily work.",
        href: "/services/workforce-solutions",
        linkLabel: "Staffing & Workforce Management",
      },
    },
    {
      question: "Do you want ITS to run the function itself?",
      outcome: {
        key: "managed-operations",
        title: "Managed Operations",
        description:
          "ITS manages the broader function, which may include workforce, supervisors, processes, systems and KPIs, depending on the agreed scope.",
        href: "/services/operations",
        linkLabel: "Managed Operations",
      },
    },
  ],
  fallback: {
    text: "Not sure which applies? Tell us about the role and we will help you decide.",
    label: "Talk to Our Team",
    href: "/contact",
  },
};

export type ComparisonCell = { who: string; note: string };

// Title and intro are the approved copy. The rows are a DRAFT.
// TODO(owner): approve each row, especially onboarding and benefits.
export const comparison = {
  label: "Direct Placement vs. Staffing & Workforce Management",
  title: "Direct Placement or Staffing & Workforce Management?",
  copy: "Two hiring solutions with different employment structures. Here’s the difference.",
  directHire: { title: "Direct Placement", summary: "Your company employs the hire." },
  staffing: {
    title: "Staffing & Workforce Management",
    summary: "ITS is the employer of record.",
    href: "/services/workforce-solutions",
    linkLabel: "Staffing & Workforce Management",
  },
  rows: [
    {
      key: "recruits",
      label: "Recruits and screens",
      directHire: { who: "ITS", note: "Sourcing, screening and candidate presentation." },
      staffing: { who: "ITS", note: "Recruiting for the assignment." },
    },
    {
      key: "hires",
      label: "Hires and employs",
      directHire: { who: "Your company", note: "The selected candidate joins your payroll." },
      staffing: { who: "ITS", note: "ITS is the employer of record." },
    },
    {
      key: "onboards",
      label: "Onboards",
      directHire: { who: "Your company", note: "ITS coordinates up to the start date." },
      staffing: { who: "ITS", note: "Employment onboarding and paperwork." },
    },
    {
      key: "pays",
      label: "Pays",
      directHire: { who: "Your company", note: "Payroll and benefits sit with you." },
      staffing: { who: "ITS", note: "Payroll and applicable employment administration." },
    },
    {
      key: "manages",
      label: "Directs daily work",
      directHire: { who: "Your company", note: "Your employee, your management." },
      staffing: { who: "Your company", note: "ITS manages the people; your team directs the work." },
    },
  ] satisfies { key: string; label: string; directHire: ComparisonCell; staffing: ComparisonCell }[],
  note: {
    text: "Want ITS to run the function itself, including supervisors, processes and KPIs within an agreed scope?",
    label: "Managed Operations",
    href: "/services/operations",
  },
};

// DRAFT. TODO(owner): approve the service list and each description.
export const supportServices = {
  label: "Our Recruiting Support Services",
  title: "Support at Every Step of the Search",
  statement: {
    title: "One recruiting team, from search brief to start date.",
    text: "ITS manages recruiting, sourcing, screening, candidate presentation and hiring coordination. Your company employs the candidate you select.",
  },
  items: [
    {
      key: "planning",
      title: "Role & Search Planning",
      text: "Define the role, requirements and candidate profile with your hiring team.",
    },
    {
      key: "sourcing",
      title: "Candidate Sourcing",
      text: "Targeted outreach through our specialized network.",
    },
    {
      key: "screening",
      title: "Screening & Evaluation",
      text: "Review of experience, skills and fit before you meet a candidate.",
    },
    {
      key: "presentation",
      title: "Candidate Presentation",
      text: "A shortlist with clear profiles for your review.",
    },
  ],
  wide: [
    {
      key: "bilingual",
      title: "Korean–English Bilingual Recruiting",
      text: "Access to bilingual professionals for U.S. business operations.",
    },
    {
      key: "coordination",
      title: "Interview & Hiring Coordination",
      text: "Scheduling, communication and support through offer and start date.",
    },
  ],
} as const;

// The four phases, the title and the intro are the approved four-step copy.
// Splitting each phase into two stages is a DRAFT.
// TODO(owner): approve the eight stage names and descriptions, and confirm
// that follow-up support after placement is offered.
export const process = {
  label: "Direct Placement Process",
  title: "A Structured, Employer-Focused Approach",
  copy: "A clear and efficient process to identify, evaluate, and secure the right talent for your team.",
  phases: [
    {
      title: "Discover",
      stages: [
        { title: "Discovery", text: "Understand your business, hiring needs and the role." },
        { title: "Role Definition", text: "Agree on requirements and the right talent profile." },
      ],
    },
    {
      title: "Source & Screen",
      stages: [
        { title: "Sourcing", text: "Identify candidates through our specialized network." },
        { title: "Screening", text: "Evaluate experience, skills and fit." },
      ],
    },
    {
      title: "Shortlist & Interview",
      stages: [
        { title: "Shortlist", text: "Present top candidates for your review." },
        { title: "Interviews", text: "Coordinate interviews and support your selection." },
      ],
    },
    {
      title: "Hire & Support",
      stages: [
        { title: "Offer & Hire", text: "Coordinate the offer and hiring steps. You employ the candidate directly." },
        { title: "Follow-Up", text: "Follow-up support after placement." },
      ],
    },
  ],
};

// The four words are the owner's. Each sentence is a DRAFT interpretation.
// TODO(owner): replace with the approved meaning of each word.
export const whyIts = {
  label: "Why ITS",
  title: "Why Clients Work With ITS",
  copy: "Four habits shape every search we run.",
  principles: [
    {
      word: "Recruit",
      text: "We search actively for each role and approach the people who fit it, rather than waiting for applicants.",
    },
    {
      word: "Record",
      text: "We document each requirement, conversation and candidate, so your search stays organized and transparent.",
    },
    {
      word: "Remember",
      text: "We remember your business, your preferences and the people we have met, so each new search starts further ahead.",
    },
    {
      word: "Recommend",
      text: "We recommend the candidates we believe fit the role, and we explain why.",
    },
  ],
  // Approved copy from the earlier Why ITS section.
  // TODO(owner): confirm each claim before publishing.
  supporting: [
    {
      key: "bilingual",
      title: "Korean–English Bilingual Expertise",
      description: "Deep experience in sourcing and placing bilingual professionals.",
    },
    {
      key: "industries",
      title: "Cross-Industry Experience",
      description: "Recruiting expertise across diverse industries and functional areas.",
    },
    {
      key: "personal",
      title: "Personalized Recruitment Support",
      description: "A consultative, hands-on approach tailored to your business goals.",
    },
  ],
} as const;

export const cta = {
  title: "Let’s Find the Right Talent for Your Team.",
  copy: "Talk to our team about your hiring needs and how ITS can help.",
  primary: { label: "Request Talent", href: "/contact" },
  secondary: { label: "View All Solutions", href: "/services" },
};

/* ------------------------------------------------------------------------
 * V3 (Nov 2026): light, consulting-style layout. Content follows the owner's
 * Oct 2026 proposal deck (hiring models, six-step selection process,
 * workforce tiers, core competencies). Client-specific role names from the
 * deck were generalized. TODO(owner): review each block before publishing.
 * ---------------------------------------------------------------------- */

export const heroV3 = {
  label: "Direct Placement",
  headline: ["The Right Talent.", "Carefully Selected."],
  subtitle: "Direct Hire Recruiting & Permanent Placement Services",
  copy: "ITS manages candidate sourcing, screening, evaluation, and search coordination so your team can focus on interviewing and selecting the right person. Your company directly hires and employs the candidate you choose.",
  primary: { label: "Request Talent", href: "/contact" },
  secondary: { label: "How We Recruit", href: "#process" },
};

// From the deck's "core competencies" slide, generalized.
export const strengthsV3 = [
  {
    key: "engineering",
    title: "Engineering & Field Expertise",
    description:
      "We understand technical roles and real work processes, so screening reflects the job, not just the resume.",
  },
  {
    key: "verified",
    title: "Qualified Talent Acquisition",
    description:
      "Skills, experience and practical ability are checked before a candidate reaches your team.",
  },
  {
    key: "bilingual",
    title: "Bilingual & U.S. Market Knowledge",
    description:
      "Korean–English bilingual talent and local hiring insight for U.S. operations.",
  },
] as const;

// From the deck's workforce-tier pyramid, generalized beyond one client.
export const recruitV4 = {
  label: "Who We Recruit",
  title: "From Leadership to Specialized Professional and Technical Talent.",
  copy: "ITS recruits across business, engineering, and technical functions, aligning each search with the role's required experience, working environment, and hiring priorities.",
  specialties: [
    {
      key: "executive",
      title: "Executive & Leadership",
      roles: "Directors · Department Managers · Senior Management",
    },
    {
      key: "hr",
      title: "HR & Administration",
      roles: "HR Managers · HR Specialists · Executive Assistants · Administrative Professionals",
    },
    {
      key: "finance",
      title: "Finance & Accounting",
      roles: "Finance Managers · Financial Analysts · Accountants",
    },
    {
      key: "engineering",
      title: "Engineering & Technical",
      roles: "Field Service Engineers · Quality Engineers · Process Engineers",
    },
    {
      key: "it",
      title: "IT & Software",
      roles: "Software Engineers · Software QA Engineers · Network Test Engineers",
    },
    {
      key: "supply-chain",
      title: "Supply Chain & Operations",
      roles: "Supply Chain Analysts · Buyers · Operations Managers",
    },
  ],
  note: "These positions are examples of the searches ITS runs. They are not a claim that every role has been filled, and no executive-search outcome is stated without project records behind it.",
} as const;

// From the deck's six-step talent selection process.
export const processV3 = {
  label: "How We Recruit",
  title: "A Structured Six-Step Selection Process.",
  copy: "Our search process considers relevant experience, practical qualifications, hiring conditions, and candidate fit before presenting candidates for your review.",
  steps: [
    {
      sub: "Scope",
      title: "Define the Role",
      description:
        "Confirm job requirements, responsibilities, working conditions, hiring timeline, and search expectations.",
    },
    {
      sub: "Search",
      title: "Targeted Sourcing",
      description:
        "Identify and reach relevant professionals through targeted networks, platforms, and referrals.",
    },
    {
      sub: "Verify",
      title: "Candidate Evaluation",
      description:
        "Review work experience, qualifications, technical background, and role alignment.",
      // The step ITS leads on. Marked in accent, same shape as the rest.
      highlight: true,
    },
    {
      sub: "Confirm",
      title: "Hiring Conditions",
      description:
        "Discuss compensation expectations, work authorization, availability, relocation needs, and other applicable conditions.",
    },
    {
      sub: "Shortlist",
      title: "Candidate Presentation",
      description:
        "Present qualified profiles, explain strengths and review points, and coordinate interviews and feedback.",
    },
    {
      sub: "Hire",
      title: "Offer Coordination",
      description:
        "Support offer communication, start-date coordination, and agreed post-hire follow-up. The client completes its own employment onboarding.",
    },
  ],
  statement: ["Not more resumes.", "The right candidates."],
} as const;

// From the deck's hiring-model comparison. Rows are the deck's rows, reworded for the web.
export const modelsV3 = {
  label: "Hiring Models",
  title: "Direct Placement, Staffing & Workforce Management, or Managed Operations?",
  copy: "The models differ in who employs the worker and how much ITS manages. Start from the question in the first row.",
  rowLabels: ["Best when", "How it works", "Typical roles", "ITS covers"],
  columns: [
    {
      key: "direct-hire",
      title: "Direct Placement",
      subtitle: "Your company employs",
      current: true,
      cells: [
        "You need long-term core staff.",
        "ITS finds and verifies candidates. Your company employs the person you select.",
        "C-level executives, senior management, senior engineers.",
        "Sourcing, screening and recommendation; interview, offer and onboarding support.",
      ],
    },
    {
      key: "staffing",
      title: "Staffing & Workforce Management",
      subtitle: "ITS employs and places",
      href: "/services/workforce-solutions",
      cells: [
        "You need flexible headcount.",
        "ITS employs the worker, places them with you and handles applicable employment administration.",
        "Engineers, technicians, QA/QC, operations support.",
        "Recruiting and placement; payroll, benefits and tax; attendance, performance and backfill.",
      ],
    },
    {
      key: "operations",
      title: "Managed Operations",
      subtitle: "ITS runs the function",
      href: "/services/operations",
      cells: [
        "A function needs integrated operation.",
        "ITS manages workforce, process, quality and performance within an agreed scope.",
        "Technical operations, repair, QA/QC, logistics and warehouse.",
        "Managers, workforce and systems; payroll and benefits; quality, productivity, cost and regular reporting.",
      ],
    },
  ],
} as const;

/**
 * 03 — Direct Placement beside Staffing & Workforce Management.
 *
 * The rows are the owner's. They describe the standard models; a specific
 * agreement can allocate a row differently, which the note says.
 */
export const comparisonV4 = {
  label: "Direct Placement vs. Staffing",
  title: "Same Search Support. Different Employment Model.",
  copy: "ITS can assist with recruiting in both models. The key difference is which organization employs the candidate and manages employment administration.",
  columns: ["Direct Placement", "Staffing & Workforce Management"],
  rows: [
    { label: "Candidate sourcing and screening", direct: "ITS", staffing: "ITS" },
    { label: "Candidate presentation and coordination", direct: "ITS", staffing: "ITS" },
    { label: "Employee selection", direct: "Client", staffing: "Client, subject to program terms" },
    { label: "Employer of record / direct employment", direct: "Client", staffing: "ITS" },
    { label: "Payroll and benefits administration", direct: "Client", staffing: "ITS, as applicable" },
    { label: "Employment administration", direct: "Client", staffing: "ITS" },
    { label: "Daily work direction", direct: "Client", staffing: "Client" },
    { label: "Operational processes and performance KPIs", direct: "Client", staffing: "Client" },
  ],
  link: {
    text: "Need ITS to manage day-to-day operations and agreed operational KPIs as well?",
    label: "Explore Managed Operations",
    href: "/services/operations",
  },
  staffingHref: "/services/workforce-solutions",
  note: "The table describes the standard models. A specific agreement may allocate responsibilities differently.",
} as const;

/** 04 — why this search is run by ITS rather than anyone else. */
export const whyItsV4 = {
  label: "Why ITS",
  title: "Recruiting Grounded in Real Business Needs.",
  copy: "Our recruiting approach combines job-specific understanding, bilingual talent networks, local hiring knowledge, and thoughtful candidate evaluation.",
  points: [
    {
      key: "industry",
      title: "Industry & Technical Understanding",
      description:
        "Recruiting informed by practical familiarity with engineering, technology, operational, and business roles.",
    },
    {
      key: "bilingual",
      title: "Korean–English Bilingual Recruiting",
      description:
        "Connecting bilingual professionals with U.S.-based organizations, including Korean-affiliated businesses.",
    },
    {
      key: "market",
      title: "U.S. Hiring Market Knowledge",
      description:
        "Considering local hiring practices, compensation expectations, candidate availability, and work requirements.",
    },
    {
      key: "evaluation",
      title: "Thoughtful Candidate Evaluation",
      description:
        "Reviewing relevant experience, qualifications, practical job fit, and hiring conditions before recommending a candidate.",
    },
  ],
} as const;

export const ctaV3 = {
  label: "Let’s Talk",
  title: "Let’s Find the Right Talent for Your Team.",
  copy: "Tell us about the position, your hiring timeline, and the qualifications that matter most. We\u2019ll outline how ITS can support your search.",
  primary: { label: "Request Talent", href: "/contact" },
  secondary: { label: "View All Solutions", href: "/services" },
};
