"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  FolderGit2,
  Layers,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";

interface ProjectGridCardProps {
  title: string;
  projects: Project[];
}

const DEFAULT_VISIBLE_COUNT = 5;
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectGridCard({ title, projects }: ProjectGridCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return unique.length > 1 ? ["Semua", ...unique] : [];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === "Semua") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const visibleProjects = showAll
    ? filtered
    : filtered.slice(0, DEFAULT_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, filtered.length - visibleProjects.length);

  return (
    <div className="space-y-3">
      {/* Header + Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Layers className="size-3.5 text-foreground" />
          <span className="text-foreground">{title}</span>
          <Badge variant="secondary" className="tabular-nums">
            {filtered.length}
          </Badge>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setShowAll(false);
                    setExpandedId(null);
                  }}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "bg-foreground text-background"
                      : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact List Container (llama.cpp raised sheet) */}
      <div className="llama-surface overflow-hidden rounded-[20px] bg-card divide-y divide-border">
        {visibleProjects.map((project) => {
          const isExpanded = expandedId === project.id;
          const previewStack = project.stack.slice(0, 3);
          const remainingStack = project.stack.length - previewStack.length;

          return (
            <div key={project.id} className="transition-colors">
              {/* Compact Clickable Row */}
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                aria-expanded={isExpanded}
                className="group flex w-full items-center gap-3.5 px-3.5 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                {/* Compact Thumbnail */}
                <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-neutral-900">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                {/* Main Row Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h4 className="truncate text-sm font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h4>
                    <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {project.tagline}
                  </p>

                  {!isExpanded && (
                    <div className="mt-1.5 hidden flex-wrap items-center gap-1 sm:flex">
                      {previewStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border/80 bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingStack > 0 && (
                        <span className="font-mono text-[10px] text-muted-foreground">
                          +{remainingStack}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Expand Indicator */}
                <ChevronDown
                  className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isExpanded ? "rotate-180 text-foreground" : ""
                  }`}
                />
              </button>

              {/* Expanded Project Details */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border/70 bg-muted/25 px-4 py-4">
                      <div className="flex flex-col gap-4 sm:flex-row">
                        {/* Larger Thumbnail Preview */}
                        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl border border-border bg-neutral-900 sm:w-52 sm:self-start">
                          <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>

                        {/* Full Description, Stack, Highlights & Actions */}
                        <div className="min-w-0 flex-1 space-y-3">
                          <p className="text-xs leading-relaxed text-foreground/90">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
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

                          {project.highlights.length > 0 && (
                            <ul className="space-y-1 text-xs text-muted-foreground">
                              {project.highlights.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-7 items-center gap-1 rounded-full bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                                className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <FolderGit2 className="size-3.5" />
                                <span>Kode sumber</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Show More / Show Less Toggle */}
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="w-full rounded-xl border border-border bg-background py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Tampilkan {hiddenCount} project lainnya
        </button>
      ) : (
        showAll &&
        filtered.length > DEFAULT_VISIBLE_COUNT && (
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="w-full rounded-xl border border-border bg-background py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Tampilkan lebih ringkas
          </button>
        )
      )}
    </div>
  );
}
