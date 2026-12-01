interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

function getConfig() {
  const max = Number(process.env.CHAT_RATE_LIMIT_MAX);
  const windowMs = Number(process.env.CHAT_RATE_LIMIT_WINDOW_MS);
  return {
    max: Number.isFinite(max) && max > 0 ? max : 20,
    windowMs: Number.isFinite(windowMs) && windowMs >= 1000 ? windowMs : 60_000,
  };
}

export function checkRateLimit(identifier: string): {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
} {
  const { max, windowMs } = getConfig();
  const now = Date.now();
  const cutoff = now - windowMs;

  const entry = store.get(identifier) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= max) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(identifier, entry);
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  entry.timestamps.push(now);
  store.set(identifier, entry);

  // Light cleanup to prevent unbounded memory growth
  if (store.size > 1000) {
    for (const [key, val] of store.entries()) {
      if (val.timestamps.every((t) => t <= cutoff)) {
        store.delete(key);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, max - entry.timestamps.length),
    retryAfterSec: 0,
  };
}
