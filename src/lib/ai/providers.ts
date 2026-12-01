export interface AIProviderConfig {
  id: string;
  name: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
}

interface CustomProviderRaw {
  id?: string;
  name?: string;
  baseUrl?: string;
  apiKey?: string;
  model?: string;
  headers?: Record<string, string>;
}

const cooldownMap = new Map<string, { until: number; reason: string }>();

function getCooldownMs(): number {
  const parsed = Number(process.env.AI_COOLDOWN_MS);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60_000;
}

export function getTimeoutMs(): number {
  const parsed = Number(process.env.AI_TIMEOUT_MS);
  return Number.isFinite(parsed) && parsed >= 3_000 ? parsed : 15_000;
}

export function markProviderCooldown(providerId: string, reason: string): void {
  cooldownMap.set(providerId, {
    until: Date.now() + getCooldownMs(),
    reason,
  });
}

export function isProviderCoolingDown(providerId: string): boolean {
  const entry = cooldownMap.get(providerId);
  if (!entry) return false;
  if (Date.now() >= entry.until) {
    cooldownMap.delete(providerId);
    return false;
  }
  return true;
}

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

function loadBuiltInProviders(): AIProviderConfig[] {
  const list: AIProviderConfig[] = [];

  if (process.env.GROQ_API_KEY?.trim()) {
    list.push({
      id: "groq",
      name: "Groq",
      baseUrl: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY.trim(),
      model: process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile",
    });
  }

  if (process.env.GEMINI_API_KEY?.trim()) {
    list.push({
      id: "gemini",
      name: "Google Gemini",
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
      apiKey: process.env.GEMINI_API_KEY.trim(),
      model: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
    });
  }

  if (process.env.OPENROUTER_API_KEY?.trim()) {
    const headers: Record<string, string> = {};
    if (process.env.OPENROUTER_SITE_URL?.trim()) {
      headers["HTTP-Referer"] = process.env.OPENROUTER_SITE_URL.trim();
    }
    if (process.env.OPENROUTER_SITE_NAME?.trim()) {
      headers["X-Title"] = process.env.OPENROUTER_SITE_NAME.trim();
    }

    list.push({
      id: "openrouter",
      name: "OpenRouter",
      baseUrl: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY.trim(),
      model:
        process.env.OPENROUTER_MODEL?.trim() ||
        "meta-llama/llama-3.3-70b-instruct:free",
      headers,
    });
  }

  if (
    process.env.ATRIA_BASE_URL?.trim() &&
    process.env.ATRIA_API_KEY?.trim() &&
    process.env.ATRIA_MODEL?.trim()
  ) {
    list.push({
      id: "atria",
      name: "Atria",
      baseUrl: normalizeBaseUrl(process.env.ATRIA_BASE_URL),
      apiKey: process.env.ATRIA_API_KEY.trim(),
      model: process.env.ATRIA_MODEL.trim(),
    });
  }

  return list;
}

function loadCustomProviders(): AIProviderConfig[] {
  const raw = process.env.AI_CUSTOM_PROVIDERS?.trim();
  if (!raw || raw === "[]") return [];

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    const valid: AIProviderConfig[] = [];
    for (const item of parsed as CustomProviderRaw[]) {
      if (
        item &&
        typeof item.id === "string" &&
        typeof item.baseUrl === "string" &&
        typeof item.apiKey === "string" &&
        typeof item.model === "string" &&
        item.id.trim() &&
        item.baseUrl.trim() &&
        item.apiKey.trim() &&
        item.model.trim()
      ) {
        valid.push({
          id: item.id.trim().toLowerCase(),
          name: item.name?.trim() || item.id.trim(),
          baseUrl: normalizeBaseUrl(item.baseUrl),
          apiKey: item.apiKey.trim(),
          model: item.model.trim(),
          headers: item.headers,
        });
      }
    }
    return valid;
  } catch (err) {
    console.warn("[AI Providers] Failed to parse AI_CUSTOM_PROVIDERS JSON:", err);
    return [];
  }
}

export function getConfiguredProviders(): AIProviderConfig[] {
  const allMap = new Map<string, AIProviderConfig>();

  for (const provider of [...loadBuiltInProviders(), ...loadCustomProviders()]) {
    allMap.set(provider.id.toLowerCase(), provider);
  }

  const orderRaw =
    process.env.AI_PROVIDER_ORDER?.trim() || "groq,gemini,openrouter,atria";
  const order = orderRaw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const ordered: AIProviderConfig[] = [];
  const added = new Set<string>();

  for (const id of order) {
    const found = allMap.get(id);
    if (found && !added.has(id)) {
      ordered.push(found);
      added.add(id);
    }
  }

  // Append any remaining configured custom providers not listed in AI_PROVIDER_ORDER
  for (const [id, provider] of allMap.entries()) {
    if (!added.has(id)) {
      ordered.push(provider);
      added.add(id);
    }
  }

  return ordered;
}

export function getPrioritizedHealthyProviders(): AIProviderConfig[] {
  const all = getConfiguredProviders();
  if (all.length === 0) return [];

  const healthy = all.filter((p) => !isProviderCoolingDown(p.id));
  const cooling = all.filter((p) => isProviderCoolingDown(p.id));

  // Try healthy providers first; if all are cooling down, still attempt them as last resort
  return [...healthy, ...cooling];
}

export function getPublicProviderSummary() {
  return getConfiguredProviders().map((p) => ({
    id: p.id,
    name: p.name,
    model: p.model,
    coolingDown: isProviderCoolingDown(p.id),
  }));
}
