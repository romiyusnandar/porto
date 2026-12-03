"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUp, Cpu, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ProviderStatusInfo } from "@/components/layout/ProfileSidebar";

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
  isLoading: boolean;
  providerStatus: ProviderStatusInfo | null;
  centered?: boolean;
}

export function ChatComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  isLoading,
  providerStatus,
  centered = false,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && value.trim()) {
        onSubmit();
      }
    }
  };

  const providerLabel = providerStatus
    ? providerStatus.count > 0
      ? `Auto-Fallback · ${providerStatus.providers[0]?.name ?? "AI"}`
      : "Local Fallback"
    : "Portfolio AI";

  const providerTooltip =
    providerStatus && providerStatus.providers.length > 0
      ? `Urutan fallback: ${providerStatus.providers.map((p) => p.name).join(" → ")}`
      : "Menggunakan local intent router (tambahkan API key di .env.local untuk mode LLM)";

  return (
    <div className="mx-auto w-full max-w-[740px]">
      <div
        className={`flex flex-col rounded-[26px] border border-border bg-secondary/45 px-4 pb-3 pt-3.5 transition-all focus-within:border-foreground/30 focus-within:bg-card focus-within:shadow-xs dark:bg-card ${
          centered ? "shadow-xs" : ""
        }`}
      >
        <textarea
          ref={textareaRef}
          rows={centered ? 2 : 1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Tulis pertanyaan untuk AI Portfolio Assistant"
          placeholder="Tanya soal project, pendidikan, skill, atau CV..."
          className="max-h-[160px] w-full resize-none bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none"
        />

        {/* Ollama-style Bottom Toolbar inside Composer */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <div className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground" />
              }
            >
              <Cpu className="size-3.5" />
              <span className="max-w-[180px] truncate font-medium">
                {providerLabel}
              </span>
            </TooltipTrigger>
            <TooltipContent side="top">{providerTooltip}</TooltipContent>
          </Tooltip>

          {isLoading ? (
            <Button
              type="button"
              size="icon"
              variant="default"
              onClick={onStop}
              aria-label="Hentikan jawaban"
              className="size-8 rounded-full"
            >
              <Square className="size-3 fill-current" />
            </Button>
          ) : (
            <Button
              type="button"
              size="icon"
              variant="default"
              onClick={onSubmit}
              disabled={!value.trim()}
              aria-label="Kirim pertanyaan"
              className="size-8 rounded-full"
            >
              <ArrowUp className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
