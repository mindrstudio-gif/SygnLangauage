# Sygn Language

**Decode the text. Match the vibe. Send with confidence.**

Sygn Language is an AI texting coach for guys. Paste a message you received, pick the situation, the vibe you want, and what you do *not* want to sound like, add both zodiac signs, and get three smart reply options — Safe, Smooth, and Bold — each with a "why it works" explanation, risk level, flirt level, and confidence score.

The real logic is grounded in communication psychology (active listening, emotional validation, perceived responsiveness, confident tone). Zodiac signs are a fun personalization layer, not a scientific claim. You approve every message — nothing is ever auto-sent.

## Tech Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Server-side API route (`POST /api/generate-reply`)
- Provider-agnostic AI layer (OpenAI or Anthropic Claude)
- Demo mode fallback when no API key is configured

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app works immediately in **demo mode** — no API key required. It returns realistic mock responses so you can test the full flow end-to-end.

### 3. Add API keys (optional, for real AI)

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Then fill in your key(s) in `.env.local`:

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=
```

Restart the dev server after changing env vars.

### 4. Switch between OpenAI and Claude

Set `AI_PROVIDER` in `.env.local`:

| Value | Provider | Required key |
|---|---|---|
| `openai` | OpenAI (default model: `gpt-4o-mini`) | `OPENAI_API_KEY` |
| `anthropic` | Anthropic Claude (default model: `claude-sonnet-4-5`) | `ANTHROPIC_API_KEY` |

You can override the model with `OPENAI_MODEL` or `ANTHROPIC_MODEL`.

If the selected provider's key is missing, the app automatically falls back to demo mode instead of erroring.

The provider abstraction lives in `lib/ai/`:

```text
lib/ai/generateReply.ts   # provider routing + demo fallback
lib/ai/openai.ts          # OpenAI implementation
lib/ai/anthropic.ts       # Anthropic implementation
lib/ai/mockResponse.ts    # demo mode responses
lib/ai/prompt.ts          # shared system prompt + JSON extraction
```

To add a new provider, implement the same `(data: GenerateReplyRequest) => Promise<GenerateReplyResponse>` signature and register it in `generateReply.ts`.

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, add:
   - `AI_PROVIDER`
   - `OPENAI_API_KEY` and/or `ANTHROPIC_API_KEY`
4. Deploy. Vercel handles the build automatically (`next build`).

## ⚠️ Security: Never Expose API Keys

- API keys live **only** in `.env.local` (local) or Vercel environment variables (production).
- `.env.local` is in `.gitignore` — **never commit it**.
- The frontend only ever calls `POST /api/generate-reply`. All AI provider calls happen server-side; keys never reach the browser.
- `lib/ai/*` modules import `server-only`, so Next.js will fail the build if anyone accidentally imports them into client code.
- Never paste API keys into frontend components, client-side fetches, or public repos.

## Project Structure

```text
app/
  page.tsx                  # one-page MVP: hero → generator → results → info sections
  layout.tsx                # fonts, metadata
  globals.css               # dark theme, form styles, reduced-motion support
  api/generate-reply/
    route.ts                # validated POST endpoint

components/
  Hero.tsx                  # headline + phone mockup + smooth-scroll CTA
  GeneratorForm.tsx         # the 7-field form with validation
  ReplyCard.tsx             # reply text, copy button, why-it-works, meta badges
  ResultsSection.tsx        # decode, 3 cards, adjustments, follow-up, respect check
  WhyItWorks.tsx
  BuiltForGuys.tsx
  Footer.tsx

lib/
  types.ts                  # shared TypeScript types + runtime validators
  ai/                       # provider abstraction (see above)
```

## Disclaimer

Sygn Language is for entertainment and communication support. Zodiac features are for personalization and fun. You choose what to send.
