"use client";

import { useState } from "react";
import {
  SITUATIONS,
  VIBES,
  AVOID_OPTIONS,
  ZODIAC_SIGNS,
  type GenerateReplyRequest,
} from "@/lib/types";

interface GeneratorFormProps {
  onSubmit: (data: GenerateReplyRequest) => void;
  isLoading: boolean;
}

const ZODIAC_GLYPHS: Record<string, string> = {
  Aries: "♈", Taurus: "♉", Gemini: "♊", Cancer: "♋",
  Leo: "♌", Virgo: "♍", Libra: "♎", Scorpio: "♏",
  Sagittarius: "♐", Capricorn: "♑", Aquarius: "♒", Pisces: "♓",
};

export default function GeneratorForm({ onSubmit, isLoading }: GeneratorFormProps) {
  const [incomingMessage, setIncomingMessage] = useState("");
  const [situation, setSituation] = useState("");
  const [desiredVibe, setDesiredVibe] = useState("");
  const [avoidSoundingLike, setAvoidSoundingLike] = useState("");
  const [userZodiacSign, setUserZodiacSign] = useState("");
  const [herZodiacSign, setHerZodiacSign] = useState("");
  const [extraContext, setExtraContext] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!incomingMessage.trim()) {
      setValidationError("Paste her message so Sygn has something to work with.");
      return;
    }
    if (!situation || !desiredVibe || !avoidSoundingLike) {
      setValidationError("Pick the situation, the vibe you want, and what to avoid.");
      return;
    }
    if (!userZodiacSign || !herZodiacSign) {
      setValidationError("Select both zodiac signs — it's part of the flavor.");
      return;
    }

    setValidationError(null);
    onSubmit({
      incomingMessage: incomingMessage.trim(),
      situation,
      desiredVibe,
      avoidSoundingLike,
      userZodiacSign,
      herZodiacSign,
      extraContext: extraContext.trim() || undefined,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-ink-600 bg-ink-900/80 p-6 shadow-card backdrop-blur sm:p-8"
    >
      <div className="grid gap-6">
        {/* Field 1 — her message */}
        <div>
          <label htmlFor="incoming-message" className="field-label">
            Paste her message here
          </label>
          <textarea
            id="incoming-message"
            value={incomingMessage}
            onChange={(e) => setIncomingMessage(e.target.value)}
            placeholder={'Example: \u201CYou barely text me back lol\u201D'}
            rows={3}
            maxLength={2000}
            required
            className="field-input resize-y"
          />
        </div>

        {/* Fields 2–4 */}
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <label htmlFor="situation" className="field-label">
              What&rsquo;s the situation?
            </label>
            <select
              id="situation"
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              required
              className="field-select"
            >
              <option value="" disabled>Select one</option>
              {SITUATIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="vibe" className="field-label">
              What vibe do you want?
            </label>
            <select
              id="vibe"
              value={desiredVibe}
              onChange={(e) => setDesiredVibe(e.target.value)}
              required
              className="field-select"
            >
              <option value="" disabled>Select one</option>
              {VIBES.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="avoid" className="field-label">
              What do you NOT want to sound like?
            </label>
            <select
              id="avoid"
              value={avoidSoundingLike}
              onChange={(e) => setAvoidSoundingLike(e.target.value)}
              required
              className="field-select"
            >
              <option value="" disabled>Select one</option>
              {AVOID_OPTIONS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Fields 5–6 — zodiac */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="user-zodiac" className="field-label">
              Your zodiac sign
            </label>
            <select
              id="user-zodiac"
              value={userZodiacSign}
              onChange={(e) => setUserZodiacSign(e.target.value)}
              required
              className="field-select"
            >
              <option value="" disabled>Select your sign</option>
              {ZODIAC_SIGNS.map((z) => (
                <option key={z} value={z}>
                  {ZODIAC_GLYPHS[z]} {z}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="her-zodiac" className="field-label">
              Her zodiac sign
            </label>
            <select
              id="her-zodiac"
              value={herZodiacSign}
              onChange={(e) => setHerZodiacSign(e.target.value)}
              required
              className="field-select"
            >
              <option value="" disabled>Select her sign</option>
              {ZODIAC_SIGNS.map((z) => (
                <option key={z} value={z}>
                  {ZODIAC_GLYPHS[z]} {z}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Field 7 — optional context */}
        <div>
          <label htmlFor="extra-context" className="field-label">
            Extra context <span className="text-mist-500">(optional)</span>
          </label>
          <textarea
            id="extra-context"
            value={extraContext}
            onChange={(e) => setExtraContext(e.target.value)}
            placeholder="Example: We just started talking and I like her, but I don't want to sound desperate."
            rows={2}
            maxLength={1000}
            className="field-input resize-y"
          />
        </div>

        {validationError && (
          <p role="alert" className="rounded-xl border border-ember/40 bg-ember/10 px-4 py-3 text-sm text-mist-100">
            {validationError}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-volt px-7 py-4 font-display text-base font-semibold text-white shadow-glow-volt transition-all duration-200 hover:bg-volt-soft active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {isLoading ? (
            <span className="inline-flex items-center justify-center gap-2.5">
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-white animate-typing" />
                <span className="h-2 w-2 rounded-full bg-white animate-typing [animation-delay:0.15s]" />
                <span className="h-2 w-2 rounded-full bg-white animate-typing [animation-delay:0.3s]" />
              </span>
              Decoding the vibe…
            </span>
          ) : (
            "Help Me Reply"
          )}
        </button>
      </div>
    </form>
  );
}
