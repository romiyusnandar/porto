"use client";

import { Briefcase, MapPin } from "lucide-react";
import type { Experience } from "@/types/portfolio";

interface ExperienceTimelineCardProps {
  title: string;
  experience: Experience[];
}

export function ExperienceTimelineCard({
  title,
  experience,
}: ExperienceTimelineCardProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <Briefcase className="h-3.5 w-3.5" />
        <span>{title}</span>
      </div>

      <div className="relative space-y-3 pl-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
        {experience.map((exp, index) => (
          <div
            key={exp.id}
            className="relative rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <span
              className={`absolute -left-[19px] top-5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950 ${
                index === 0
                  ? "bg-emerald-500"
                  : "bg-zinc-400 dark:bg-zinc-600"
              }`}
            />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {exp.role}
                </h4>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                  <span className="font-medium">{exp.company}</span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    {exp.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {exp.period}
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {exp.summary}
            </p>

            {exp.achievements.length > 0 && (
              <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {exp.achievements.map((ach, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-2.5 dark:border-zinc-800/80">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
