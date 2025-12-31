import { useMemo, useState } from "react";

export default function Contact() {
  // ✅ phone ديال WhatsApp (بدون + فـ wa.me)
  const phone = "212701093353";
  const displayPhone = "+212 7 01 09 33 53";

  const instagramLink =
    "https://www.instagram.com/photography__rania15/?__d=1%2F%2F";
  const instagramName = "photography__rania15";

  const facebookName = "Rania anahnah";

  // ✅ Form state
  const [fullName, setFullName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Build WhatsApp message from inputs
  const whatsappText = useMemo(() => {
    const lines = [
      "سلام Studio Rania ✨",
      "بغيت نحجز موعد للتصوير ✅",
      "",
      `👤 الاسم: ${fullName || "-"}`,

      `📌 نوع المناسبة: ${eventType || "-"}`,
      `📝 الرسالة: ${message || "-"}`,
      "",
      "شكراً 🌸",
    ];
    return lines.join("\n");
  }, [fullName, clientPhone, eventType, message]);

  const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-6 md:grid-cols-2">
        {/* LEFT INFO */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-3xl font-semibold">
            <span className="text-gold-500">Contact</span>
          </h2>

          <p className="mt-3 text-white/70 leading-relaxed">
            مرحباً بكم عند المصورة{" "}
            <span className="font-semibold text-gold-500">Studio Rania</span> ✨
            <br />
            نوثق لحظاتكم بأناقة، جودة عالية وأثمنة مناسبة.
          </p>

          {/* SERVICES */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
            <p className="text-sm font-semibold text-white">خدماتنا</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>✔ تصوير الأعراس</li>
              <li>✔ تصوير المناسبات</li>
              <li>✔ جلسات تصوير خاصة</li>
            </ul>
          </div>

          {/* ✅ CONTACT LINKS (حيدنا WhatsApp line اللي فيها الرقم) */}
          <div className="mt-6 space-y-3 text-sm text-white/80">
            <a
              href={instagramLink}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              📸 Instagram :{" "}
              <span className="font-semibold text-gold-500">
                @{instagramName}
              </span>
            </a>

            <a
              href={`https://facebook.com/search/top?q=${encodeURIComponent(
                facebookName
              )}`}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              🔵 Facebook :{" "}
              <span className="font-semibold text-gold-500">
                {facebookName}
              </span>
            </a>

            {/* ✅ OPTIONAL: إذا بغيتي تبيّن الرقم غير كنص (بدون زر) */}
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/70">
              📞 الهاتف: <span className="text-gold-500 font-semibold">{displayPhone}</span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold text-white">احجز موعد</h3>
          <p className="mt-2 text-sm text-white/70">
            عبّي المعلومات وغادي يتوجد Message جاهز فـ WhatsApp.
          </p>

          <div className="mt-5 grid gap-3">
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-gold-500"
              placeholder="Full name"
            />
           
            <input
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-gold-500"
              placeholder="Event type"
            />
            <textarea
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-gold-500"
              placeholder="Message..."
            />

            {/* ✅ BUTTON ف البلاصة اللي بغيتي (كيصيفط info للواتساب) */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-green-500 px-6 py-3 text-center font-semibold text-white transition hover:bg-green-600"
            >
              {/* WhatsApp icon صغير */}
              <span className="inline-flex h-6 w-6 items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  className="h-5 w-5 fill-white"
                >
                  <path d="M19.11 17.44c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.15-1.33-.79-.7-1.32-1.57-1.48-1.83-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.93-.96 2.27 0 1.34.98 2.63 1.12 2.81.14.18 1.93 2.95 4.68 4.13.65.28 1.15.45 1.54.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
                  <path d="M16 3C9.38 3 4 8.38 4 15c0 2.64.86 5.07 2.31 7.05L4 29l7.16-2.25A11.9 11.9 0 0 0 16 27c6.62 0 12-5.38 12-12S22.62 3 16 3zm0 21.82c-2.01 0-3.87-.6-5.42-1.62l-.39-.25-4.24 1.33 1.38-4.13-.26-.42A9.8 9.8 0 0 1 6.18 15c0-5.42 4.4-9.82 9.82-9.82 5.42 0 9.82 4.4 9.82 9.82 0 5.42-4.4 9.82-9.82 9.82z" />
                </svg>
              </span>
              Send to WhatsApp
            </a>

            {/* ✅ Preview صغير (اختياري) */}
            <p className="text-xs text-white/45">
            
            </p>
          </div>

          <p className="mt-3 text-xs text-white/50">
            
          </p>
        </div>
      </div>
    </section>
  );
}
