import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { journeys } from "../data/journeysData";

// ── JetwingDot icon ──
function JetwingDot() {
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 15 13"
      fill="none"
      style={{ flexShrink: 0, display: "inline-block", verticalAlign: "middle" }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z"
        fill="#FCB900"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.83692 5.44041C10.6498 5.83187 13.6739 7.65865 13.6739 9.61591C13.6739 11.5732 10.5183 13.0085 6.83692 12.7475C3.02402 12.3561 0 10.5293 0 8.57204C0 6.61477 3.02402 5.17944 6.83692 5.44041Z"
        fill="#E30079"
      />
    </svg>
  );
}

export default function Journeys() {
  const total = journeys.length;

  const [start,    setStart]    = useState(0);
  const [selected, setSelected] = useState(0);

  const next = () => setStart((p) => (p + 1) % total);
  const prev = () => setStart((p) => (p - 1 + total) % total);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => setStart((p) => (p + 1) % total), 4000);
    return () => clearInterval(t);
  }, [total]);

  // When start changes, update selected to follow
  useEffect(() => {
    setSelected(start % total);
  }, [start, total]);

  // Mobile: show 1 circle centered
  // Desktop: show 5 circles
  const mobileItem = journeys[start % total];

  const desktopVisible = 5;
  const desktopItems = Array.from({ length: desktopVisible }).map((_, i) => {
    const idx = (start + i) % total;
    return { ...journeys[idx], realIndex: idx };
  });

  return (
    <section className="py-16 md:py-20 bg-[#f5f2eb]">

      {/* ── HEADER TEXT ── */}
      <div className="text-center mb-10 md:mb-16 px-4">
        <div className="flex justify-center mb-2">
          <JetwingDot />
        </div>
        <p className="text-xs tracking-widest text-gray-500 uppercase mb-2">
          The paths are many - you choose.
        </p>
        <h2 className="font-serif mt-2 leading-tight text-gray-900"
            style={{ fontSize: "clamp(1.8rem, 6vw, 3.2rem)" }}>
          What's your journey?
        </h2>
        <p className="text-gray-500 text-base md:text-lg mt-1">
          Your adventure. Your way.
        </p>
      </div>

      {/* ══════════════════════════════════════
          MOBILE: single circle + arrows
      ══════════════════════════════════════ */}
      <div className="md:hidden flex items-center justify-center gap-6 px-4 mb-8">

        {/* Left arrow */}
        <button
          onClick={prev}
          className="w-12 h-12 flex-shrink-0 border border-gray-400 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition"
        >
          ◄
        </button>

        {/* Single circle */}
        <div
          className="text-center cursor-pointer"
          onClick={() => setSelected(start % total)}
        >
          <div className="border-2 border-dashed border-[#c6b44a] p-1 rounded-full mx-auto"
               style={{ width: "fit-content" }}>
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-pink-500 shadow-xl">
              <img
                src={mobileItem.image}
                alt={mobileItem.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <h3 className="mt-4 font-serif text-2xl font-semibold text-gray-900">
            {mobileItem.title}
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            {mobileItem.subtitle}
          </p>
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          className="w-12 h-12 flex-shrink-0 bg-[#c6b44a] text-white flex items-center justify-center hover:opacity-90 transition"
        >
          ►
        </button>

      </div>

      {/* ══════════════════════════════════════
          DESKTOP: 5 circles row
      ══════════════════════════════════════ */}
      <div className="hidden md:flex items-center justify-center gap-10 relative px-4">

        <button
          onClick={prev}
          className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#c6b44a] flex items-center justify-center text-[#c6b44a] hover:bg-[#c6b44a] hover:text-white transition"
        >
          ←
        </button>

        <div className="flex gap-16">
          {desktopItems.map((item, i) => {
            const idx = item.realIndex;
            return (
              <div
                key={idx}
                onClick={() => setSelected(idx)}
                className="text-center cursor-pointer group"
              >
                <div className="border-2 border-dashed border-[#c6b44a] p-1 rounded-full transition">
                  <div className={`w-24 h-24 rounded-full overflow-hidden border-2 transition-all duration-500
                    group-hover:shadow-lg group-hover:scale-105
                    ${selected === idx ? "border-pink-500 scale-110 shadow-xl" : "border-transparent"}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                <h3 className="mt-4 font-semibold text-lg transition group-hover:text-black">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.subtitle}</p>
              </div>
            );
          })}
        </div>

        <button
          onClick={next}
          className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#c6b44a] text-white flex items-center justify-center hover:scale-110 transition"
        >
          →
        </button>

      </div>

      {/* ── HERO IMAGE SECTION ── */}
      <div className="mt-10 md:mt-20 relative overflow-hidden"
           style={{ height: "clamp(320px, 55vw, 420px)" }}>

        <img
          key={selected}
          src={journeys[selected].hero}
          alt={journeys[selected].title}
          className="absolute w-full h-full object-cover transition-all duration-700"
          style={{ transform: "scale(1.05)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Text + button */}
        <div className="absolute bottom-8 md:bottom-16 left-5 md:left-20 right-5 md:right-auto text-white">
          <h3 className="font-serif drop-shadow-lg leading-tight"
              style={{ fontSize: "clamp(2rem, 8vw, 4rem)" }}>
            {journeys[selected].title}
          </h3>

          <Link
            to="/tours"
            className="mt-4 md:mt-6 inline-flex items-center gap-2 text-[#c6b44a] font-semibold text-sm md:text-base tracking-wider hover:text-white transition-colors"
          >
            View more Tours ▶
          </Link>
        </div>

      </div>

    </section>
  );
}