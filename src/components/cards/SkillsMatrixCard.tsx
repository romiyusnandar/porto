"use client";

import { Cpu } from "lucide-react";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsMatrixCardProps {
  title: string;
  categories: SkillCategory[];
}

const levelStyle: Record<string, string> = {
  Core: "border-primary/30 bg-primary/10 text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-blue-300",
  Proficient: "border-border bg-secondary text-secondary-foreground",
  Familiar: "border-border bg-background text-muted-foreground",
};

export function SkillsMatrixCard({ title, categories }: SkillsMatrixCardProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Cpu className="size-3.5 text-primary" />
          <span className="text-foreground">{title}</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" />
            Core
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-secondary-foreground/40" />
            Proficient
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full border border-muted-foreground" />
            Familiar
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-xl border border-border bg-card p-4"
          >
            <h4 className="text-sm font-semibold text-foreground">
              {cat.name}
            </h4>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {cat.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                    levelStyle[skill.level] ?? levelStyle.Familiar
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
