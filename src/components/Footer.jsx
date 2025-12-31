export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between">

        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} Studio Rania. All rights reserved.
        </p>

        <a
          href="https://www.lynix.digital/"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm transition"
        >
          <span className="text-white/50">
            Designed &amp; Built by
          </span>

          <span
            className="
              font-semibold
              bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500
              bg-clip-text text-transparent
              underline underline-offset-4 decoration-cyan-400/40
              transition-all duration-300
              group-hover:from-cyan-300
              group-hover:to-violet-400
              group-hover:decoration-cyan-300
              group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]
            "
          >
            Lynix.Digital
          </span>

          <span className="opacity-70 transition group-hover:scale-110">✨</span>
        </a>

      </div>
    </footer>
  );
}
