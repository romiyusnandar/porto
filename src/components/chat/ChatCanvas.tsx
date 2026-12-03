"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { ChatMessageItem } from "@/types/portfolio";
import type { ProviderStatusInfo } from "@/components/layout/ProfileSidebar";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatComposer } from "@/components/chat/ChatComposer";

interface ChatCanvasProps {
  messages: ChatMessageItem[];
  input: string;
  onInputChange: (val: string) => void;
  onSend: (text?: string) => void;
  onStop: () => void;
  isLoading: boolean;
  providerStatus: ProviderStatusInfo | null;
}

const QUICK_CHIPS = [
  {
    label: "Projects unggulan",
    prompt:
      "Tampilkan daftar project unggulan yang pernah kamu bangun lengkap dengan stack-nya.",
    icon: Layers,
  },
  {
    label: "Pengalaman",
    prompt: "Ceritakan pengalaman kerja dan pencapaian utamamu.",
    icon: Briefcase,
  },
  {
    label: "Pendidikan",
    prompt: "Tampilkan riwayat pendidikan kamu.",
    icon: GraduationCap,
  },
  {
    label: "Tech stack",
    prompt: "Tampilkan daftar tech stack dan keahlian teknismu.",
    icon: Cpu,
  },
  {
    label: "Sertifikat",
    prompt: "Apa saja sertifikat yang kamu miliki?",
    icon: Award,
  },
  {
    label: "Kontak & CV",
    prompt: "Bagaimana cara menghubungi kamu dan download CV terbaru?",
    icon: Mail,
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ChatCanvas({
  messages,
  input,
  onInputChange,
  onSend,
  onStop,
  isLoading,
  providerStatus,
}: ChatCanvasProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const { profile } = PORTFOLIO_DATA;

  // Ollama-style Centered Home Screen when conversation is empty
  if (messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-4 pb-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className="w-full max-w-[740px] space-y-6"
        >
          {/* Minimalist Centered Heading */}
          <div className="space-y-2.5 text-center">
            <div className="mx-auto flex size-11 items-center justify-center rounded-full border border-border bg-card font-mono text-xs font-semibold text-foreground shadow-2xs">
              {profile.initials}
            </div>
            <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
              Apa yang ingin kamu ketahui tentang {profile.name}?
            </h2>
            <p className="mx-auto max-w-lg text-sm text-muted-foreground">
              {profile.tagline}
            </p>
          </div>

          {/* Centered Ollama Composer */}
          <ChatComposer
            value={input}
            onChange={onInputChange}
            onSubmit={() => onSend()}
            onStop={onStop}
            isLoading={isLoading}
            providerStatus={providerStatus}
            centered
          />

          {/* Quiet Monochrome Pill Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_CHIPS.map((chip) => {
              const Icon = chip.icon;
              return (
                <motion.button
                  key={chip.label}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSend(chip.prompt)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-3.5" />
                  <span>{chip.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Scrollable Conversation Stream */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-[740px] space-y-8 pb-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Bottom-Docked Ollama Composer */}
      <div className="bg-background px-4 pb-4 pt-2 sm:px-8">
        <ChatComposer
          value={input}
          onChange={onInputChange}
          onSubmit={() => onSend()}
          onStop={onStop}
          isLoading={isLoading}
          providerStatus={providerStatus}
        />
      </div>
    </div>
  );
}
