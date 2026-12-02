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
    technologies: ["React", "Next.js", "TS", "ArgoCD", "K8s", "Docker", "Azure", "Node.js", "Microfrontends", "Langfuse"],
  },
  {
    id: "independent",
    role: "Independent Consultant",
    company: "Self-Employed",
    description: "Consulted for startups on cloud architecture, microservices, and DevOps.",
    highlights: [
      "Built full DevOps pipeline with Jenkins, Kubernetes, and GitOps from scratch",
      "Migrated monolithic Laravel app to microservices (Node.js + Go + Laravel Octane)",
      "Set up Kubernetes infrastructure with Terraform, CI/CD, and observability",
      "Defined coding standards and engineering practices for dev teams",
      "Deployed Grafana, ELK, Loki, Tempo for production monitoring",
      "Built streaming platform with real-time video and chat",
    ],
    technologies: ["K8s", "Jenkins", "Node.js", "Go", "Laravel", "Swoole", "Grafana", "Loki", "ELK"],
  },
  {
    id: "bigly",
    role: "Co-founder & Tech Lead (Part-time)",
    company: "Bigly Technology Pvt. Ltd.",
    period: "March 2017 - October 2020",
    description:
      "Co-founded, part-time alongside my full-time role at BigRadar, an e-commerce platform helping online sellers manage their business.",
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
    technologies: ["Node.js", "Express.js", "MongoDB", "MySQL", "React", "WebSockets", "Redis"],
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
    technologies: ["PHP", "Node.js", "Laravel", "MySQL", "MongoDB"],
  },
];
