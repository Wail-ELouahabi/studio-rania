import { useState } from "react";
import logo from "../assets/logo.png";

const links = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Studio Rania"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="leading-tight">
            <p className="text-sm text-white/70">Photography & Videography</p>
            <p className="text-lg font-semibold tracking-wide text-white">
              Studio Rania
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white transition"
            >
              {l.label}
            </a>
          ))}

          {/* ✅ Book Now WHITE */}
          <a
            href="#contact"
            className="rounded-xl border border-white/20 bg-white px-4 py-2 font-semibold text-black hover:bg-white/90 transition"
          >
            Book Now
          </a>
        </nav>

        <button
          className="md:hidden rounded-xl border border-white/15 px-3 py-2 text-white/90"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/60">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/85 hover:text-white transition"
              >
                {l.label}
              </a>
            ))}

            {/* ✅ Book Now WHITE mobile */}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-white/20 bg-white px-4 py-2 text-center font-semibold text-black hover:bg-white/90 transition"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
