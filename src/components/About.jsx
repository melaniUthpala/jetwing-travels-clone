import React from "react";
import welcome from "../assets/images/welcome.jpg";

const stats = [
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Almost-40-Years-In-Business-80x80-1.png",
    text: "Over 50 Years In Business",
  },
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Hotels-Across-v1-80x80-1.png",
    text: "Our Own Hotels Across The Island",
  },
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Specialist-Teams-v1-80x80-1.png",
    text: "Specialist Teams",
  },
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Best-Guides-v1-80x80-1.png",
    text: "Best Guides",
  },
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Sustainability-80x80-2.png",
    text: "Sustainability",
  },
  {
    icon: "https://jetwingtravels.com/wp-content/uploads/2023/11/Vehicles-v1-80x80-1.png",
    text: "Our Own Fleet of Vehicles",
  },
];

export default function About() {
  return (
    <section className="bg-[#f7f7f7] pt-24">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">

        {/* LEFT CONTENT */}
        <div className="px-6">

          <p className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
            Welcome to Jetwing Travels
          </p>

          <h2 className="text-5xl font-serif text-gray-800 leading-tight mb-6">
            The Home of Sri Lankan Hospitality
          </h2>

          <a className="text-[#b59b3a] font-medium inline-flex items-center gap-2 mb-6">
            Learn More About us ▶
          </a>

          <p className="text-gray-600 mb-6">
            Paradise. Where else do you find perfect beaches, ancient history,
            vibrant culture, exotic cuisine and exciting wilderness in one tiny
            island? Come, let’s explore Sri Lanka.
          </p>

          <ul className="space-y-4 text-gray-700 mb-12">

            <li className="flex gap-3">
              <span className="text-pink-500">•</span>
              With over 4 decades of experience, we know our island home; its every nook and corner.
            </li>

            <li className="flex gap-3">
              <span className="text-pink-500">•</span>
              A leading Destination Management Company in Sri Lanka, our service is legendary and our standards are exceptional.
            </li>

          </ul>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-10">

            {stats.map((item, index) => (
              <div key={index} className="text-center">

                <img
                  src={item.icon}
                  className="w-12 mx-auto mb-3 opacity-70"
                />

                <p className="text-sm text-gray-700 leading-snug">
                  {item.text}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">

          <img
            src={welcome}
            alt="welcome"
            className="w-full h-[720px] object-cover"
          />

        </div>

      </div>

    </section>
  );
}