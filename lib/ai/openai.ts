import "server-only";

import type { GenerateReplyRequest, GenerateReplyResponse } from "@/lib/types";
import { isGenerateReplyResponse } from "@/lib/types";
import { SYSTEM_PROMPT, buildUserPrompt, extractJson } from "./prompt";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

export async function generateWithOpenAI(
  data: GenerateReplyRequest
): Promise<GenerateReplyResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  const res = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(data) },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`OpenAI request failed (${res.status}): ${body.slice(0, 200)}`);
  }

  const json = await res.json();
  const content: unknown = json?.choices?.[0]?.message?.content;

  if (typeof content !== "string") {
    throw new Error("OpenAI returned an unexpected response shape");
  }

  const parsed: unknown = JSON.parse(extractJson(content));

  if (!isGenerateReplyResponse(parsed)) {
    throw new Error("OpenAI response did not match the expected JSON schema");
  }

  return parsed;
}
