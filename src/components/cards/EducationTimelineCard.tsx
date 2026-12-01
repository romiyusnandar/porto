"use client";

import { GraduationCap, MapPin } from "lucide-react";
import type { Education } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";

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
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <GraduationCap className="size-3.5 text-primary" />
        <span className="text-foreground">{title}</span>
      </div>

      <div className="relative space-y-3 pl-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-border">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="relative rounded-xl border border-border bg-card p-4"
          >
            <span className="absolute -left-[19px] top-5 size-2.5 rounded-full border-2 border-background bg-primary" />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {edu.institution}
                </h4>
                <p className="text-xs font-medium text-foreground/80">
                  {edu.degree} — {edu.field}
                </p>
              </div>
              <Badge variant="secondary" className="font-mono text-[11px] tabular-nums">
                {edu.period}
              </Badge>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" />
                {edu.location}
              </span>
              {edu.gpa && (
                <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 tabular-nums dark:text-emerald-300">
                  IPK {edu.gpa}
                </span>
              )}
            </div>

            {edu.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-border pt-2.5 text-xs text-muted-foreground">
                {edu.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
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
