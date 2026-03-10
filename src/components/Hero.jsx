import { useState, useEffect, useRef } from "react";
import { FaWhatsapp, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoChatbubble } from "react-icons/io5";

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
  },
  {
    image: hero2,
    title: "Embark on Your Odyssey",
    subtitle: "Your Home of Wanderlust",
    location: "Weligama, Sri Lanka",
    description:
      "Cradles golden shores where vibrant surfers dance with the waves.",
  },
];

export default function Hero() {

  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const slideRef = useRef(null);

  const nextSlide = () => {

    setFade(false);

    setTimeout(() => {

      if (current === slides.length - 1) {
        setCurrent(0);
      } else {
        setCurrent(current + 1);
      }

      setFade(true);

    }, 200);

  };

  const prevSlide = () => {

    setFade(false);

    setTimeout(() => {

      if (current === 0) {
        setCurrent(slides.length - 1);
      } else {
        setCurrent(current - 1);
      }

      setFade(true);

    }, 200);

  };

  return (
    <section className="relative h-screen w-full text-white overflow-hidden">

      {/* IMAGE */}
      <img
        src={slides[current].image}
        alt="Hero"
        className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* CENTER TEXT */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-5xl md:text-7xl font-serif font-light">
          {slides[current].title}
        </h1>

        <p className="mt-4 text-lg md:text-2xl">
          {slides[current].subtitle}
        </p>

      </div>

      {/* LOCATION TEXT */}
      <div className="absolute bottom-20 left-10 md:left-24 max-w-sm">

        <h3 className="font-semibold text-lg">
          {slides[current].location}
        </h3>

        <p className="text-sm mt-2 text-white/80">
          {slides[current].description}
        </p>

      </div>

      {/* BUTTON */}
      <div className="absolute bottom-20 right-10 md:right-24">

        <button className="border border-white px-10 py-3 text-xs tracking-[0.3em] uppercase transition-all duration-300 hover:bg-yellow-300 hover:text-black">
          See more destinations
        </button>

      </div>

      {/* SLIDER ARROWS */}
      <div className="absolute right-10 top-1/2 flex flex-col gap-6">

        <button
          onClick={prevSlide}
          className="border border-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition"
        >
          <FaArrowLeft />
        </button>

        <button
          onClick={nextSlide}
          className="border border-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition"
        >
          <FaArrowRight />
        </button>

      </div>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/94777265746"
        className="fixed bottom-20 right-6 bg-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </a>

      {/* CHAT BUTTON */}
      <button className="fixed bottom-6 right-6 bg-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition">
        <IoChatbubble className="text-white text-2xl" />
      </button>

    </section>
  );
}