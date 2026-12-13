/**
 * Site content. Flat constants — edit text here, layout stays in index.tsx.
 */

export const name = 'In Keun Kim';
export const title = 'M.S. in Computer Science · May 2027';
export const specialization = "Advanced Master's Research (AMR) Specialization";
export const affiliation = 'Columbia University';
export const degree = 'B.S. in Industrial Engineering';
export const minor = 'Minor in Computer Science';
export const school = 'Seoul National University';
export const advisorName = 'Professor Baishakhi Ray';
export const advisorUrl = 'https://www.rayb.info/';
/** Portraits live in static/img; the dark variant swaps in with the dark theme. */
export const photoSrcLight = '/img/portrait-light.webp';
export const photoSrcDark = '/img/portrait-dark.webp';
export const photoAlt = 'Portrait of In Keun Kim';
/**
 * Search/social meta only. Kept separate from bio because engines truncate
 * around 160 characters, and the About copy is longer than that.
 */
export const description =
  'Columbia CS M.S. student researching software testing, program analysis, and software security with Professor Baishakhi Ray.';

/** First About sentence ends before the advisor name; the page links `advisorName`. */
export const bioLead =
  'I am an M.S. student in Computer Science at Columbia University, advised by';

export const bioInterest =
  'I am broadly interested in software engineering, programming languages, and software security. My current research uses testing and program analysis to uncover implicit requirements and check whether AI-generated code changes satisfy them.';
export const bioVision =
  'I envision AI rearchitecting how businesses operate, reshaping how people collaborate, how organizations make decisions, and what individuals can accomplish with limited resources. I am particularly interested in how these changes will redefine the boundaries of the firm.';

/** Career sentence wraps `companyName` / `companyUrl` as a link. */
export const bioCareerLead =
  'Before Columbia, I spent more than six years as a software engineer, including more than five years at';
export const companyName = 'Toss';
export const companyUrl = 'https://toss.im/en/team';
export const bioCareerTrail =
  ', a financial super app used by more than half of South Korea’s population.';
export const bioCareerImpact =
  'At Toss, I worked across backend engineering, machine learning, infrastructure, and big data platforms. I built production systems for real-time fraud detection, personalized advertising, and large language model serving. Working closely with product, risk, and operations teams shaped my interest in how intelligent systems influence organizational decision-making.';

export const asideLead = 'Outside research, I enjoy';
export const asideItems = [
  {label: 'scotch whisky', icon: 'whisky' as const},
  {label: 'specialty coffee', icon: 'coffee' as const},
  {label: 'cats', icon: 'cat' as const},
];

export const socialLinks = [
  {href: 'mailto:ik2619@columbia.edu', label: 'Email', icon: 'mail' as const},
  {href: 'https://github.com/nearKim', label: 'GitHub', icon: 'github' as const},
  {
    href: 'https://www.linkedin.com/in/nearkim',
    label: 'LinkedIn',
    icon: 'linkedin' as const,
  },
];

export const resumeUrl = '/resume.pdf';
export const portfolioUrl = '/portfolio.pdf';

/** Public research only; double-anonymous manuscripts stay out of the site. */
export const research = [
  {
    authors:
      'Elaine Ang, Sam Weldon, In Keun Kim, Kevin Durand, Kostis Kaffes, and Eugene Wu',
    title: 'BranchBench: Aligning Database Branching with Agentic Demands',
    venue: 'arXiv preprint',
    year: 2026,
    links: [{label: 'arXiv', href: 'https://arxiv.org/abs/2604.17180'}],
  },
];
export const teaching = [
  {
    title: 'Teaching Assistant',
    date: 'Fall 2026',
    description:
      'COMS E6998-019: Designing Production Agentic Systems, Columbia University.',
  },
  {
    title: 'Research Mentor',
    date: 'April 2026 – Present',
    description:
      'I mentor two high school students contributing to my research project.',
  },
];
export const industry = [
  {
    title: 'Personalized Advertisement Inference Platform',
    description: [
      'Built and operated a production deep-learning inference path that served personalized ads at over 6,000 requests per second with p95 latency under 70 milliseconds, including traffic splitting for online experiments and hourly model rollout without downtime.',
      'Led an architecture redesign that cut more than 1,500 lines of duplicated serving logic, reduced pod memory by 25 percent, and shortened new API delivery from about a day to under three hours—making it practical to ship and validate model and ranking changes on a tight loop.',
    ],
  },
  {
    title: 'Real-Time Fraud Detection System',
    description:
      'Owned real-time fraud scoring and transaction blocking that protected users under strict latency budgets (p95 ≈ 200 ms, p99.9 ≈ 600 ms) while scoring against more than 1 TB of live features—turning model decisions into reliable, low-latency controls in a high-stakes financial environment.',
  },
  {
    title: 'LLM Serving Platform',
    description:
      'Built a unified platform for serving in-house and hosted language models with shared request interfaces, retrieval over internal knowledge, and batching—so product teams could evaluate and ship model-backed features without each owning a separate serving stack.',
  },
];
