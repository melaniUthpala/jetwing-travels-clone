import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Home page components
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

// Pages
import AboutUs from "./components/AboutUs";
import Leadership from "./components/Leadership";
import DestinationsPage from "./components/DestinationsPage";
import ContactUs from "./components/ContactUs";
import ToursPage from "./components/ToursPage";
import Experiences from "./components/Experiences";

// Tour detail pages
import CourtyardsVerandahs from "./components/CourtyardsVerandahs";
import CyclingTour from "./components/cycling-in-sri-lanka-tour";
import EverlastingSummerInLanka from "./components/EverlastingSummerPage";
import ExperientialEast from "./components/ExperientialEast";
import LoveSongsOfCeylon from "./components/LoveSongsOfCeylon";
import MeditationYoga from "./components/MeditationYoga"; // ← NEW



// ── Destination detail pages ──────────────────────────────────────
import AnuradhapuraPage from "./components/AnuradhapuraPage";
import ArugamBayPage    from "./components/arugam-bay";
import BentotaPage      from "./components/BentotaPage";
import ColomboPage      from "./components/ColomboPage";
import DambullaPage      from "./components/Dambullapage";
import EllaPage from "./components/EllaPage";
import GallePage from "./components/GallePage";
import HabaranaPage from "./components/HabaranaPage";
import HattonPage from "./components/HattonPage";
import HikkaduwaPage from "./components/Hikkaduwapage";

// Add more destination pages here as you build them:
// import BentotaPage       from "./components/BentotaPage";
// import ColomboPage       from "./components/ColomboPage";
// import DambullaPage      from "./components/DambullaPage";
// import EllaPage          from "./components/EllaPage";
// import GallePage         from "./components/GallePage";
// import KandyPage         from "./components/KandyPage";
// import MirissaPage       from "./components/MirissaPage";
// import NuwaraEliyaPage   from "./components/NuwaraEliyaPage";
// import SigiriyaPage      from "./components/SigiriyaPage";
// import YalaPage          from "./components/YalaPage";

// Home page — all sections
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Journeys />
      <Destinations />
      <Destination />
      <Tours />
      <Hotels />
      <Promotions />
      <Blog />
      <Testimonials />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="font-raleway w-full min-h-screen overflow-x-hidden">
        <Header />
        <Routes>
          {/* ── Home ── */}
          <Route path="/"                                    element={<HomePage />} />

          {/* ── About ── */}
          <Route path="/about-us"                            element={<AboutUs />} />
          <Route path="/about-us/leadership"                 element={<Leadership />} />

          {/* ── Destinations list ── */}
          <Route path="/destinations"                        element={<DestinationsPage />} />

          {/* ── Individual destination pages ── */}
          <Route path="/destinations/anuradhapura"           element={<AnuradhapuraPage />} />
          <Route path="/destinations/arugam-bay"             element={<ArugamBayPage />} />
          <Route path="/destinations/bentota"                element={<BentotaPage />} />
          <Route path="/destinations/colombo"                element={<ColomboPage />} />
          <Route path="/destinations/dambulla"               element={<DambullaPage />} />
          <Route path="/destinations/ella"                   element={<EllaPage />} />
          <Route path="/destinations/galle"                  element={<GallePage />} />
          <Route path="/destinations/habarana"               element={<HabaranaPage />} />
          <Route path="/destinations/hatton"                 element={<HattonPage />} />
          <Route path="/destinations/hikkaduwa"             element={<HikkaduwaPage />} />

          {/* Uncomment as you add more pages:
        
        <Route path="/destinations/ella"                   element={<EllaPage />} />
          <Route path="/destinations/galle"                  element={<GallePage />} />
          <Route path="/destinations/kandy"                  element={<KandyPage />} />
          <Route path="/destinations/mirissa"                element={<MirissaPage />} />
          <Route path="/destinations/nuwara-eliya"           element={<NuwaraEliyaPage />} />
          <Route path="/destinations/sigiriya"               element={<SigiriyaPage />} />
          <Route path="/destinations/yala"                   element={<YalaPage />} />
          */}

          {/* ── Tours ── */}
          <Route path="/tours"                               element={<ToursPage />} />

          {/* ── Tour detail pages ── */}
          <Route path="/tour/courtyards-verandahs"           element={<CourtyardsVerandahs />} />
          <Route path="/tour/cycling-in-sri-lanka" element={<CyclingTour />} />
          <Route path="/tour/everlasting-summer-in-lanka"    element={<EverlastingSummerInLanka />} />
          <Route path="/tour/experiential-east"              element={<ExperientialEast />} />
          <Route path="/tour/love-songs-of-ceylon"           element={<LoveSongsOfCeylon />} /> 
          <Route path="/tour/meditation-yoga"                element={<MeditationYoga />} />    {/* ← NEW */}

          {/* ── Other pages ── */}
          <Route path="/experiences"                         element={<Experiences />} />
          <Route path="/contact-us"                          element={<ContactUs />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;