import logo from "../assets/logo.png";

import wedding1 from "../assets/portfolio/wedding-1.jpg";
import wedding2 from "../assets/portfolio/wedding-2.jpg";
import coupleShoot from "../assets/portfolio/couple-shoot.jpg";

// ✅ Import video (خاص يكون موجود: src/assets/portfolio/V1.mp4)
import reelVideo from "../assets/portfolio/V1.mp4";

export default function HeroRightCard() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold-500/10 blur-2xl" />

      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
        {/* Header */}
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt="Studio Rania"
            className="h-14 w-14 rounded-2xl object-cover"
          />
          <div>
            <p className="text-xl font-bold">
              <span className="text-gold-500">Studio</span> Rania
            </p>
            <p className="text-white/70 text-sm">
              Photographer • Videographer • Editing
            </p>
          </div>
        </div>

        {/* ✅ VIDEO HERE (هاد البلاصة اللي كتشير ليها) */}
        <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 bg-black/30">
          <video
            src={reelVideo}
            className="w-full aspect-[16/10] object-cover"
            controls
            muted
            playsInline
            preload="metadata"
          />
        </div>

        {/* CTA */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Featured Reel</p>
            <p className="text-xs text-white/70">Wedding • Event • Portrait</p>
          </div>

          {/* ✅ WhatsApp direct */}
          <a
            href="https://wa.me/212701093353"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90 transition"
          >
            WhatsApp
          </a>
        </div>

        {/* Highlights */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[wedding1, wedding2, coupleShoot].map((img, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black/30"
            >
              <img
                src={img}
                alt={`highlight ${i}`}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-white/55">
          ✨ Reel حقيقي + لقطات مختارة • Studio Rania
        </p>
      </div>
    </div>
  );
}
