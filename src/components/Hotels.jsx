import React from "react";
import { hotels } from "../data/hotelsData";

const Hotels = () => {
  return (
    <section id="hotels" className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-subtitle mb-3">Accommodations of choice</p>
          <h2 className="section-title mb-2">Luxurious stays along the way</h2>
          <p className="text-gray-500 font-raleway text-sm tracking-wide">Where restful pleasures await</p>
        </div>

        {/* Hotels grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="img-zoom rounded-lg overflow-hidden mb-3 shadow-md">
                <img src={hotel.image} alt={hotel.name} className="w-full h-52 object-cover" />
              </div>
              <h3 className="font-playfair font-semibold text-jetGray text-lg group-hover:text-jetPrimary transition">
                {hotel.name}
              </h3>
              <p className="text-jetPrimary text-sm font-raleway">{hotel.location}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="btn-primary">View More Hotels</a>
        </div>
      </div>
    </section>
  );
};

export default Hotels;
