"use client";

import { useEffect, useRef } from "react";
import {
  Award,
  Briefcase,
  GraduationCap,
  Layers,
  Sparkles,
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
    title: "Lihat Project Unggulan",
    subtitle: "Thumbnail, deskripsi singkat, tech stack & link demo",
    prompt: "Tampilkan daftar project unggulan yang pernah kamu bangun lengkap dengan stack-nya.",
    icon: Layers,
  },
  {
    title: "Pengalaman & Tech Stack",
    subtitle: "Riwayat karier, pencapaian & keahlian teknis",
    prompt: "Tampilkan pengalaman kerja dan tech stack utama yang kamu kuasai.",
    icon: Briefcase,
  },
  {
    title: "Pendidikan & Sertifikat",
    subtitle: "Latar belakang kampus, IPK & lisensi cloud/AI",
    prompt: "Tampilkan riwayat pendidikan dan sertifikat profesional kamu.",
    icon: GraduationCap,
  },
  {
    title: "Kontak & Download CV",
    subtitle: "Email, LinkedIn, GitHub & file CV terbaru",
    prompt: "Bagaimana cara menghubungi kamu dan download CV terbaru?",
    icon: Award,
  },
];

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
      {/* Scrollable Message Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          {messages.length === 0 ? (
            <div className="flex min-h-[65vh] flex-col justify-center py-8">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                <span>Interactive AI Portfolio</span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                Halo, tanya apa saja tentang{" "}
                <span className="underline decoration-zinc-300 underline-offset-4 dark:decoration-zinc-700">
                  {profile.name}
                </span>
                .
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {profile.tagline} Tidak perlu pindah halaman atau buka project
                satu per satu—cukup ketik pertanyaan atau pilih topik di bawah.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STARTER_PROMPTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => onSend(item.prompt)}
                      className="group flex items-start gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 text-left transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-950">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {item.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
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
      <div className="border-t border-zinc-200/80 bg-zinc-50/85 px-4 py-3.5 backdrop-blur-md sm:px-8 dark:border-zinc-800/80 dark:bg-zinc-950/85">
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
