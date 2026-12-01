"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import type { ContactInfo } from "@/types/portfolio";
import { Button } from "@/components/ui/button";

interface ContactCardProps {
  title: string;
  contact: ContactInfo;
}

export function ContactCard({ title, contact }: ContactCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Mail className="size-3.5 text-primary" />
        <span className="text-foreground">{title}</span>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {contact.availability}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                {contact.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" />
                {contact.responseTime}
              </span>
            </div>
          </div>

          <a
            href={contact.cvUrl}
            download={contact.cvFilename}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="size-3.5" />
            <span>Unduh CV</span>
          </a>
        </div>

        {/* Email Copy Row */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2">
          <div className="min-w-0 truncate font-mono text-xs text-foreground">
            {contact.email}
          </div>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                <Check className="size-3 text-emerald-500" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="size-3" />
                <span>Salin email</span>
              </>
            )}
          </Button>
        </div>

        {/* Social Links */}
        <div className="mt-3 flex flex-wrap gap-2">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{social.label}</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {social.handle}
              </span>
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
