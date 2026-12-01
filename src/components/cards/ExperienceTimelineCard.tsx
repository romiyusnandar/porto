"use client";

import { Briefcase, MapPin } from "lucide-react";
import type { Experience } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";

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
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Briefcase className="size-3.5 text-primary" />
        <span className="text-foreground">{title}</span>
      </div>

      <div className="relative space-y-3 pl-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-border">
        {experience.map((exp, index) => (
          <div
            key={exp.id}
            className="relative rounded-xl border border-border bg-card p-4"
          >
            <span
              className={`absolute -left-[19px] top-5 size-2.5 rounded-full border-2 border-background ${
                index === 0 ? "bg-emerald-500" : "bg-primary/50"
              }`}
            />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {exp.role}
                </h4>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground/85">
                    {exp.company}
                  </span>
                  <Badge variant="outline" className="h-5 text-[10px]">
                    {exp.type}
                  </Badge>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <Badge
                variant="secondary"
                className="font-mono text-[11px] tabular-nums"
              >
                {exp.period}
              </Badge>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              {exp.summary}
            </p>

            {exp.achievements.length > 0 && (
              <ul className="mt-2.5 space-y-1.5 text-xs text-foreground/85">
                {exp.achievements.map((ach, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border pt-2.5">
              {exp.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="rounded-md font-mono text-[11px] font-normal"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
