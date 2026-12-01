"use client";

import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AlertCircle, Bot, Cpu, User } from "lucide-react";
import type { ChatMessageItem } from "@/types/portfolio";
import { ToolResultRenderer } from "@/components/cards/ToolResultRenderer";

interface ChatMessageProps {
  message: ChatMessageItem;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className="flex justify-end gap-2.5"
      >
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground sm:max-w-[75%]">
          {message.content}
        </div>
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
          <User className="size-3.5" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
      className="flex items-start gap-3"
    >
      <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
        <Bot className="size-3.5" />
      </div>

      <div className="min-w-0 flex-1 space-y-4">
        {/* Rendered Rich Generative UI Cards */}
        {message.toolResults && message.toolResults.length > 0 && (
          <div className="space-y-4">
            {message.toolResults.map((result, idx) => (
              <ToolResultRenderer key={`${result.tool}-${idx}`} result={result} />
            ))}
          </div>
        )}

        {/* Text Response */}
        {message.error ? (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
            <AlertCircle className="size-4 shrink-0" />
            <span>{message.error}</span>
          </div>
        ) : message.content ? (
          <div className="prose prose-sm max-w-[68ch] text-foreground prose-p:leading-relaxed prose-p:my-1.5 prose-strong:font-semibold prose-strong:text-foreground prose-ul:my-1.5 prose-li:my-0.5 prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        ) : message.isStreaming ? (
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground">
            <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary" />
            <span className="ml-1">Menyiapkan jawaban...</span>
          </div>
        ) : null}

        {/* Provider Meta Footer */}
        {message.meta && !message.isStreaming && (
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground tabular-nums">
            <Cpu className="size-3" />
            <span>
              Dijawab oleh{" "}
              <strong className="font-medium text-foreground/80">
                {message.meta.providerName}
              </strong>
              {!message.meta.isLocalFallback && ` (${message.meta.model})`}
              {message.meta.fallbackCount > 0 &&
                ` — fallback ×${message.meta.fallbackCount}`}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
