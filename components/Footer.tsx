export default function Footer() {
  return (
    <footer className="border-t border-ink-600 px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <p className="font-display text-lg font-semibold tracking-tight">
          Sygn Language
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-mist-500">
          Sygn Language is for entertainment and communication support. Zodiac
          features are for personalization and fun. You choose what to send.
        </p>
        <p className="text-xs text-mist-500">
          © {new Date().getFullYear()} Sygn Language
        </p>
      </div>
    </footer>
  );
}
