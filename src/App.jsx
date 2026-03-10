import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Journeys from "./components/Journeys";
import Destinations from "./components/Destinations";
import Destination from "./components/Destination";
import Tours from "./components/Tours";
import Hotels from "./components/Hotels";
import Promotions from "./components/Promotions";
import Blog from "./components/Blog";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-raleway">
      <Header />
      <Hero />
      <About />
      <Journeys />
      <Destinations />
      <Destination/>
      <Tours />
      <Hotels />
      <Promotions />
      <Blog />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
