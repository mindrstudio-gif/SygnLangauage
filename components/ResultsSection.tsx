"use client";

import type { GenerateReplyResponse } from "@/lib/types";
import ReplyCard from "./ReplyCard";

interface ResultsSectionProps {
  results: GenerateReplyResponse;
  onAdjust: (instruction: string) => void;
  isAdjusting: boolean;
}

const ADJUSTMENTS = [
  "Make it shorter",
  "Make it more flirty",
  "Make it more confident",
  "Make it less intense",
  "Make it more respectful",
];

export default function ResultsSection({
  results,
  onAdjust,
  isAdjusting,
}: ResultsSectionProps) {
  return (
    <div className="mt-10 animate-fade-up" aria-live="polite">
      {results.demoMode && (
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-pulse/30 bg-pulse/10 px-4 py-1.5 text-xs font-medium text-pulse-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-soft" aria-hidden="true" />
          Demo mode — connect an API key for live AI replies
        </p>
      )}

      {/* What she might mean */}
      <div className="mb-8 rounded-2xl border border-ink-600 bg-ink-800/90 p-6 shadow-card">
        <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-widest text-volt-soft">
          What she might mean
        </h3>
        <p className="leading-relaxed text-mist-100">{results.whatSheMightMean}</p>
      </div>

      {/* Reply cards */}
      <div className="grid gap-5 lg:grid-cols-3">
        <ReplyCard title="Safe Reply" reply={results.safeReply} />
        <ReplyCard title="Smooth Reply" reply={results.smoothReply} />
        <ReplyCard title="Bold Reply" reply={results.boldReply} />
      </div>

      {/* Adjustment buttons */}
      <div className="mt-8">
        <p className="mb-3 text-sm font-medium text-mist-300">Fine-tune the replies:</p>
        <div className="flex flex-wrap gap-2.5">
          {ADJUSTMENTS.map((adjustment) => (
            <button
              key={adjustment}
              onClick={() => onAdjust(adjustment)}
              disabled={isAdjusting}
              className="rounded-full border border-ink-600 bg-ink-800 px-4 py-2 text-sm text-mist-300 transition-all duration-200 hover:border-volt/50 hover:text-mist-100 hover:shadow-glow-volt-sm active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {adjustment}
            </button>
          ))}
        </div>
        {isAdjusting && (
          <p className="mt-3 text-sm text-mist-500" role="status">
            Adjusting your replies…
          </p>
        )}
      </div>

      {/* Follow-up + respect check */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-600 bg-ink-800/90 p-6">
          <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-widest text-pulse-soft">
            Suggested Follow-Up
          </h3>
          <p className="text-sm leading-relaxed text-mist-300">
            {results.suggestedFollowUp}
          </p>
        </div>
        <div className="rounded-2xl border border-ink-600 bg-ink-800/90 p-6">
          <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-widest text-mist-300">
            Respect Check ✓
          </h3>
          <p className="text-sm leading-relaxed text-mist-300">{results.respectCheck}</p>
        </div>
      </div>
    </div>
  );
}
