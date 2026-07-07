import { NextResponse } from "next/server";
import { generateReply } from "@/lib/ai/generateReply";
import type { GenerateReplyRequest } from "@/lib/types";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_CONTEXT_LENGTH = 1000;

const REQUIRED_FIELDS: Array<keyof GenerateReplyRequest> = [
  "incomingMessage",
  "situation",
  "desiredVibe",
  "avoidSoundingLike",
  "userZodiacSign",
  "herZodiacSign",
];

function validate(body: Record<string, unknown>): string | null {
  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (typeof value !== "string" || value.trim().length === 0) {
      return `Missing required field: ${field}`;
    }
  }

  if ((body.incomingMessage as string).length > MAX_MESSAGE_LENGTH) {
    return "Her message is too long. Please shorten it.";
  }

  if (
    typeof body.extraContext === "string" &&
    body.extraContext.length > MAX_CONTEXT_LENGTH
  ) {
    return "Extra context is too long. Please shorten it.";
  }

  return null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const data: GenerateReplyRequest = {
    incomingMessage: (body.incomingMessage as string).trim(),
    situation: (body.situation as string).trim(),
    desiredVibe: (body.desiredVibe as string).trim(),
    avoidSoundingLike: (body.avoidSoundingLike as string).trim(),
    userZodiacSign: (body.userZodiacSign as string).trim(),
    herZodiacSign: (body.herZodiacSign as string).trim(),
    extraContext:
      typeof body.extraContext === "string" ? body.extraContext.trim() : undefined,
    adjustmentInstruction:
      typeof body.adjustmentInstruction === "string"
        ? body.adjustmentInstruction.trim()
        : undefined,
  };

  try {
    const result = await generateReply(data);
    return NextResponse.json(result);
  } catch (error) {
    // Log server-side for debugging; never leak provider details to the client.
    console.error("[generate-reply] generation failed:", error);
    return NextResponse.json(
      { error: "Couldn't generate replies right now. Please try again." },
      { status: 502 }
    );
  }
}
