import HeroRightCard from "./HeroRightCard";

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 md:pt-14 md:pb-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.15),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_50%)]" />

      <div className="grid min-h-[70vh] items-center gap-10 md:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs md:text-sm text-white/80 backdrop-blur">
            ✨ Premium Photo & Video • Studio Rania
          </span>

          {/* Title */}
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-[1.12] tracking-tight">
            خَلِّي اللّحظة
            <br />
            <span className="text-gold-500">تَبقى معاك مدى الحياة</span>
          </h1>

          {/* ✅ TEXT – 3 CONTROLLED LINES */}
          <div className="mt-5 flex flex-col items-center gap-2 text-white/70">
            {/* Line 1 – long */}
            <p className="text-[15px] md:text-lg leading-8 max-w-2xl">
              كنقدّمو تصوير احترافي للأعراس، المناسبات، الحفلات والجلسات الخاصة،
            </p>

            {/* Line 2 – shorter */}
            <p className="text-[15px] md:text-lg leading-8 max-w-xl">
              بأسلوب أنيق، جودة عالية وبأثمنة
            </p>

            {/* Line 3 – very short */}
            <p className="text-[15px] md:text-lg leading-8 max-w-[220px]">
              مناسبة للجميع.
            </p>
          </div>

          {/* Button – centered */}
          <div className="mt-8 flex w-full justify-center">
            <a
              href="https://wa.me/212701093353"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/15 bg-white/5 px-7 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              تواصل معنا
            </a>
          </div>

          {/* Features */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-white/80">
            <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              📍 Morocco
            </span>
            <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              ⚡ Fast Delivery
            </span>
            <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              ⭐ High Quality
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <HeroRightCard />
      </div>
    </section>
  );
}
