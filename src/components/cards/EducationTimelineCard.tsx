"use client";

import { GraduationCap, MapPin } from "lucide-react";
import type { Education } from "@/types/portfolio";

interface EducationTimelineCardProps {
  title: string;
  education: Education[];
}

export function EducationTimelineCard({
  title,
  education,
}: EducationTimelineCardProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <GraduationCap className="h-3.5 w-3.5" />
        <span>{title}</span>
      </div>

      <div className="relative space-y-3 pl-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="relative rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <span className="absolute -left-[19px] top-5 h-2.5 w-2.5 rounded-full border-2 border-white bg-zinc-900 dark:border-zinc-950 dark:bg-zinc-100" />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {edu.institution}
                </h4>
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {edu.degree} — {edu.field}
                </p>
              </div>
              <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {edu.period}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {edu.location}
              </span>
              {edu.gpa && (
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                  IPK {edu.gpa}
                </span>
              )}
            </div>

            {edu.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-zinc-100 pt-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                {edu.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
