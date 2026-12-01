import { connection } from "next/server";
import { getPublicProviderSummary } from "@/lib/ai/providers";

export async function GET() {
  await connection();
  const providers = getPublicProviderSummary();
  return Response.json({
    mode: providers.length > 0 ? "multi-provider" : "demo-local",
    count: providers.length,
    providers,
  });
}
