import { NextRequest } from "next/server";
import { runChatWithFallback, type IncomingChatMessage } from "@/lib/ai/engine";
import { checkRateLimit } from "@/lib/rate-limit";
import type { ChatStreamEvent } from "@/types/portfolio";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return Response.json(
      {
        error: `Terlalu banyak permintaan. Coba lagi dalam ${limit.retryAfterSec} detik.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await request.json()) as { messages?: unknown };
  } catch {
    return Response.json({ error: "Payload JSON tidak valid." }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json(
      { error: "Daftar pesan tidak boleh kosong." },
      { status: 400 }
    );
  }

  const sanitized: IncomingChatMessage[] = [];
  for (const item of body.messages.slice(-16)) {
    if (
      item &&
      typeof item === "object" &&
      "role" in item &&
      "content" in item &&
      (item.role === "user" || item.role === "assistant") &&
      typeof item.content === "string"
    ) {
      const content = item.content.trim().slice(0, 2000);
      if (content) {
        sanitized.push({ role: item.role, content });
      }
    }
  }

  if (sanitized.length === 0) {
    return Response.json(
      { error: "Tidak ada pesan valid yang dapat diproses." },
      { status: 400 }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const emit = (event: ChatStreamEvent) => {
        try {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
          );
        } catch {
          // Stream already closed by client
        }
      };

      try {
        await runChatWithFallback(sanitized, emit, request.signal);
      } catch (err) {
        console.error("[/api/chat] Unexpected error:", err);
        emit({
          type: "error",
          message: "Terjadi kendala saat memproses permintaan. Silakan coba lagi.",
        });
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
