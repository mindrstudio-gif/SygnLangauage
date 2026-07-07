import "server-only";

import type { GenerateReplyRequest, GenerateReplyResponse } from "@/lib/types";
import { generateWithOpenAI } from "./openai";
import { generateWithAnthropic } from "./anthropic";
import { generateMockResponse } from "./mockResponse";

type Provider = "openai" | "anthropic" | "demo";

/**
 * Decides which provider to use based on environment variables.
 *
 * AI_PROVIDER=openai    -> OpenAI (requires OPENAI_API_KEY)
 * AI_PROVIDER=anthropic -> Anthropic Claude (requires ANTHROPIC_API_KEY)
 *
 * If the selected provider's key is missing, the app falls back to
 * demo mode so the product still works end-to-end.
 */
export function resolveProvider(): Provider {
  const requested = (process.env.AI_PROVIDER ?? "").toLowerCase();

  if (requested === "anthropic" && process.env.ANTHROPIC_API_KEY) {
    return "anthropic";
  }
  if (requested === "openai" && process.env.OPENAI_API_KEY) {
    return "openai";
  }

  // No explicit provider: use whichever key exists.
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";

  return "demo";
}

export async function generateReply(
  data: GenerateReplyRequest
): Promise<GenerateReplyResponse> {
  const provider = resolveProvider();

  switch (provider) {
    case "openai":
      return generateWithOpenAI(data);
    case "anthropic":
      return generateWithAnthropic(data);
    case "demo":
    default:
      return generateMockResponse(data);
  }
}
