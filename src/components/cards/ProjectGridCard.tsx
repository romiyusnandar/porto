"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2, Layers } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectGridCardProps {
  title: string;
  projects: Project[];
}

export function ProjectGridCard({ title, projects }: ProjectGridCardProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <Layers className="h-3.5 w-3.5" />
          <span>{title}</span>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {projects.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {projects.map((project) => {
          const isExpanded = expandedId === project.id;
          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-100 bg-zinc-950 dark:border-zinc-800">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-md bg-zinc-950/80 px-2 py-0.5 text-[11px] font-medium text-zinc-100 backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span className="rounded-md bg-zinc-950/65 px-2 py-0.5 font-mono text-[11px] text-zinc-300 backdrop-blur-sm">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <h4 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {project.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Expandable Highlights */}
                {project.highlights.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      {isExpanded ? (
                        <>
                          <span>Sembunyikan highlight</span>
                          <ChevronUp className="h-3 w-3" />
                        </>
                      ) : (
                        <>
                          <span>Lihat impact & highlight</span>
                          <ChevronDown className="h-3 w-3" />
                        </>
                      )}
                    </button>

                    {isExpanded && (
                      <ul className="mt-2 space-y-1.5 border-t border-zinc-100 pt-2 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
