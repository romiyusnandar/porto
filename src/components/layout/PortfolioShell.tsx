"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, PanelLeftOpen, SquarePen } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { ChatMessageItem, ChatStreamEvent } from "@/types/portfolio";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ProfileSidebar,
  type ProviderStatusInfo,
} from "@/components/layout/ProfileSidebar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ChatCanvas } from "@/components/chat/ChatCanvas";

const SIDEBAR_WIDTH = 288;

export function PortfolioShell() {
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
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

  // Keyboard shortcut: Cmd+B / Ctrl+B toggles desktop sidebar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setDesktopSidebarOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
                    error: "Koneksi terputus. Silakan kirim ulang pesan.",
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
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      {/* Desktop Floating Rounded Sidebar (llama.cpp b13041 inset card style) */}
      <motion.aside
        initial={false}
        animate={{
          width: desktopSidebarOpen ? SIDEBAR_WIDTH + 12 : 0,
          opacity: desktopSidebarOpen ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 340, damping: 36 }}
        aria-hidden={!desktopSidebarOpen}
        inert={!desktopSidebarOpen}
        className={`hidden shrink-0 overflow-hidden lg:block ${
          desktopSidebarOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <div
          style={{ width: SIDEBAR_WIDTH + 12 }}
          className="h-full py-2.5 pl-2.5 pr-0.5"
        >
          <div className="llama-surface h-full overflow-hidden rounded-2xl bg-sidebar">
            <ProfileSidebar
              onQuickAsk={(prompt) => sendMessage(prompt)}
              onResetChat={handleReset}
              onCollapseDesktop={() => setDesktopSidebarOpen(false)}
              hasMessages={messages.length > 0}
              isLoading={isLoading}
              providerStatus={providerStatus}
            />
          </div>
        </div>
      </motion.aside>

      {/* Main Chat Canvas Column */}
      <main className="relative flex min-w-0 flex-1 flex-col">
        {/* Desktop Floating Glass Corner Controls when Sidebar is Collapsed */}
        <AnimatePresence>
          {!desktopSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto fixed left-4 top-3.5 z-30 hidden items-center gap-1 rounded-xl p-1 lg:flex llama-glass"
              >
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setDesktopSidebarOpen(true)}
                        aria-label="Buka sidebar"
                        className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <PanelLeftOpen className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    Buka sidebar (⌘B)
                  </TooltipContent>
                </Tooltip>

                {messages.length > 0 && (
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={handleReset}
                          disabled={isLoading}
                          aria-label="Chat baru"
                          className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
                        />
                      }
                    >
                      <SquarePen className="size-4" />
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Chat baru</TooltipContent>
                  </Tooltip>
                )}

                <span className="px-2 text-xs font-medium text-foreground">
                  {profile.name}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto fixed right-4 top-3.5 z-30 hidden rounded-xl p-1 lg:flex llama-glass"
              >
                <ThemeToggle />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Compact Glass Header + shadcn Sheet Drawer */}
        <header className="flex items-center justify-between px-3.5 py-2.5 lg:hidden">
          <div className="llama-glass flex items-center gap-1 rounded-xl p-1">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Buka profil dan menu"
                    className="size-8 rounded-lg"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent
                side="left"
                showCloseButton={false}
                className="w-[292px] border-r-0 bg-transparent p-2.5 shadow-none sm:max-w-[292px]"
              >
                <SheetTitle className="sr-only">
                  Profil {profile.name}
                </SheetTitle>
                <div className="llama-surface h-full overflow-hidden rounded-2xl bg-sidebar">
                  <ProfileSidebar
                    onQuickAsk={(prompt) => sendMessage(prompt)}
                    onResetChat={handleReset}
                    onCloseMobile={() => setMobileMenuOpen(false)}
                    hasMessages={messages.length > 0}
                    isLoading={isLoading}
                    providerStatus={providerStatus}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <span className="px-2 text-xs font-semibold tracking-tight text-foreground">
              {profile.name}
            </span>
          </div>

          <div className="llama-glass flex items-center gap-1 rounded-xl p-1">
            {messages.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleReset}
                aria-label="Chat baru"
                className="size-8 rounded-lg"
              >
                <SquarePen className="size-4" />
              </Button>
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
            providerStatus={providerStatus}
          />
        </div>
      </main>
    </div>
  );
}
