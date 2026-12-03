"use client";

import { motion } from "framer-motion";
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
  PanelLeftClose,
  SquarePen,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export interface ProviderStatusInfo {
  mode: "multi-provider" | "demo-local";
  count: number;
  providers: Array<{
    id: string;
    name: string;
    model: string;
    coolingDown: boolean;
  }>;
}

interface ProfileSidebarProps {
  onQuickAsk: (prompt: string) => void;
  onResetChat: () => void;
  onCollapseDesktop?: () => void;
  onCloseMobile?: () => void;
  hasMessages: boolean;
  isLoading: boolean;
  providerStatus: ProviderStatusInfo | null;
}

const QUICK_ASK_ITEMS = [
  {
    label: "Projects & Karya",
    prompt:
      "Tampilkan daftar project yang pernah kamu buat beserta tech stack-nya.",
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
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "email":
      return <Mail className="size-4" />;
    default:
      return <Globe className="size-4" />;
  }
}

export function ProfileSidebar({
  onQuickAsk,
  onResetChat,
  onCollapseDesktop,
  onCloseMobile,
  hasMessages,
  isLoading,
  providerStatus,
}: ProfileSidebarProps) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <div className="flex h-full flex-col justify-between overflow-x-hidden overflow-y-auto bg-sidebar px-3.5 py-3 text-sidebar-foreground">
      <div className="space-y-4">
        {/* Ollama-style Top Icon Controls */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            {onCollapseDesktop && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={onCollapseDesktop}
                      aria-label="Tutup sidebar"
                      className="hidden text-muted-foreground hover:text-foreground lg:inline-flex"
                    />
                  }
                >
                  <PanelLeftClose className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="bottom">Tutup sidebar (⌘B)</TooltipContent>
              </Tooltip>
            )}
            {onCloseMobile && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onCloseMobile}
                aria-label="Tutup menu profil"
                className="text-muted-foreground hover:text-foreground lg:hidden"
              >
                <X className="size-4" />
              </Button>
            )}
            <ThemeToggle />
          </div>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={onResetChat}
                  disabled={!hasMessages || isLoading}
                  aria-label="Chat baru"
                  className="text-muted-foreground hover:text-foreground"
                />
              }
            >
              <SquarePen className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="bottom">Chat baru</TooltipContent>
          </Tooltip>
        </div>

        {/* Compact Identity Block */}
        <div className="space-y-3 px-1.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
              {profile.initials}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">
                {profile.name}
              </h1>
              <p
                title={profile.role}
                className="truncate text-xs text-muted-foreground"
              >
                {profile.role}
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground tabular-nums">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 shrink-0" />
              {profile.location}
            </span>
            {profile.isAvailable && (
              <span className="inline-flex items-center gap-1.5 text-foreground/80">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Available
              </span>
            )}
          </div>
        </div>

        <Separator className="opacity-70" />

        {/* Quiet Ollama-style Navigation List */}
        <div className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-medium text-muted-foreground">
            Eksplorasi
          </div>

          <nav aria-label="Pertanyaan cepat portofolio" className="space-y-0.5">
            {QUICK_ASK_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  disabled={isLoading}
                  onClick={() => onQuickAsk(item.prompt)}
                  className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                  <span className="truncate">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Quiet Footer */}
      <div className="mt-6 space-y-3 pt-3">
        <Separator className="opacity-70" />

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1">
            {profile.socials.map((social) => (
              <Tooltip key={social.label}>
                <TooltipTrigger
                  render={
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  }
                >
                  <SocialIcon type={social.icon} />
                </TooltipTrigger>
                <TooltipContent side="top">{social.label}</TooltipContent>
              </Tooltip>
            ))}
          </div>

          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="size-3.5" />
            <span>CV</span>
          </a>
        </div>

        {providerStatus && (
          <div className="px-2 text-[11px] text-muted-foreground tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`size-1.5 rounded-full ${
                  providerStatus.count > 0 ? "bg-emerald-500" : "bg-amber-400"
                }`}
              />
              {providerStatus.count > 0
                ? `${providerStatus.count} AI provider siap (auto-fallback)`
                : "Demo mode (local fallback)"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
