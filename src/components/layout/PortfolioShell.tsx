"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, RotateCcw, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { ChatMessageItem, ChatStreamEvent } from "@/types/portfolio";
import {
  ProfileSidebar,
  type ProviderStatusInfo,
} from "@/components/layout/ProfileSidebar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ChatCanvas } from "@/components/chat/ChatCanvas";

export function PortfolioShell() {
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [providerStatus, setProviderStatus] =
    useState<ProviderStatusInfo | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    fetch("/api/providers")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ProviderStatusInfo | null) => {
        if (data) setProviderStatus(data);
      })
      .catch(() => {});
  }, []);

  const handleStop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsLoading(false);
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
    );
  }, []);

  const handleReset = useCallback(() => {
    handleStop();
    setMessages([]);
    setInput("");
    setMobileMenuOpen(false);
  }, [handleStop]);

  const sendMessage = useCallback(
    async (overrideText?: string) => {
      const content = (overrideText ?? input).trim();
      if (!content || isLoading) return;

      setMobileMenuOpen(false);
      if (!overrideText) setInput("");

      const userId = `u_${Date.now()}`;
      const assistantId = `a_${Date.now() + 1}`;

      const userMsg: ChatMessageItem = {
        id: userId,
        role: "user",
        content,
      };
      const assistantPlaceholder: ChatMessageItem = {
        id: assistantId,
        role: "assistant",
        content: "",
        toolResults: [],
        isStreaming: true,
      };

      const historyPayload = [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user" as const, content },
      ];

      setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historyPayload }),
          signal: controller.signal,
        });

        if (!response.ok) {
          let errMsg = `Gagal menghubungi server (HTTP ${response.status}).`;
          try {
            const errJson = (await response.json()) as { error?: string };
            if (errJson.error) errMsg = errJson.error;
          } catch {
            // ignore
          }
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, isStreaming: false, error: errMsg }
                : m
            )
          );
          return;
        }

        if (!response.body) {
          throw new Error("Stream tidak tersedia.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith("data:")) continue;
            const rawJson = line.slice(5).trim();
            if (!rawJson) continue;

            let event: ChatStreamEvent;
            try {
              event = JSON.parse(rawJson) as ChatStreamEvent;
            } catch {
              continue;
            }

            if (event.type === "meta") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, meta: event.meta } : m
                )
              );
            } else if (event.type === "tool-result") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        toolResults: [...(m.toolResults ?? []), event.result],
                      }
                    : m
                )
              );
            } else if (event.type === "text-delta") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + event.delta }
                    : m
                )
              );
            } else if (event.type === "error") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, isStreaming: false, error: event.message }
                    : m
                )
              );
            } else if (event.type === "done") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, isStreaming: false } : m
                )
              );
            }
          }
        }
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    isStreaming: false,
                    error: "Koneksi terputus. Silakan coba kirim ulang.",
                  }
                : m
            )
          );
        }
      } finally {
        abortRef.current = null;
        setIsLoading(false);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, isStreaming: false } : m
          )
        );
      }
    },
    [input, isLoading, messages]
  );

  const { profile } = PORTFOLIO_DATA;

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-[320px] shrink-0 border-r border-zinc-200/80 bg-white lg:block xl:w-[340px] dark:border-zinc-800/80 dark:bg-zinc-950">
        <ProfileSidebar
          onQuickAsk={(prompt) => sendMessage(prompt)}
          onResetChat={handleReset}
          hasMessages={messages.length > 0}
          isLoading={isLoading}
          providerStatus={providerStatus}
        />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col bg-white shadow-xl dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu"
              className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <X className="h-4 w-4" />
            </button>
            <ProfileSidebar
              onQuickAsk={(prompt) => sendMessage(prompt)}
              onResetChat={handleReset}
              hasMessages={messages.length > 0}
              isLoading={isLoading}
              providerStatus={providerStatus}
            />
          </div>
        </div>
      )}

      {/* Right Main Chat Area */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Compact Header */}
        <header className="flex items-center justify-between border-b border-zinc-200/80 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden dark:border-zinc-800/80 dark:bg-zinc-950/90">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka profil & menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <div className="text-sm font-bold leading-tight text-zinc-900 dark:text-zinc-50">
                {profile.name}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {profile.role}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <ThemeToggle />
          </div>
        </header>

        <div className="min-h-0 flex-1">
          <ChatCanvas
            messages={messages}
            input={input}
            onInputChange={setInput}
            onSend={sendMessage}
            onStop={handleStop}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}
