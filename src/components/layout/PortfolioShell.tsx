"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, PanelLeftOpen, RotateCcw } from "lucide-react";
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

const SIDEBAR_WIDTH = 316;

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
      {/* Desktop Collapsible Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: desktopSidebarOpen ? SIDEBAR_WIDTH : 0,
          opacity: desktopSidebarOpen ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        aria-hidden={!desktopSidebarOpen}
        inert={!desktopSidebarOpen}
        className={`hidden shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar lg:block ${
          desktopSidebarOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <div style={{ width: SIDEBAR_WIDTH }} className="h-full">
          <ProfileSidebar
            onQuickAsk={(prompt) => sendMessage(prompt)}
            onResetChat={handleReset}
            onCollapseDesktop={() => setDesktopSidebarOpen(false)}
            hasMessages={messages.length > 0}
            isLoading={isLoading}
            providerStatus={providerStatus}
          />
        </div>
      </motion.aside>

      {/* Main Chat Canvas Column */}
      <main className="relative flex min-w-0 flex-1 flex-col">
        {/* Desktop Floating Top Bar when Sidebar is Collapsed */}
        <AnimatePresence>
          {!desktopSidebarOpen && (
            <motion.header
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden items-center justify-between border-b border-border/80 bg-background/85 px-5 py-2.5 backdrop-blur-md lg:flex"
            >
              <div className="flex items-center gap-3">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setDesktopSidebarOpen(true)}
                        aria-label="Buka sidebar"
                      />
                    }
                  >
                    <PanelLeftOpen className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    Buka sidebar (⌘B)
                  </TooltipContent>
                </Tooltip>

                <div className="flex items-center gap-2.5">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-primary font-mono text-[11px] font-bold text-primary-foreground">
                    {profile.initials}
                  </div>
                  <div className="leading-tight">
                    <span className="text-sm font-semibold text-foreground">
                      {profile.name}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {profile.role}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    disabled={isLoading}
                  >
                    <RotateCcw className="size-3.5" />
                    <span>Chat baru</span>
                  </Button>
                )}
                <ThemeToggle />
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Mobile Compact Header + shadcn Sheet Drawer */}
        <header className="flex items-center justify-between border-b border-border/80 bg-background/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-2.5">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Buka profil dan menu"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent
                side="left"
                showCloseButton={false}
                className="w-[304px] p-0 sm:max-w-[304px]"
              >
                <SheetTitle className="sr-only">
                  Profil {profile.name}
                </SheetTitle>
                <ProfileSidebar
                  onQuickAsk={(prompt) => sendMessage(prompt)}
                  onResetChat={handleReset}
                  onCloseMobile={() => setMobileMenuOpen(false)}
                  hasMessages={messages.length > 0}
                  isLoading={isLoading}
                  providerStatus={providerStatus}
                />
              </SheetContent>
            </Sheet>

            <div>
              <div className="text-sm font-semibold leading-tight text-foreground">
                {profile.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {profile.role}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {messages.length > 0 && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleReset}
                aria-label="Reset chat"
              >
                <RotateCcw className="size-3.5" />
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
          />
        </div>
      </main>
    </div>
  );
}
