import { type SkillYears } from "./types";

/**
 * Years of hands-on experience per skill, shown in the "Years of Experience" section.
 *
 * - `since`: the year you started using it.
 * - `until`: the year you stopped. Leave it out if you still use it; the count then grows
 *   every year on its own and is shown as "N+ yrs".
 * - `occasional: true`: you still use it, but only now and then. Set `until` to the last year
 *   you used it regularly; only those years are counted, shown as "N yrs · occasional".
 */
export const skillYears: SkillYears[] = [
  // Languages & runtimes
  { name: "PHP", since: 2014, until: 2021 },
  { name: "Node.js", since: 2015 },
  { name: "TypeScript", since: 2019 },
  { name: "Go", since: 2022, occasional: true },
  { name: "Python", since: 2022, occasional: true },

  // Frameworks
  { name: "Laravel", since: 2014, until: 2021 },
  { name: "React", since: 2017 },
  { name: "Next.js", since: 2017 },
  { name: "Nest.js", since: 2020 },
  { name: "Vue.js", since: 2018, until: 2023, occasional: true },

  // Databases
  { name: "MySQL", since: 2014 },
  { name: "MongoDB", since: 2015 },
  { name: "Redis", since: 2015 },
  { name: "PostgreSQL", since: 2020 },

  // Cloud & platform
  { name: "Docker", since: 2017 },
  { name: "Kubernetes", since: 2020 },
  { name: "ArgoCD & GitOps", since: 2023 },
  { name: "AWS", since: 2017 },
  { name: "Azure", since: 2021 },
  { name: "Grafana & Prometheus", since: 2020 },

  // Real-time
  { name: "WebSockets", since: 2017 },
  { name: "WebRTC", since: 2019 },
];
