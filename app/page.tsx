"use client";

import { useRef, useState } from "react";
import Hero from "@/components/Hero";
import GeneratorForm from "@/components/GeneratorForm";
import ResultsSection from "@/components/ResultsSection";
import WhyItWorks from "@/components/WhyItWorks";
import BuiltForGuys from "@/components/BuiltForGuys";
import Footer from "@/components/Footer";
import type { GenerateReplyRequest, GenerateReplyResponse } from "@/lib/types";

export default function Home() {
  const [results, setResults] = useState<GenerateReplyResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastRequestRef = useRef<GenerateReplyRequest | null>(null);

  const callApi = async (payload: GenerateReplyRequest) => {
    const res = await fetch("/api/generate-reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json: unknown = await res.json().catch(() => null);

    if (!res.ok) {
      const message =
        json && typeof json === "object" && "error" in json
          ? String((json as { error: string }).error)
          : "Something went wrong. Please try again.";
      throw new Error(message);
    }

    return json as GenerateReplyResponse;
  };

  const handleGenerate = async (data: GenerateReplyRequest) => {
    setIsLoading(true);
    setError(null);
    lastRequestRef.current = data;

    try {
      const response = await callApi(data);
      setResults(response);
      // Scroll results into view once they render.
      requestAnimationFrame(() => {
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (err) {
      setResults(null);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdjust = async (instruction: string) => {
    if (!lastRequestRef.current) return;

    setIsAdjusting(true);
    setError(null);

    try {
      const response = await callApi({
        ...lastRequestRef.current,
        adjustmentInstruction: instruction,
      });
      setResults(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't adjust the replies. Please try again.");
    } finally {
      setIsAdjusting(false);
    }
  };

  return (
    <main>
      <Hero />

      {/* Generator */}
      <section id="generator" className="scroll-mt-8 px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Get your reply
          </h2>
          <p className="mt-3 mb-10 max-w-xl text-mist-300">
            Give Sygn the message and the situation. Get three replies that
            sound like you on your best day.
          </p>

          <GeneratorForm onSubmit={handleGenerate} isLoading={isLoading} />

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-ember/40 bg-ember/10 p-5"
            >
              <p className="font-medium text-mist-100">Generation failed</p>
              <p className="mt-1 text-sm text-mist-300">{error}</p>
            </div>
          )}

          <div id="results" className="scroll-mt-8">
            {results && (
              <ResultsSection
                results={results}
                onAdjust={handleAdjust}
                isAdjusting={isAdjusting}
              />
            )}
          </div>
        </div>
      </section>

      <WhyItWorks />
      <BuiltForGuys />
      <Footer />
    </main>
  );
}
