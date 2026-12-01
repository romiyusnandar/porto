"use client";

import { motion } from "framer-motion";
import type { ToolResultPayload } from "@/types/portfolio";
import { ProjectGridCard } from "@/components/cards/ProjectGridCard";
import { EducationTimelineCard } from "@/components/cards/EducationTimelineCard";
import { CertificateGridCard } from "@/components/cards/CertificateGridCard";
import { ExperienceTimelineCard } from "@/components/cards/ExperienceTimelineCard";
import { SkillsMatrixCard } from "@/components/cards/SkillsMatrixCard";
import { ContactCard } from "@/components/cards/ContactCard";

interface ToolResultRendererProps {
  result: ToolResultPayload;
}

export function ToolResultRenderer({ result }: ToolResultRendererProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {result.tool === "show_projects" && (
        <ProjectGridCard title={result.title} projects={result.data} />
      )}
      {result.tool === "show_education" && (
        <EducationTimelineCard title={result.title} education={result.data} />
      )}
      {result.tool === "show_certificates" && (
        <CertificateGridCard title={result.title} certificates={result.data} />
      )}
      {result.tool === "show_experience" && (
        <ExperienceTimelineCard title={result.title} experience={result.data} />
      )}
      {result.tool === "show_skills" && (
        <SkillsMatrixCard title={result.title} categories={result.data} />
      )}
      {result.tool === "show_contact" && (
        <ContactCard title={result.title} contact={result.data} />
      )}
    </motion.div>
  );
}
