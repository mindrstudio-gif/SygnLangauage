const PRINCIPLES = [
  {
    title: "Better replies make people feel heard",
    body: "The strongest texts show you actually read her message. Sygn builds every reply around active listening, so she feels understood — not managed.",
  },
  {
    title: "Acknowledge emotion without getting defensive",
    body: "When a message has an edge to it, the instinct is to explain yourself. Good texting validates the feeling first, then moves forward.",
  },
  {
    title: "Confident replies skip the overexplaining",
    body: "Long paragraphs read as nervous. Sygn keeps replies short, clear, and intentional — the way confident people actually text.",
  },
  {
    title: "Zodiac adds flavor, not fortune-telling",
    body: "Signs shape the tone and personality of each reply. It's a fun layer on top of the real logic — communication psychology does the heavy lifting.",
  },
  {
    title: "You always choose what to send",
    body: "Sygn suggests, you decide. Nothing gets sent automatically, and every reply comes with a respect check so you know it's clean.",
  },
];

export default function WhyItWorks() {
  return (
    <section className="px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Why it works
        </h2>
        <p className="mt-3 max-w-xl text-mist-300">
          No games, no scripts, no manipulation. Just the fundamentals of good
          communication, tuned for texting.
        </p>

        <div className="mt-10 space-y-4">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-ink-600 bg-ink-800/60 p-6 transition-colors duration-200 hover:border-volt/30"
            >
              <h3 className="font-display text-lg font-semibold text-mist-100">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
