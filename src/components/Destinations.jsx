import { useState, useRef, useEffect } from "react"
import { categories, destinations } from "../data/destinationsData"
import map from "../assets/images/map.jpg"

import img1 from "../assets/images/categories/1.jpg"
import img2 from "../assets/images/categories/2.jpg"
import img3 from "../assets/images/categories/3.jpg"
import img4 from "../assets/images/categories/4.jpg"
import img5 from "../assets/images/categories/5.jpg"
import img6 from "../assets/images/categories/6.jpg"

const categoryImages = {
  beaches:   img1,
  history:   img2,
  wildlife:  img3,
  lesser:    img4,
  adventure: img5,
  food:      img6,
}

export default function Destinations() {

  const [activeCategory, setActiveCategory] = useState(null)
  const sliderRef = useRef(null)

  const activeDestinations =
    categories.find(c => c.id === activeCategory)?.destinations || []

  /* ── Desktop order ── */
  const leftOrder  = ["beaches", "wildlife", "adventure"]
  const rightOrder = ["history", "lesser", "food"]
  const leftCategories  = leftOrder.map(id  => categories.find(c => c.id === id))
  const rightCategories = rightOrder.map(id => categories.find(c => c.id === id))

  /* ── Mobile slider order (matches original site) ── */
  const sliderOrder = ["history", "wildlife", "adventure", "lesser", "beaches", "food"]
  const sliderCategories = sliderOrder.map(id => categories.find(c => c.id === id))

  /* Auto-activate first slide on mount */
  useEffect(() => {
    setActiveCategory("history")
  }, [])

  /* Scroll to slide */
  const scrollToSlide = (index) => {
    if (!sliderRef.current) return
    const container = sliderRef.current
    container.scrollTo({ left: container.offsetWidth * index, behavior: "smooth" })
    setActiveCategory(sliderCategories[index].id)
  }

  /* Update active on swipe */
  const handleScroll = () => {
    if (!sliderRef.current) return
    const container = sliderRef.current
    const index = Math.round(container.scrollLeft / container.offsetWidth)
    if (sliderCategories[index]) setActiveCategory(sliderCategories[index].id)
  }

  return (
    <section className="py-28">

      {/* ── TOP ── */}
      <div className="text-center mb-24 px-4">
        <p className="text-sm text-gray-500 mb-3">
          Places, people, pleasures – all yours to discover.
        </p>
        <h2 className="text-4xl font-serif mb-2">Our Island</h2>
        <p className="text-xl text-gray-700 mb-5">Sri Lanka</p>
        <button className="text-[#a8a83a] font-medium hover:underline">
          View All Experiences →
        </button>
      </div>

      {/* ══════════════════════════════════════
          DESKTOP (md+) — UNCHANGED
      ══════════════════════════════════════ */}
      <div className="hidden md:grid max-w-7xl mx-auto grid-cols-3 items-center">

        {/* LEFT */}
        <div className="flex flex-col gap-20 items-end">
          {leftCategories.map(cat => {
            const active = activeCategory === cat.id
            return (
              <div
                key={cat.id}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center rounded-[45px] h-[85px] w-[300px] pl-16 cursor-pointer transition-all duration-500
                  ${active ? "bg-[#a8a83a] text-white shadow-lg scale-[1.02]" : "bg-gray-200"}`}
              >
                <h3 className="text-lg font-serif">{cat.title}</h3>
                <div className="absolute -left-14 w-[100px] h-[100px] rounded-full border-2 border-dashed border-pink-500 p-1 bg-white">
                  <img src={categoryImages[cat.id]} className="w-full h-full rounded-full object-cover" />
                </div>
              </div>
            )
          })}
        </div>

        {/* MAP — desktop */}
        <div className="relative w-[520px] mx-auto">
          <img src={map} alt="Sri Lanka" />
          {destinations.map((d, i) => {
            const active = activeDestinations.includes(d.name)
            return (
              <div key={i} className="absolute" style={{ top: d.y, left: d.x }}>
                <div className="relative flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full border-2 ${active ? "bg-pink-500 border-pink-500" : "bg-gray-300 border-gray-300"}`} />
                  {active && <span className="absolute w-6 h-6 rounded-full border-2 border-pink-400 animate-ping" />}
                </div>
                {active && (
                  <div className="absolute left-5 -top-2 bg-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                    {d.name}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-20 items-start">
          {rightCategories.map(cat => {
            const active = activeCategory === cat.id
            return (
              <div
                key={cat.id}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center justify-end rounded-[45px] h-[85px] w-[300px] pr-16 cursor-pointer transition-all duration-500
                  ${active ? "bg-[#a8a83a] text-white shadow-lg scale-[1.02]" : "bg-gray-200"}`}
              >
                <h3 className="text-lg font-serif">{cat.title}</h3>
                <div className="absolute -right-14 w-[100px] h-[100px] rounded-full border-2 border-dashed border-pink-500 p-1 bg-white">
                  <img src={categoryImages[cat.id]} className="w-full h-full rounded-full object-cover" />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════
          MOBILE (below md) — matches original site
      ══════════════════════════════════════ */}
      <div className="md:hidden flex flex-col">

        {/* MAP — full width, pins use % directly from data */}
        <div className="relative w-full overflow-hidden">
          <img src={map} className="w-full block" alt="Sri Lanka map" />

          {destinations.map((d, i) => {
            const active = activeDestinations.includes(d.name)
            return (
              <div
                key={i}
                className="absolute"
                style={{ top: d.y, left: d.x, transform: "translate(-50%, -50%)" }}
              >
                {/* Pin dot */}
                <div className="relative flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full border-2 ${
                    active ? "bg-pink-500 border-pink-500" : "bg-gray-400 border-gray-400"
                  }`} />
                  {active && (
                    <span className="absolute w-5 h-5 rounded-full border-2 border-pink-400 animate-ping" />
                  )}
                </div>

                {/* Label — only when active */}
                {active && (
                  <div className="absolute left-4 -top-3 bg-white px-2 py-0.5 rounded shadow-md text-[11px] font-medium whitespace-nowrap z-20 pointer-events-none">
                    {d.name}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* ── HORIZONTAL SLIDER ── */}
        <div className="mt-4">

          {/* Slider — one slide = full width, snap */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
          >
            {sliderCategories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <div
                  key={cat.id}
                  className="flex-shrink-0 w-full snap-center flex items-center px-4 py-3 cursor-pointer"
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {/* Circle image */}
                  <div className="flex-shrink-0 w-[88px] h-[88px] rounded-full border-[2.5px] border-dashed border-pink-400 p-[3px] bg-white shadow-sm">
                    <img
                      src={categoryImages[cat.id]}
                      className="w-full h-full rounded-full object-cover"
                      alt={cat.title}
                    />
                  </div>

                  {/* Name pill — extends to right edge */}
                  <div
                    className={`ml-3 flex-1 h-[60px] flex items-center px-6 rounded-r-full transition-colors duration-300
                      ${isActive ? "bg-[#a8a83a] text-white" : "bg-gray-100 text-gray-800"}`}
                  >
                    <h3 className="text-lg font-serif">{cat.title}</h3>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center items-center gap-2 mt-2 mb-1">
            {sliderCategories.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => scrollToSlide(idx)}
                className={`rounded-full transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "w-3 h-3 bg-[#a8a83a]"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}