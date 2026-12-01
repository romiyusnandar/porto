"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Layers,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";

interface ProjectGridCardProps {
  title: string;
  projects: Project[];
}

export function ProjectGridCard({ title, projects }: ProjectGridCardProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Layers className="size-3.5 text-primary" />
        <span className="text-foreground">{title}</span>
        <Badge variant="secondary" className="tabular-nums">
          {projects.length}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {projects.map((project) => {
          const isExpanded = expandedId === project.id;
          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/35"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-slate-950">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span className="rounded-md bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-300 tabular-nums backdrop-blur-sm">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <h4 className="text-sm font-semibold tracking-tight text-foreground">
                  {project.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-md font-mono text-[11px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Expandable Highlights with AnimatePresence */}
                {project.highlights.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : project.id)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      {isExpanded ? (
                        <>
                          <span>Sembunyikan highlight</span>
                          <ChevronUp className="size-3.5" />
                        </>
                      ) : (
                        <>
                          <span>Lihat impact & highlight</span>
                          <ChevronDown className="size-3.5" />
                        </>
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-2 space-y-1.5 overflow-hidden border-t border-border pt-2 text-xs text-muted-foreground"
                        >
                          {project.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-auto pt-4">
                  <div className="flex items-center gap-2 border-t border-border pt-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Buka demo</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <FolderGit2 className="size-3.5" />
                      <span>Kode sumber</span>
                    </a>
                  )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
