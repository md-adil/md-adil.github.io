"use client";

import { SectionId, skillYears, type SkillYears } from "@/data";
import { SectionHeading } from "./section-heading";
import { StaggerGroup, StaggerItem } from "./ui/motion";

const currentYear = new Date().getFullYear();

function yearsOf({ since, until }: SkillYears) {
  return Math.max((until ?? currentYear) - since, 1);
}

type Usage = "active" | "occasional" | "past";

function usageOf(skill: SkillYears): Usage {
  if (skill.occasional) return "occasional";
  return skill.until === undefined ? "active" : "past";
}

const barColors: Record<Usage, string> = {
  active: "bg-blue-500",
  occasional: "bg-amber-400",
  past: "bg-slate-300",
};

function label(skill: SkillYears) {
  const years = yearsOf(skill);
  const unit = years === 1 ? "yr" : "yrs";
  switch (usageOf(skill)) {
    case "active":
      return `${years}+ ${unit}`;
    case "occasional":
      return `${years} ${unit} · occasional`;
    case "past":
      return `${years} ${unit}`;
  }
}

function rangeOf(skill: SkillYears) {
  if (skill.occasional) {
    return `${skill.since} – ${skill.until ?? "now"}, still used occasionally`;
  }
  return `${skill.since} – ${skill.until ?? "now"}`;
}

export function SkillYearsSection() {
  const sorted = [...skillYears].sort((a, b) => yearsOf(b) - yearsOf(a) || a.name.localeCompare(b.name));
  const longest = Math.max(...sorted.map(yearsOf));

  return (
    <section id={SectionId.SKILL_YEARS} className="relative overflow-hidden bg-white py-24">
      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <SectionHeading title="Years of Experience" subtitle="Hands-on time with the tools I build with." />

        <StaggerGroup className="grid grid-cols-1 gap-x-16 gap-y-6 md:grid-cols-2">
          {sorted.map((skill) => {
            const range = rangeOf(skill);
            return (
              <StaggerItem key={skill.name}>
                <div className="mb-2 flex items-baseline justify-between gap-4">
                  <span className="font-medium text-slate-800">{skill.name}</span>
                  <span className="text-sm whitespace-nowrap text-slate-500" title={range}>
                    {label(skill)}
                  </span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-slate-100"
                  role="img"
                  aria-label={`${skill.name}: ${label(skill)}, ${range}`}
                >
                  <div
                    className={`h-full rounded-full ${barColors[usageOf(skill)]}`}
                    style={{ width: `${(yearsOf(skill) / longest) * 100}%` }}
                  />
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-2 w-6 rounded-full bg-blue-500" /> Still using (+)
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-6 rounded-full bg-amber-400" /> Occasional
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-6 rounded-full bg-slate-300" /> Used previously
          </span>
        </div>
      </div>
    </section>
  );
}
