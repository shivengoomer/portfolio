import { type CSSProperties } from "react";
import { type skillsInterface } from "@/config/skills";
import { cn } from "@/lib/utils";

export const SKILL_COLORS: Record<string, string> = { JavaScript: "#F7DF1E", TypeScript: "#3178C6", Python: "#4B8BBE", Java: "#EA2D2E", "C++": "#00599C", C: "#659AD2", React: "#61DAFB", "Next.js": "var(--text)", "Node.js": "#5FA04E", "Express.js": "var(--text)", Flask: "#16A3A5", Docker: "#2496ED", Git: "#F05032", "Prisma ORM": "#5A67D8", "Tailwind CSS": "#06B6D4", n8n: "#EA4B71", "AI & APIs": "#A855F7", AWS: "#FF9900", Netlify: "#00C7B7", PostgreSQL: "#4169E1", MongoDB: "#47A248", MySQL: "#00758F" };

export function ClaySkillIcon({ skill, className }: { skill: skillsInterface; className?: string }) {
  const Icon = skill.icon;
  return <span aria-hidden="true" className={cn("clay-skill-icon grid h-14 w-14 shrink-0 place-items-center rounded-[1.15rem] sm:h-16 sm:w-16", className)} style={{ "--clay-color": SKILL_COLORS[skill.name.trim()] || "#F25C2A" } as CSSProperties}>
    <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
  </span>;
}
