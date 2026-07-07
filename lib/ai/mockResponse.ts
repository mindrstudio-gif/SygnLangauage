import type { GenerateReplyRequest, GenerateReplyResponse } from "@/lib/types";

/**
 * Demo fallback used when no API key is configured.
 * Returns realistic, situation-aware responses so the product
 * can be demoed end-to-end without any AI provider.
 */

const BASE_DEMO: GenerateReplyResponse = {
  whatSheMightMean:
    "She may be joking, but she is probably also checking if you are actually interested.",
  safeReply: {
    text: "You're right, I've been a little quiet. I do like talking to you though, so let me fix that.",
    whyItWorks:
      "It acknowledges her point, gives reassurance, and avoids sounding defensive.",
    riskLevel: "Low",
    flirtLevel: "Light",
    confidenceScore: 86,
    bestFor: "Keeping the conversation warm",
  },
  smoothReply: {
    text: "You caught me. I've been moving too casual for somebody I actually like talking to.",
    whyItWorks: "It takes accountability while adding attraction and confidence.",
    riskLevel: "Medium",
    flirtLevel: "Medium",
    confidenceScore: 91,
    bestFor: "Building attraction without sounding desperate",
  },
  boldReply: {
    text: "That's fair. I'll fix it before you start acting like you don't miss me.",
    whyItWorks:
      "It is playful and confident, but works best if banter already exists.",
    riskLevel: "High",
    flirtLevel: "High",
    confidenceScore: 84,
    bestFor: "Playful flirting when there is already chemistry",
  },
  suggestedFollowUp:
    "After she responds, ask something light about her day or suggest a quick call if the vibe is warm.",
  respectCheck:
    "These replies acknowledge her message without pressure, guilt, or manipulation.",
  demoMode: true,
};

/** Situation-specific demo variants so the demo feels alive, not canned. */
const SITUATION_VARIANTS: Record<string, Partial<GenerateReplyResponse>> = {
  "I messed up": {
    whatSheMightMean:
      "She likely wants to see if you understand what went wrong — not just an apology, but proof you get it.",
    safeReply: {
      text: "I've been thinking about it and you were right to be upset. I should have handled that better, and I want to.",
      whyItWorks:
        "It validates her feelings and takes ownership without excuses or over-explaining.",
      riskLevel: "Low",
      flirtLevel: "Light",
      confidenceScore: 90,
      bestFor: "Rebuilding trust after a real mistake",
    },
    smoothReply: {
      text: "No excuses — I dropped the ball. Let me make it up to you properly, not over text.",
      whyItWorks:
        "It owns the mistake cleanly and moves toward action, which reads as maturity.",
      riskLevel: "Medium",
      flirtLevel: "Medium",
      confidenceScore: 88,
      bestFor: "Turning an apology into a next step",
    },
    boldReply: {
      text: "You deserve better than that from me. Dinner this week — I'll show you, not tell you.",
      whyItWorks:
        "Confident accountability plus a concrete plan. Works if she is open to reconnecting.",
      riskLevel: "High",
      flirtLevel: "Medium",
      confidenceScore: 82,
      bestFor: "When the apology is accepted and you want momentum",
    },
    suggestedFollowUp:
      "Give her space to respond. If she engages, follow through on exactly what you said — consistency repairs trust.",
    respectCheck:
      "These replies take responsibility without guilt-tripping her or pressuring her to forgive.",
  },
  "The convo is getting dry": {
    whatSheMightMean:
      "Short replies often mean the conversation needs new energy — not necessarily that she lost interest.",
    safeReply: {
      text: "Okay random question — what's something you're weirdly good at that nobody would guess?",
      whyItWorks:
        "It resets the conversation with a fun, open question that is easy to answer.",
      riskLevel: "Low",
      flirtLevel: "Light",
      confidenceScore: 87,
      bestFor: "Reviving a stalled conversation",
    },
    smoothReply: {
      text: "This convo deserves better than 'wyd' energy. Tell me the highlight of your week — I'll trade you mine.",
      whyItWorks:
        "It names the dryness with humor and offers a real exchange, which shows effort.",
      riskLevel: "Medium",
      flirtLevel: "Medium",
      confidenceScore: 89,
      bestFor: "Showing effort without being heavy",
    },
    boldReply: {
      text: "Texting isn't doing us justice. Coffee this week — you pick the spot, I've got the rest.",
      whyItWorks:
        "It confidently moves things offline, which is often what a dry text thread needs.",
      riskLevel: "High",
      flirtLevel: "Medium",
      confidenceScore: 83,
      bestFor: "Converting a talking stage into a real plan",
    },
    suggestedFollowUp:
      "If she engages with the new energy, keep the momentum with specifics — real plans beat endless texting.",
    respectCheck:
      "These replies add energy without pressuring her to respond a certain way.",
  },
  "She sent something flirty": {
    whatSheMightMean:
      "She is opening a door and watching how you handle it — confident and playful lands better than eager.",
    safeReply: {
      text: "Careful, I might start liking you more than I planned to.",
      whyItWorks:
        "It matches her energy with light flirtation while staying relaxed.",
      riskLevel: "Low",
      flirtLevel: "Medium",
      confidenceScore: 88,
      bestFor: "Matching flirty energy safely",
    },
    smoothReply: {
      text: "You know exactly what you're doing with that message. I respect it. Two can play though.",
      whyItWorks:
        "It acknowledges her move with confidence and invites more banter.",
      riskLevel: "Medium",
      flirtLevel: "High",
      confidenceScore: 90,
      bestFor: "Escalating banter with someone who started it",
    },
    boldReply: {
      text: "Alright, that's it — you can't text like that and not have plans with me this weekend.",
      whyItWorks:
        "It converts flirtation into a real invitation, which shows intent without pressure.",
      riskLevel: "High",
      flirtLevel: "High",
      confidenceScore: 85,
      bestFor: "Turning chemistry into a date",
    },
    suggestedFollowUp:
      "If she keeps the flirty energy going, suggest something concrete — momentum like this is the best time to make a plan.",
    respectCheck:
      "These replies match her energy without sexualizing the conversation or pushing past her pace.",
  },
};

function applyAdjustment(
  base: GenerateReplyResponse,
  adjustment: string
): GenerateReplyResponse {
  const a = adjustment.toLowerCase();
  const clone: GenerateReplyResponse = JSON.parse(JSON.stringify(base));

  const shorten = (t: string) => {
    const firstSentence = t.split(/(?<=[.!?])\s+/)[0] ?? t;
    return firstSentence;
  };

  if (a.includes("shorter")) {
    clone.safeReply.text = shorten(clone.safeReply.text);
    clone.smoothReply.text = shorten(clone.smoothReply.text);
    clone.boldReply.text = shorten(clone.boldReply.text);
  } else if (a.includes("flirty")) {
    clone.safeReply.text = "Not gonna lie, seeing your name pop up is the best part of my day lately.";
    clone.smoothReply.text = "You caught me. Guess you're just hard to play it cool around.";
    clone.boldReply.text = "Fine, you win. Now let me make it up to you in person — you free this week?";
    clone.safeReply.flirtLevel = "Medium";
    clone.smoothReply.flirtLevel = "High";
  } else if (a.includes("confident")) {
    clone.safeReply.text = "Fair point. I'll do better — I actually enjoy talking to you.";
    clone.smoothReply.text = "You're right, and I don't make excuses. Consider it fixed.";
    clone.boldReply.text = "Noted. I'll fix it — and I'm taking you out this week so you see I mean it.";
  } else if (a.includes("less intense")) {
    clone.boldReply.text = "Ha, fair. I'll step it up — you make the convo worth it.";
    clone.boldReply.riskLevel = "Medium";
    clone.boldReply.flirtLevel = "Medium";
  } else if (a.includes("respectful")) {
    clone.smoothReply.text = "That's fair feedback and I appreciate you saying it. I'll be more present — you deserve that.";
    clone.boldReply.text = "You're right to call that out. I'll show up better, starting now.";
    clone.boldReply.riskLevel = "Medium";
  }

  clone.respectCheck =
    "Adjusted replies still avoid pressure, guilt, and manipulation — you choose what to send.";
  return clone;
}

export async function generateMockResponse(
  data: GenerateReplyRequest
): Promise<GenerateReplyResponse> {
  // Simulate realistic API latency so the loading state is visible in demos.
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const variant = SITUATION_VARIANTS[data.situation];
  const base: GenerateReplyResponse = variant
    ? { ...BASE_DEMO, ...variant, demoMode: true }
    : BASE_DEMO;

  if (data.adjustmentInstruction) {
    return applyAdjustment(base, data.adjustmentInstruction);
  }

  return base;
}
