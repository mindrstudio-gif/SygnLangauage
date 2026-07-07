import "server-only";

import type { GenerateReplyRequest, GenerateReplyResponse } from "@/lib/types";
import { isGenerateReplyResponse } from "@/lib/types";
import { SYSTEM_PROMPT, buildUserPrompt, extractJson } from "./prompt";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-5";

export async function generateWithAnthropic(
  data: GenerateReplyRequest
): Promise<GenerateReplyResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }

  const res = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      max_tokens: 1500,
      temperature: 0.8,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: buildUserPrompt(data) }],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Anthropic request failed (${res.status}): ${body.slice(0, 200)}`);
  }

  const json = await res.json();
  const blocks: unknown = json?.content;

  const text = Array.isArray(blocks)
    ? blocks
        .map((b: { type?: string; text?: string }) => (b?.type === "text" ? b.text ?? "" : ""))
        .join("")
    : "";

  if (!text) {
    throw new Error("Anthropic returned an unexpected response shape");
  }

  const parsed: unknown = JSON.parse(extractJson(text));

  if (!isGenerateReplyResponse(parsed)) {
    throw new Error("Anthropic response did not match the expected JSON schema");
  }

  return parsed;
}
