"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Layers,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { ChatMessageItem } from "@/types/portfolio";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatComposer } from "@/components/chat/ChatComposer";

interface ChatCanvasProps {
  messages: ChatMessageItem[];
  input: string;
  onInputChange: (val: string) => void;
  onSend: (text?: string) => void;
  onStop: () => void;
  isLoading: boolean;
}

const STARTER_PROMPTS = [
  {
    title: "Project unggulan",
    subtitle: "Thumbnail, ringkasan, tech stack, dan tautan demo",
    prompt:
      "Tampilkan daftar project unggulan yang pernah kamu bangun lengkap dengan stack-nya.",
    icon: Layers,
  },
  {
    title: "Pengalaman & tech stack",
    subtitle: "Riwayat karier, dampak kerja, dan keahlian utama",
    prompt: "Tampilkan pengalaman kerja dan tech stack utama yang kamu kuasai.",
    icon: Briefcase,
  },
  {
    title: "Pendidikan & sertifikasi",
    subtitle: "Latar belakang akademis, IPK, serta lisensi cloud & AI",
    prompt: "Tampilkan riwayat pendidikan dan sertifikat profesional kamu.",
    icon: GraduationCap,
  },
  {
    title: "Kontak & unduh CV",
    subtitle: "Email, LinkedIn, GitHub, dan berkas resume terbaru",
    prompt: "Bagaimana cara menghubungi kamu dan download CV terbaru?",
    icon: Award,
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
}: ChatCanvasProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const { profile } = PORTFOLIO_DATA;

  return (
    <div className="flex h-full flex-col">
      {/* Scrollable Conversation Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="flex min-h-[66vh] flex-col justify-center py-6"
            >
              <div className="space-y-3">
                <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                  Tanya apa saja tentang karya dan pengalaman {profile.name}.
                </h2>
                <p className="max-w-[65ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {profile.tagline} Tidak perlu pindah halaman atau membuka
                  project satu per satu—cukup ketik pertanyaan atau pilih topik
                  di bawah.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STARTER_PROMPTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.title}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08 + idx * 0.045,
                        ease: EASE_OUT_EXPO,
                      }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => onSend(item.prompt)}
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="size-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-foreground">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <div className="space-y-7 pb-6">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      {/* Sticky Composer */}
      <div className="border-t border-border/80 bg-background/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
        <ChatComposer
          value={input}
          onChange={onInputChange}
          onSubmit={() => onSend()}
          onStop={onStop}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
