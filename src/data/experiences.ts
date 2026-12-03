import { type Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "bajaj-finserv-health",
    role: "Sr. Software Architect",
    company: "Bajaj Finserv Health",
    period: "October 2020 - Present",
    description:
      "Leading architecture for a health-tech platform serving 1M+ users. Promoted Sr. Software Engineer (2020) → Architect (2022) → Sr. Software Architect (2023).",
    highlights: [
      "Led Smart Reports & OCR team; architected the Python (FastAPI) service processing 100K+ medical documents/month",
      'Built "Capsule" design system (design.bajajfinservhealth.in) - used by 15+ teams, 99% Lighthouse score, 2-3× faster feature development',
      "Introduced ArgoCD GitOps for 600+ microservices and migrated to micro-frontends with Next.js",
      "Rebuilt the public frontend with Next.js, improving SEO by 300%",
      "Cut deployment time by 80% (10min → 2min) and Docker image size by 99%",
      "Set coding standards across engineering org",
    ],
    technologies: ["React", "Next.js", "TS", "ArgoCD", "K8s", "Docker", "Azure", "Node.js", "Nest.js", "Microfrontends", "Langfuse"],
  },
  {
    id: "bigradar",
    role: "Tech Lead & Full Stack Engineer",
    company: "BigRadar",
    period: "April 2017 - October 2020",
    description: "Built real-time chat platform from scratch, handling thousands of concurrent users.",
    highlights: [
      "Built the SaaS product end-to-end, covering system design, backend, frontend, and deployments.",
      "Designed core system structure and data models for a multi-tenant setup.",
      "Built internal frameworks (MongoDB ORM and Express wrapper) to reduce boilerplate and improve code consistency.",
      "Worked closely with founders to ship features quickly and onboard early customers.",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "MySQL", "React", "Next.js", "WebSockets", "Redis"],
  },
  {
    id: "bigly",
    role: "Co-founder & Tech Lead (Part-time)",
    company: "Bigly Technology Pvt. Ltd.",
    period: "March 2017 - October 2020",
    description:
      "Co-founded a social-commerce platform that helps online sellers run their business, and owned its technology from day one.",
    highlights: [
      "Built and owned an end-to-end e-commerce / social-commerce platform.",
      "Led system design and hands-on development across frontend, backend, and APIs",
      "Designed seller and supplier dashboards and core business workflows",
      "Set up AWS infrastructure with load balancers, Redis caching, and horizontal scaling to handle high traffic (~10k req/sec)",
      "Led a team of 5 developers while staying hands-on; supported a platform with 1M+ Android downloads and ~₹1Cr monthly revenue",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "Bootstrap"],
  },
  {
    id: "edunuts",
    role: "Senior Software Engineer",
    company: "Edunuts",
    description: "",
    period: "August 2015 - April 2017",
    highlights: [
      "Replaced legacy stack with Laravel & Slim, made development faster and code easier to maintain.",
      "Optimized MySQL schema and indexes, improved query performance, and reduced load failures.",
      "Introduced coding standards and modular architecture.",
    ],
    technologies: ["PHP", "Node.js", "Laravel", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "guru-infoways",
    role: "Software Developer",
    company: "Guru iNfoways Pvt Ltd.",
    period: "February 2015 - August 2015",
    description: "",
    highlights: [
      "Built e-commerce websites for clients.",
      "Worked on monolithic Laravel applications across backend and frontend.",
      "Delivered features end-to-end while collaborating with a small team.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
  },
  {
    id: "apka-akhbar",
    role: "Software Engineer",
    company: "Apka Akhbar",
    period: "January 2014 - January 2015",
    description: "Solo developer who built the entire product end-to-end.",
    highlights: [
      "Designed and developed the frontend, backend APIs, and admin panel for a monolithic web application.",
      "Handled deployments, basic infrastructure setup, and ongoing maintenance.",
      "Owned the full system, from technology choices to shipping features independently.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
  },
  {
    id: "freelance-frontend",
    role: "Frontend Engineer",
    company: "Freelance",
    period: "January 2013 - January 2014",
    description: "Started my career building websites for clients.",
    highlights: [
      "Turned designs into responsive, working web pages, handling layouts and interactions.",
      "Worked directly with clients and delivered projects independently.",
    ],
    technologies: ["HTML", "CSS3", "SASS", "Compass"],
  },
];
