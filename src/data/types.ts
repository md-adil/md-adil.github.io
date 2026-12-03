export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  metric: string;
  image?: string;
  link?: string;
  github?: string;
  npm?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period?: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillYears {
  name: string;
  /** Year you started using the skill. */
  since: number;
  /** Year you stopped (or stopped using it regularly); omit while you still use it regularly. */
  until?: number;
  /** Still used now and then. Years count only up to `until` (or to now when `until` is omitted). */
  occasional?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
}

/** Blog post metadata; the slug is its key in `blogPosts` (and matches a case study id where one exists). */
export interface BlogPost {
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
}

export enum SectionId {
  HERO = "hero",
  ABOUT = "about",
  EXPERIENCE = "experience",
  EDUCATION = "education",
  SKILLS = "skills",
  SKILL_YEARS = "skill-years",
  PROJECTS = "projects",
  CASE_STUDIES = "case-studies",
  CONTACT = "contact",
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  about: string;
  stats: {
    years: string;
    users: string;
    uptime: string;
  };
}
