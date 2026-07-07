// ---------- Form option types ----------

export const SITUATIONS = [
  "We just matched",
  "We're talking",
  "We went on a date",
  "She seems annoyed",
  "I messed up",
  "I want to ask her out",
  "The convo is getting dry",
  "She sent something flirty",
  "She left me confused",
] as const;

export const VIBES = [
  "Calm",
  "Confident",
  "Funny",
  "Flirty",
  "Smooth",
  "Romantic",
  "Apologetic",
  "Direct",
  "Not too thirsty",
] as const;

export const AVOID_OPTIONS = [
  "Desperate",
  "Dry",
  "Defensive",
  "Corny",
  "Too sexual",
  "Too serious",
  "Too aggressive",
  "Too needy",
] as const;

export const ZODIAC_SIGNS = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
] as const;

export type Situation = (typeof SITUATIONS)[number];
export type Vibe = (typeof VIBES)[number];
export type AvoidOption = (typeof AVOID_OPTIONS)[number];
export type ZodiacSign = (typeof ZODIAC_SIGNS)[number];

// ---------- Request payload ----------

export interface GenerateReplyRequest {
  incomingMessage: string;
  situation: Situation | string;
  desiredVibe: Vibe | string;
  avoidSoundingLike: AvoidOption | string;
  userZodiacSign: ZodiacSign | string;
  herZodiacSign: ZodiacSign | string;
  extraContext?: string;
  adjustmentInstruction?: string;
}

// ---------- AI response shape ----------

export type RiskLevel = "Low" | "Medium" | "High";
export type FlirtLevel = "Light" | "Medium" | "High";

export interface ReplyOption {
  text: string;
  whyItWorks: string;
  riskLevel: RiskLevel;
  flirtLevel: FlirtLevel;
  confidenceScore: number;
  bestFor: string;
}

export interface GenerateReplyResponse {
  whatSheMightMean: string;
  safeReply: ReplyOption;
  smoothReply: ReplyOption;
  boldReply: ReplyOption;
  suggestedFollowUp: string;
  respectCheck: string;
  /** True when served from the demo fallback (no API key configured). */
  demoMode?: boolean;
}

// ---------- API error shape ----------

export interface ApiError {
  error: string;
}

// ---------- Runtime validators ----------

export function isReplyOption(value: unknown): value is ReplyOption {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.text === "string" &&
    typeof v.whyItWorks === "string" &&
    (v.riskLevel === "Low" || v.riskLevel === "Medium" || v.riskLevel === "High") &&
    (v.flirtLevel === "Light" || v.flirtLevel === "Medium" || v.flirtLevel === "High") &&
    typeof v.confidenceScore === "number" &&
    typeof v.bestFor === "string"
  );
}

export function isGenerateReplyResponse(value: unknown): value is GenerateReplyResponse {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.whatSheMightMean === "string" &&
    isReplyOption(v.safeReply) &&
    isReplyOption(v.smoothReply) &&
    isReplyOption(v.boldReply) &&
    typeof v.suggestedFollowUp === "string" &&
    typeof v.respectCheck === "string"
  );
}
