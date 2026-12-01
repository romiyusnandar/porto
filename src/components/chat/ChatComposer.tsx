"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUp, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
  isLoading: boolean;
}

export function ChatComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  isLoading,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && value.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative flex items-end gap-2 rounded-2xl border border-input bg-card p-2 transition-colors focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-ring/20">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Tulis pertanyaan untuk AI Portfolio Assistant"
          placeholder="Tanya soal project, pendidikan, skill, atau CV..."
          className="max-h-[140px] flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />

        {isLoading ? (
          <Button
            type="button"
            size="icon-lg"
            variant="default"
            onClick={onStop}
            aria-label="Hentikan jawaban"
            className="rounded-xl"
          >
            <Square className="size-3.5 fill-current" />
          </Button>
        ) : (
          <Button
            type="button"
            size="icon-lg"
            variant="default"
            onClick={onSubmit}
            disabled={!value.trim()}
            aria-label="Kirim pertanyaan"
            className="rounded-xl"
          >
            <ArrowUp className="size-4" />
          </Button>
        )}
      </div>

      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Jawaban diambil langsung dari data portofolio terverifikasi.
        <span className="hidden sm:inline">
          {" "}
          Tekan{" "}
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-foreground">
            Enter
          </kbd>{" "}
          untuk kirim.
        </span>
      </p>
    </div>
  );
}
