"use client";

import {
  Award,
  Briefcase,
  Cpu,
  Download,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export interface ProviderStatusInfo {
  mode: "multi-provider" | "demo-local";
  count: number;
  providers: Array<{ id: string; name: string; model: string; coolingDown: boolean }>;
}

interface ProfileSidebarProps {
  onQuickAsk: (prompt: string) => void;
  onResetChat: () => void;
  hasMessages: boolean;
  isLoading: boolean;
  providerStatus: ProviderStatusInfo | null;
}

const QUICK_ASK_ITEMS = [
  {
    label: "Projects & Karya",
    prompt: "Tampilkan daftar project yang pernah kamu buat beserta tech stack-nya.",
    icon: Layers,
  },
  {
    label: "Pengalaman Kerja",
    prompt: "Ceritakan pengalaman kerja dan pencapaian utamamu.",
    icon: Briefcase,
  },
  {
    label: "Riwayat Pendidikan",
    prompt: "Tampilkan riwayat pendidikan dan latar belakang akademismu.",
    icon: GraduationCap,
  },
  {
    label: "Sertifikat & Lisensi",
    prompt: "Apa saja sertifikat dan lisensi profesional yang kamu miliki?",
    icon: Award,
  },
  {
    label: "Tech Stack & Skills",
    prompt: "Tampilkan daftar tech stack dan keahlian teknismu.",
    icon: Cpu,
  },
  {
    label: "Kontak & Download CV",
    prompt: "Bagaimana cara menghubungi kamu dan di mana saya bisa download CV?",
    icon: Mail,
  },
];

function SocialIcon({ type }: { type: string }) {
  switch (type) {
    case "github":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "email":
      return <Mail className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
}

export function ProfileSidebar({
  onQuickAsk,
  onResetChat,
  hasMessages,
  isLoading,
  providerStatus,
}: ProfileSidebarProps) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto p-5">
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 font-mono text-sm font-bold tracking-tight text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950">
                {profile.initials}
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {profile.name}
                </h1>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {profile.role}
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          {profile.isAvailable && (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>
          )}

          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.bio}
          </p>

          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5" />
            <span>{profile.location}</span>
            <span>·</span>
            <span>{profile.yearsOfExperience}+ yrs exp</span>
          </div>
        </div>

        {/* Quick-Ask Navigation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Quick Ask AI
            </span>
            {hasMessages && (
              <button
                type="button"
                onClick={onResetChat}
                disabled={isLoading}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <nav className="space-y-1">
            {QUICK_ASK_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  disabled={isLoading}
                  onClick={() => onQuickAsk(item.prompt)}
                  className="group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-zinc-700 transition-all hover:bg-zinc-100 hover:text-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
                >
                  <Icon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-zinc-100" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="mt-6 space-y-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
        {/* AI Provider Status */}
        <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
            <span>
              {providerStatus
                ? providerStatus.count > 0
                  ? `${providerStatus.count} AI Provider${providerStatus.count > 1 ? "s" : ""} · Auto-Fallback`
                  : "Demo Mode · Local Fallback"
                : "AI Agent Ready"}
            </span>
          </div>
          <span
            className={`h-2 w-2 rounded-full ${
              providerStatus && providerStatus.count > 0
                ? "bg-emerald-500"
                : "bg-amber-400"
            }`}
          />
        </div>

        {/* Socials & CV */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <SocialIcon type={social.icon} />
              </a>
            ))}
          </div>

          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV</span>
          </a>
        </div>
      </div>
    </div>
  );
}
