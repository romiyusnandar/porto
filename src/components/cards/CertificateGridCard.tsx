"use client";

import { Award, ExternalLink } from "lucide-react";
import type { Certificate } from "@/types/portfolio";

interface CertificateGridCardProps {
  title: string;
  certificates: Certificate[];
}

export function CertificateGridCard({
  title,
  certificates,
}: CertificateGridCardProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <Award className="h-3.5 w-3.5" />
        <span>{title}</span>
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {certificates.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  {cert.title}
                </h4>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verifikasi ${cert.title}`}
                    className="shrink-0 rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                {cert.issuer}
              </p>

              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>{cert.date}</span>
                {cert.credentialId && (
                  <>
                    <span>·</span>
                    <span className="font-mono">{cert.credentialId}</span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {cert.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
