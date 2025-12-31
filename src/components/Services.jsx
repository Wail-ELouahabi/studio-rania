const services = [
  {
    title: "تصوير الأعراس",
    desc: "لقطات سينمائية راقية مع تغطية كاملة لكل لحظات يومكم الخاص.",
    icon: WeddingIcon,
  },
  {
    title: "تصوير المناسبات",
    desc: "توثيق احترافي للحفلات، الخطوبة، التخرج والاجتماعات.",
    icon: EventIcon,
  },
  {
    title: "تصوير بورتريه",
    desc: "جلسات فردية وعائلية بإضاءة مدروسة ولمسة فنية أنيقة.",
    icon: PortraitIcon,
  },
  {
    title: "Videography & Editing",
    desc: "إنتاج ومونتاج فيديوهات احترافية، إعلانات وريلز قصيرة.",
    icon: VideoIcon,
  },
];

const perks = ["4K جودة", "ألوان سينمائية", "تسليم سريع"];

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-4 py-16">
      {/* Header */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-2 text-xs tracking-[0.25em] text-gold-500 uppercase">
          STUDIO RANIA
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Services
        </h2>
        <p className="mt-3 text-white/65 leading-relaxed">
          خدمات احترافية بجودة عالية ولمسة فخمة.
        </p>
        <div className="mx-auto mt-5 h-px w-24 bg-white/10" />
      </div>

      {/* Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((s) => (
          <article
            key={s.title}
            dir="rtl"
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7 backdrop-blur transition-all duration-300 hover:border-gold-500/40"
          >
            {/* subtle top line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

            {/* ✅ RIGHT SIDE (Premium + Icon) */}
            <div className="flex w-full justify-end">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-white/75">
                  Premium
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                  <s.icon />
                </div>
              </div>
            </div>

            {/* ✅ Center content */}
            <div className="mt-5 flex flex-col items-center text-center">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
                {s.title}
              </h3>

              <p className="mt-2 max-w-md text-sm md:text-[15px] leading-relaxed text-white/65">
                {s.desc}
              </p>

              <div className="my-5 h-px w-full bg-white/10" />

              <div className="flex flex-wrap justify-center gap-2">
                {perks.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs md:text-sm text-white/75"
                  >
                    <CheckIcon />
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* hover glow */}
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ICONS ---------------- */

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12l4 4L19 6"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WeddingIcon() {
  return (
    <IconBase path="M12 7a3 3 0 100 6 3 3 0 000-6zm0-5v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2" />
  );
}
function EventIcon() {
  return <IconBase path="M3 8h18M7 3v2m10-2v2M5 12h4m-4 4h6m2-4h4" />;
}
function PortraitIcon() {
  return <IconBase path="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0" />;
}
function VideoIcon() {
  return <IconBase path="M3 6h15v12H3zM18 10l4-2v8l-4-2" />;
}

function IconBase({ path }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
