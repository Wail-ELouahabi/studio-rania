import coupleShoot from "../assets/portfolio/couple-shoot.jpg";
import wedding1 from "../assets/portfolio/wedding-1.jpg";
import wedding2 from "../assets/portfolio/wedding-2.jpg";
import event1 from "../assets/portfolio/event-1.jpg";
import portrait1 from "../assets/portfolio/portrait-1.jpg";

export default function Portfolio() {
  const images = [
    coupleShoot,
    wedding1,
    wedding2,
    event1,
    portrait1,
  ];

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-4 py-14">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold">
        <span className="text-gold-500">Portfolio</span>
      </h2>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map((img, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          >
            <img
              src={img}
              alt={`Studio Rania work ${index + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ))}
      </div>

      {/* Note */}
      <p className="mt-4 text-center text-xs text-white/50">
        (جميع الصور حقيقية من أعمال Studio Rania)
      </p>
    </section>
  );
}
