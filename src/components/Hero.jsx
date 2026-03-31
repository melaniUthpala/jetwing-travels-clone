import { useState, useEffect, useRef } from "react";
import { FaWhatsapp, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoChatbubble } from "react-icons/io5";
import { Link } from "react-router-dom";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";

const slides = [
  {
    image: hero1,
    title: "Where Dreams Take Flight",
    subtitle: "Your Home, Your Journey, Your Hospitality Haven",
    location: "Sigiriya, Sri Lanka",
    description:
      "A mystical ancient rock fortress adorned with mesmerizing frescoes, lush gardens and unparalleled panoramas.",
    // Girl sits slightly left-of-center in the image
    objectPosition: "35% center",
  },
  {
    image: hero2,
    title: "Embark on Your Odyssey",
    subtitle: "Your Home of Wanderlust",
    location: "Weligama, Sri Lanka",
    description:
      "Cradles golden shores where vibrant surfers dance with the waves.",
    objectPosition: "center center",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade]       = useState(true);
  const autoRef               = useRef(null);

  // Touch/swipe support
  const touchStartX = useRef(null);

  const goTo = (index) => {
    setFade(false);
    setTimeout(() => {
      setCurrent(index);
      setFade(true);
    }, 250);
  };

  const nextSlide = () => goTo(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => goTo(current === 0 ? slides.length - 1 : current - 1);

  // No auto-advance — manual touch/click/swipe only

  // Touch handlers for swipe / tap to advance on mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) < 10) {
      // Tap (no swipe) → advance slide
      nextSlide();
    } else if (diff > 40) {
      // Swipe left → next
      nextSlide();
    } else if (diff < -40) {
      // Swipe right → prev
      prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="relative w-full overflow-hidden text-white select-none"
      style={{ height: "100svh" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── BACKGROUND IMAGE ── */}
      <img
        key={current}
        src={slides[current].image}
        alt={slides[current].location}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
        style={{
          objectPosition: slides[current].objectPosition || "center center",
        }}
      />

      {/* ── DARK OVERLAY ── */}
      <div className="absolute inset-0 bg-black/40" />

      {/* ── CENTER TITLE ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <h1
          className="font-serif font-light leading-tight"
          style={{ fontSize: "clamp(2.4rem, 10vw, 6rem)" }}
        >
          {slides[current].title}
        </h1>
        <div className="w-24 h-px bg-white/50 my-4" />
        <p className="text-base md:text-xl font-light tracking-wide opacity-90">
          {slides[current].subtitle}
        </p>
      </div>

      {/* ── BOTTOM CONTENT ROW ──
           Mobile:  location top-left, button bottom-left below it
           Desktop: location bottom-left, button bottom-right (same row)
      ── */}

      {/* Location + description — sits clearly above the button on mobile */}
      <div className="absolute left-5 md:left-16 bottom-32 md:bottom-20 max-w-[60%] md:max-w-sm">
        <h3 className="font-bold text-sm md:text-lg leading-snug">
          {slides[current].location}
        </h3>
        <p className="text-xs md:text-sm mt-1.5 text-white/80 leading-relaxed">
          {slides[current].description}
        </p>
      </div>

      {/* See more destinations — bottom, clear of location text */}
      <div className="absolute left-5 right-5 md:left-auto md:right-16 bottom-16 md:bottom-20 flex md:justify-end">
        <Link
          to="/destinations"
          className="border border-white/80 px-5 md:px-8 py-2.5 md:py-3 text-white text-xs tracking-[0.2em] uppercase hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-all duration-300 whitespace-nowrap inline-block pointer-events-auto"
        >
          See more destinations ▶
        </Link>
      </div>

      {/* ── DOT INDICATORS ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 pointer-events-auto ${
              i === current
                ? "w-3 h-3 bg-[#c8b44a]"
                : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* ── DESKTOP ONLY ARROWS (hidden on mobile) ── */}
      <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col gap-4">
        <button
          onClick={prevSlide}
          className="border border-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition pointer-events-auto"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={nextSlide}
          className="border border-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition pointer-events-auto"
        >
          <FaArrowRight />
        </button>
      </div>

      {/* ── WHATSAPP FAB ── */}
      <a
        href="https://wa.me/94777265746"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 md:bottom-[88px] right-4 md:right-6 bg-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition z-40 pointer-events-auto"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </a>

      {/* ── CHAT FAB — desktop only (original site shows only WhatsApp on mobile) ── */}
      <button className="hidden md:flex fixed bottom-6 right-4 md:right-6 bg-green-600 w-14 h-14 rounded-full items-center justify-center shadow-lg hover:scale-110 transition z-40 pointer-events-auto">
        <IoChatbubble className="text-white text-2xl" />
      </button>
    </section>
  );
}