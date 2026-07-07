"use client";

import { useEffect, useRef, useState } from "react";
import type { ReplyOption } from "@/lib/types";

interface ReplyCardProps {
  title: "Safe Reply" | "Smooth Reply" | "Bold Reply";
  reply: ReplyOption;
}

const CARD_ACCENTS: Record<ReplyCardProps["title"], { border: string; badge: string; glow: string }> = {
  "Safe Reply": {
    border: "border-volt/30",
    badge: "bg-volt/15 text-volt-soft border-volt/30",
    glow: "hover:shadow-glow-volt-sm",
  },
  "Smooth Reply": {
    border: "border-pulse/30",
    badge: "bg-pulse/15 text-pulse-soft border-pulse/30",
    glow: "hover:shadow-glow-pulse",
  },
  "Bold Reply": {
    border: "border-ember/30",
    badge: "bg-ember/15 text-ember border-ember/30",
    glow: "hover:shadow-glow-ember",
  },
};

const RISK_COLORS: Record<ReplyOption["riskLevel"], string> = {
  Low: "text-volt-soft",
  Medium: "text-pulse-soft",
  High: "text-ember",
};

export default function ReplyCard({ title, reply }: ReplyCardProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accent = CARD_ACCENTS[title];

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply.text);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can fail in insecure contexts; fail silently.
    }
  };

  return (
    <article
      className={`flex flex-col rounded-2xl border bg-ink-800/90 p-5 shadow-card transition-shadow duration-300 ${accent.border} ${accent.glow}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className={`inline-flex rounded-full border px-3 py-1 font-display text-sm font-semibold ${accent.badge}`}>
          {title}
        </h3>
        <span className="text-xs text-mist-500">
          Confidence{" "}
          <span className="font-semibold text-mist-100">{reply.confidenceScore}%</span>
        </span>
      </div>

      {/* Reply as a text bubble */}
      <div className="mb-4 flex justify-end">
        <p className="max-w-full rounded-2xl rounded-br-md border border-ink-600 bg-ink-700 px-4 py-3 text-sm leading-relaxed text-mist-100">
          {reply.text}
        </p>
      </div>

      <button
        onClick={handleCopy}
        aria-label={`Copy ${title.toLowerCase()} to clipboard`}
        className={`mb-5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
          copied
            ? "border-volt/50 bg-volt/15 text-volt-soft"
            : "border-ink-600 bg-ink-900 text-mist-300 hover:border-mist-500 hover:text-mist-100"
        }`}
      >
        {copied ? "Copied!" : "Copy reply"}
      </button>

      <div className="mt-auto space-y-3 border-t border-ink-600 pt-4 text-sm">
        <p className="leading-relaxed text-mist-300">
          <span className="font-medium text-mist-100">Why this works: </span>
          {reply.whyItWorks}
        </p>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
          <div className="flex gap-1.5">
            <dt className="text-mist-500">Risk:</dt>
            <dd className={`font-medium ${RISK_COLORS[reply.riskLevel]}`}>{reply.riskLevel}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-mist-500">Flirt Level:</dt>
            <dd className="font-medium text-mist-100">{reply.flirtLevel}</dd>
          </div>
          <div className="col-span-2 flex gap-1.5">
            <dt className="shrink-0 text-mist-500">Best For:</dt>
            <dd className="text-mist-300">{reply.bestFor}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
