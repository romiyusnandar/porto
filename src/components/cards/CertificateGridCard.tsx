"use client";

import { Award, ExternalLink } from "lucide-react";
import type { Certificate } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";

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
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Award className="size-3.5 text-primary" />
        <span className="text-foreground">{title}</span>
        {certificates.length > 0 && (
          <Badge variant="secondary" className="tabular-nums">
            {certificates.length}
          </Badge>
        )}
      </div>

      {certificates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-5 text-xs leading-relaxed text-muted-foreground">
          Daftar sertifikat dan lisensi profesional sedang dalam proses pembaruan.
          Silakan hubungi langsung untuk melihat kredensial terbaru.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/35"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold leading-snug text-foreground">
                    {cert.title}
                  </h4>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verifikasi ${cert.title}`}
                      className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </div>

                <p className="mt-1 text-xs font-medium text-foreground/80">
                  {cert.issuer}
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground tabular-nums">
                  <span>{cert.date}</span>
                  {cert.credentialId && (
                    <span className="font-mono text-muted-foreground/80">
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {cert.topics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="rounded-md text-[11px] font-normal"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
