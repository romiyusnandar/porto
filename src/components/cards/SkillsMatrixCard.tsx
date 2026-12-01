"use client";

import { Cpu } from "lucide-react";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsMatrixCardProps {
  title: string;
  categories: SkillCategory[];
}

const levelStyle: Record<string, string> = {
  Core: "border-zinc-900/15 bg-zinc-900 text-white dark:border-zinc-100/20 dark:bg-zinc-100 dark:text-zinc-950",
  Proficient:
    "border-zinc-200 bg-zinc-100 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200",
  Familiar:
    "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400",
};

export function SkillsMatrixCard({ title, categories }: SkillsMatrixCardProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>{title}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
            Core
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            Proficient
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full border border-zinc-400" />
            Familiar
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {cat.name}
            </h4>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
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
