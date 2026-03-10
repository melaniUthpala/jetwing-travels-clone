import React from "react";
import { tours } from "../data/toursData";

const Tours = () => {
  return (
    <section id="tours" className="py-20 px-6 md:px-12 bg-jetLight">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-subtitle mb-3">Your voyage of discovery begins here. Say yes.</p>
          <h2 className="section-title mb-2">Discover paradise, the Jetwing way</h2>
          <p className="text-gray-500 font-raleway text-sm tracking-wide">Your journey: your plan.</p>
        </div>

        {/* Tours grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tours.map((tour, i) => (
            <article key={i} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="img-zoom h-56">
                <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-jetLight text-jetPrimary text-xs font-raleway font-semibold px-2 py-1 rounded">
                    {tour.duration}
                  </span>
                  <span className="text-gray-400 text-xs font-raleway">{tour.type}</span>
                </div>
                <h3 className="font-playfair font-semibold text-xl text-jetGray mb-1">{tour.title}</h3>
                <p className="text-jetPrimary text-xs font-raleway tracking-wide mb-3">{tour.tagline}</p>
                <p className="text-gray-500 text-sm font-raleway leading-relaxed line-clamp-3">{tour.description}</p>
                <a href="#" className="inline-block mt-4 text-jetPrimary font-raleway font-semibold text-sm hover:underline">
                  View More →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="btn-primary">View All Tours</a>
        </div>
      </div>
    </section>
  );
};

export default Tours;
