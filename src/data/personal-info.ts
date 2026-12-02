import { experienceYears } from "@/config";
import { type PersonalInfo } from "./types";

export const personalInfo: PersonalInfo = {
  name: "Adil",
  title: "Sr. Software Architect | Cloud & DevOps Engineer | System Designer | Open Source Contributor",
  tagline: "Building microservices, Kubernetes infrastructure, and real-time systems that handle millions of users.",
  about: `${experienceYears} years building backend systems, cloud infrastructure, and developer tools. Created Minima.js, Lizard Console, YACS, react-read-otp, ebx, and other open source projects used by developers worldwide.`,
  stats: {
    years: experienceYears,
    users: "1M+",
    uptime: "99.9%",
  },
};
