import {
  getPrioritizedHealthyProviders,
  getTimeoutMs,
  markProviderCooldown,
  type AIProviderConfig,
} from "@/lib/ai/providers";
import { buildSystemPrompt } from "@/lib/ai/system-prompt";
import { executePortfolioTool, PORTFOLIO_TOOLS } from "@/lib/ai/tools";
import { runLocalFallback } from "@/lib/ai/local-fallback";
import type { ChatStreamEvent, ProviderMeta } from "@/types/portfolio";

export interface IncomingChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface OpenAIMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: OpenAIToolCall[];
  tool_call_id?: string;
  name?: string;
}

interface OpenAIToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

interface StreamTurnResult {
  text: string;
  toolCalls: OpenAIToolCall[];
}

class ProviderHttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function streamOpenAICompletion(
  provider: AIProviderConfig,
  messages: OpenAIMessage[],
  options: {
    enableTools: boolean;
    onTextDelta?: (delta: string) => void;
    signal?: AbortSignal;
  }
): Promise<StreamTurnResult> {
  const timeoutMs = getTimeoutMs();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error("Provider timeout")), timeoutMs);

  const onParentAbort = () => controller.abort();
  options.signal?.addEventListener("abort", onParentAbort, { once: true });

  try {
    const body: Record<string, unknown> = {
      model: provider.model,
      messages,
      stream: true,
      temperature: 0.4,
    };

    if (options.enableTools) {
      body.tools = PORTFOLIO_TOOLS;
      body.tool_choice = "auto";
    }

    const response = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${provider.apiKey}`,
        ...(provider.headers ?? {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      throw new ProviderHttpError(
        response.status,
        `[${provider.name}] HTTP ${response.status}: ${errorBody.slice(0, 240)}`
      );
    }

    if (!response.body) {
      throw new Error(`[${provider.name}] Empty response stream`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let fullText = "";

    const toolCallAccum = new Map<
      number,
      { id: string; name: string; arguments: string }
    >();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || !line.startsWith("data:")) continue;

        const data = line.slice(5).trim();
        if (data === "[DONE]") continue;

        let parsed: {
          choices?: Array<{
            delta?: {
              content?: string | null;
              tool_calls?: Array<{
                index?: number;
                id?: string;
                function?: { name?: string; arguments?: string };
              }>;
            };
          }>;
        };

        try {
          parsed = JSON.parse(data);
        } catch {
          continue;
        }

        const delta = parsed.choices?.[0]?.delta;
        if (!delta) continue;

        if (typeof delta.content === "string" && delta.content.length > 0) {
          fullText += delta.content;
          options.onTextDelta?.(delta.content);
        }

        if (Array.isArray(delta.tool_calls)) {
          for (const tc of delta.tool_calls) {
            const idx = typeof tc.index === "number" ? tc.index : 0;
            const current = toolCallAccum.get(idx) ?? {
              id: tc.id || `call_${idx}_${Date.now()}`,
              name: "",
              arguments: "",
            };
            if (tc.id) current.id = tc.id;
            if (tc.function?.name) current.name += tc.function.name;
            if (tc.function?.arguments) current.arguments += tc.function.arguments;
            toolCallAccum.set(idx, current);
          }
        }
      }
    }

    const toolCalls: OpenAIToolCall[] = Array.from(toolCallAccum.entries())
      .sort(([a], [b]) => a - b)
      .filter(([, tc]) => tc.name.trim().length > 0)
      .map(([, tc]) => ({
        id: tc.id,
        type: "function",
        function: {
          name: tc.name.trim(),
          arguments: tc.arguments.trim() || "{}",
        },
      }));

    return { text: fullText, toolCalls };
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", onParentAbort);
  }
}

export async function runChatWithFallback(
  history: IncomingChatMessage[],
  emit: (event: ChatStreamEvent) => void,
  signal?: AbortSignal
): Promise<void> {
  const providers = getPrioritizedHealthyProviders();
  const baseMessages: OpenAIMessage[] = [
    { role: "system", content: buildSystemPrompt() },
    ...history.slice(-12).map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  let fallbackCount = 0;

  for (let i = 0; i < providers.length; i++) {
    const provider = providers[i];
    if (signal?.aborted) return;

    let emittedAnyContent = false;
    let emittedMeta = false;

    const sendMeta = () => {
      if (emittedMeta) return;
      emittedMeta = true;
      const meta: ProviderMeta = {
        providerId: provider.id,
        providerName: provider.name,
        model: provider.model,
        fallbackCount,
      };
      emit({ type: "meta", meta });
    };

    try {
      const turn1 = await streamOpenAICompletion(provider, baseMessages, {
        enableTools: true,
        signal,
        onTextDelta: (delta) => {
          sendMeta();
          emittedAnyContent = true;
          emit({ type: "text-delta", delta });
        },
      });

      if (turn1.toolCalls.length > 0) {
        sendMeta();

        const toolMessages: OpenAIMessage[] = [];
        const executedNames = new Set<string>();

        for (const tc of turn1.toolCalls) {
          let parsedArgs: Record<string, unknown> = {};
          try {
            parsedArgs = JSON.parse(tc.function.arguments || "{}") as Record<
              string,
              unknown
            >;
          } catch {
            parsedArgs = {};
          }

          const result = executePortfolioTool(tc.function.name, parsedArgs);
          if (!result) continue;

          // Avoid duplicate identical cards in one turn
          const dedupKey = `${tc.function.name}:${tc.function.arguments}`;
          if (!executedNames.has(dedupKey)) {
            executedNames.add(dedupKey);
            emit({ type: "tool-result", result: result.payload });
          }

          toolMessages.push({
            role: "tool",
            tool_call_id: tc.id,
            name: tc.function.name,
            content: result.summaryForModel,
          });
        }

        // Second pass: stream a concise explanation referencing the rendered cards
        const followUpMessages: OpenAIMessage[] = [
          ...baseMessages,
          {
            role: "assistant",
            content: turn1.text || null,
            tool_calls: turn1.toolCalls,
          },
          ...toolMessages,
        ];

        try {
          await streamOpenAICompletion(provider, followUpMessages, {
            enableTools: false,
            signal,
            onTextDelta: (delta) => {
              emit({ type: "text-delta", delta });
            },
          });
        } catch (followUpErr) {
          // Cards are already rendered; gracefully provide a brief fallback note
          console.warn(
            `[AI Engine] Follow-up summary failed on ${provider.name}:`,
            followUpErr
          );
          if (!turn1.text) {
            emit({
              type: "text-delta",
              delta:
                "Informasi yang kamu minta sudah ditampilkan pada kartu di atas. Ada hal spesifik yang ingin kamu tanyakan lebih lanjut?",
            });
          }
        }

        emit({ type: "done" });
        return;
      }

      if (turn1.text.trim().length > 0) {
        sendMeta();
        emit({ type: "done" });
        return;
      }

      throw new Error(`[${provider.name}] Returned empty completion`);
    } catch (err) {
      if (signal?.aborted) return;

      // If we already streamed partial text to the client, stop cleanly
      if (emittedAnyContent) {
        console.warn(`[AI Engine] Stream interrupted mid-response on ${provider.name}:`, err);
        emit({ type: "done" });
        return;
      }

      const status = err instanceof ProviderHttpError ? err.status : 0;
      const reason = err instanceof Error ? err.message : "Unknown provider error";
      console.warn(`[AI Engine] Provider "${provider.id}" failed -> falling back. ${reason}`);

      if (status === 429 || status === 402 || status >= 500 || status === 0) {
        markProviderCooldown(provider.id, reason);
      }

      fallbackCount += 1;
    }
  }

  // All configured providers failed or no API keys configured -> Smart Local Fallback
  const lastUserMessage =
    [...history].reverse().find((m) => m.role === "user")?.content ?? "";
  const local = runLocalFallback(lastUserMessage);

  emit({
    type: "meta",
    meta: {
      providerId: "local-fallback",
      providerName:
        providers.length === 0 ? "Demo Mode (Local)" : "Local Fallback",
      model: "intent-router",
      fallbackCount,
      isLocalFallback: true,
    },
  });

  for (const toolResult of local.toolResults) {
    emit({ type: "tool-result", result: toolResult });
  }

  // Stream local response smoothly in small chunks
  const words = local.text.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (signal?.aborted) return;
    emit({
      type: "text-delta",
      delta: (i === 0 ? "" : " ") + words[i],
    });
  }

  emit({ type: "done" });
}
