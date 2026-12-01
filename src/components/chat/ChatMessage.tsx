"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AlertCircle, Bot, Cpu, User } from "lucide-react";
import type { ChatMessageItem } from "@/types/portfolio";
import { ToolResultRenderer } from "@/components/cards/ToolResultRenderer";

interface ChatMessageProps {
  message: ChatMessageItem;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end gap-2.5">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-zinc-900 px-4 py-2.5 text-sm leading-relaxed text-zinc-50 shadow-xs sm:max-w-[75%] dark:bg-zinc-100 dark:text-zinc-950">
          {message.content}
        </div>
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <User className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
        <Bot className="h-3.5 w-3.5" />
      </div>

      <div className="min-w-0 flex-1 space-y-3.5">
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
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{message.error}</span>
          </div>
        ) : message.content ? (
          <div className="prose prose-sm max-w-none text-zinc-800 prose-p:leading-relaxed prose-p:my-1.5 prose-strong:font-semibold prose-strong:text-zinc-950 prose-ul:my-1.5 prose-li:my-0.5 prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs dark:prose-invert dark:text-zinc-200 dark:prose-strong:text-white dark:prose-code:bg-zinc-800">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        ) : message.isStreaming ? (
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
            <span className="ml-1">Menyiapkan jawaban...</span>
          </div>
        ) : null}

        {/* Provider Meta Footer */}
        {message.meta && !message.isStreaming && (
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            <Cpu className="h-3 w-3" />
            <span>
              via <strong className="font-medium text-zinc-500 dark:text-zinc-400">{message.meta.providerName}</strong>
              {!message.meta.isLocalFallback && ` · ${message.meta.model}`}
              {message.meta.fallbackCount > 0 &&
                ` (auto-fallback ×${message.meta.fallbackCount})`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
