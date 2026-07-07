const PITFALLS = [
  {
    label: "Dry",
    body: 'When "lol" or "wyd" is not enough, Sygn helps you keep the conversation alive.',
  },
  {
    label: "Desperate",
    body: "Triple-texting and over-availability kill attraction. Sygn keeps your energy interested, not needy.",
  },
  {
    label: "Defensive",
    body: "When she calls something out, explaining yourself for three paragraphs makes it worse. Sygn helps you own it cleanly.",
  },
  {
    label: "Corny",
    body: "No recycled pickup lines, no cringe. Every reply sounds like something a real person would actually send.",
  },
  {
    label: "Too intense",
    body: "Coming in too strong too early is a fast way to get left on read. Sygn matches the temperature of the conversation.",
  },
  {
    label: "Too late",
    body: "Stared at her message for two hours with nothing? Get three solid options in seconds and reply while it still matters.",
  },
];

export default function BuiltForGuys() {
  return (
    <section className="bg-ink-900/50 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Built for guys who don&rsquo;t want to sound…
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PITFALLS.map((pitfall) => (
            <div
              key={pitfall.label}
              className="group rounded-2xl border border-ink-600 bg-ink-800/80 p-6 transition-all duration-200 hover:border-ember/40 hover:shadow-glow-ember"
            >
              <h3 className="font-display text-xl font-semibold text-mist-100">
                <span className="mr-2 text-ember" aria-hidden="true">✕</span>
                {pitfall.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mist-300">
                {pitfall.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
