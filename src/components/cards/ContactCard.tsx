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
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <Mail className="h-3.5 w-3.5" />
        <span>{title}</span>
      </div>

      <div className="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {contact.availability}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {contact.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {contact.responseTime}
              </span>
            </div>
          </div>

          <a
            href={contact.cvUrl}
            download={contact.cvFilename}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Email Copy Row */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="min-w-0 truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
            {contact.email}
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-500" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Social Links */}
        <div className="mt-3 flex flex-wrap gap-2">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <span>{social.label}</span>
              <span className="text-zinc-400 dark:text-zinc-500">·</span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {social.handle}
              </span>
              <ArrowUpRight className="h-3 w-3 text-zinc-400" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
