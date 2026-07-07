"use client";

export default function Hero() {
  const scrollToGenerator = () => {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden px-5 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Copy */}
        <div className="animate-fade-up">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800/70 px-4 py-1.5 text-xs font-medium tracking-wide text-mist-300">
            <span className="h-1.5 w-1.5 rounded-full bg-volt shadow-glow-volt-sm" aria-hidden="true" />
            AI texting coach for guys
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Sygn Language
          </h1>

          <p className="mt-4 font-display text-2xl font-semibold leading-snug text-transparent sm:text-3xl bg-clip-text bg-gradient-to-r from-volt-soft via-mist-100 to-pulse-soft">
            Decode the text. Match the vibe. Send with confidence.
          </p>

          <p className="mt-5 max-w-md text-base leading-relaxed text-mist-300">
            Paste her message and get smart reply options built on communication
            psychology with a zodiac twist.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4">
            <button
              onClick={scrollToGenerator}
              className="rounded-xl bg-volt px-7 py-3.5 font-display text-base font-semibold text-white shadow-glow-volt transition-all duration-200 hover:bg-volt-soft hover:shadow-glow-volt active:scale-[0.98]"
            >
              Generate My Reply
            </button>
            <p className="text-sm text-mist-500">
              You approve every message. No auto-sending. No weird pickup lines.
            </p>
          </div>
        </div>

        {/* Phone mockup — signature element */}
        <div className="relative mx-auto w-full max-w-sm animate-fade-up" aria-hidden="true">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-volt/15 via-transparent to-pulse/15 blur-2xl" />
          <div className="relative rounded-[2rem] border border-ink-600 bg-ink-900/90 p-5 shadow-card backdrop-blur">
            {/* Phone header */}
            <div className="mb-5 flex items-center gap-3 border-b border-ink-600 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pulse to-volt font-display text-sm font-semibold text-white">
                A
              </div>
              <div>
                <p className="text-sm font-medium">Alexis</p>
                <p className="text-xs text-mist-500">Scorpio ♏ · online</p>
              </div>
            </div>

            {/* Her message */}
            <div className="mb-3 flex justify-start">
              <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-ink-700 px-4 py-2.5 text-sm text-mist-100">
                You barely text me back lol
              </div>
            </div>

            {/* Sygn analyzing */}
            <div className="mb-3 flex items-center gap-2 pl-1 text-xs text-mist-500">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-volt animate-typing" />
                <span className="h-1.5 w-1.5 rounded-full bg-volt animate-typing [animation-delay:0.15s]" />
                <span className="h-1.5 w-1.5 rounded-full bg-volt animate-typing [animation-delay:0.3s]" />
              </span>
              Sygn is decoding the vibe…
            </div>

            {/* Suggested reply */}
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md border border-volt/40 bg-volt/15 px-4 py-2.5 text-sm text-mist-100 shadow-glow-volt-sm">
                You caught me. I&rsquo;ve been moving too casual for somebody I
                actually like talking to.
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-ink-600 bg-ink-800 px-3.5 py-2.5 text-xs">
              <span className="text-mist-500">Confidence 91% · Risk Medium</span>
              <span className="font-medium text-volt-soft">You decide →</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
