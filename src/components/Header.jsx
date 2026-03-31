import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaHome, FaPhone } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link, useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { label: "HOME",         href: "/" },
  { label: "ABOUT US",     href: "/about-us" },
  { label: "DESTINATIONS", href: "/destinations" },
  { label: "EXPERIENCES",  href: "/experiences" },
  { label: "TOURS",        href: "/tours" },
  { label: "CONTACT US",   href: "/contact-us" },
];

const sideMenu = [
  { label: "DESTINATIONS",   href: "/destinations" },
  { label: "TOURS",          href: "/tours"        },
  { label: "CONTACT US",     href: "/contact-us"   },
  { label: "HOTELS",         href: "#"             },
  { label: "SUSTAINABILITY",  href: "#"            },
  { label: "OFFERS",         href: "#"             },
  { label: "EXPERIENCES",    href: "/experiences"  },
  { label: "GALLERY",        href: "#"             },
  { label: "BLOG",           href: "#"             },
  { label: "PLAN YOUR TRIP", href: "#"             },
  { label: "FAQ",            href: "#"             },
];

const Header = () => {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aboutOpen,  setAboutOpen]  = useState(false);
  const [videoOpen,  setVideoOpen]  = useState(false);
  const closeTimer = useRef(null);
  const navigate   = useNavigate();
  const location   = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    fn(); // run once on mount
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setAboutOpen(false);
  }, [location.pathname]);

  const hoverIn  = () => { clearTimeout(closeTimer.current); setAboutOpen(true); };
  const hoverOut = () => { closeTimer.current = setTimeout(() => setAboutOpen(false), 200); };
  const isActive = (href) => location.pathname === href;

  // Text & icon color: white on transparent (hero), dark on white (scrolled)
  const textColor   = scrolled ? "text-gray-800" : "text-white";
  const activeColor = "text-[#9fce32]";

  return (
    <>
      {/* ══ FIXED HEADER ══════════════════════════════════════════════════ */}
      <header className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}>

        {/* TOP BAR — Email / Call Us / Video Chat */}
        <div className={`hidden md:flex justify-end items-center gap-6 px-10 py-2 text-xs transition-all duration-500 ${
          scrolled ? "bg-gray-50 text-gray-600 border-b border-gray-100" : "bg-black/20 text-white"
        }`}>
          <span className="opacity-80">Email:</span>
          <a href="mailto:inquiries@jetwingtravels.com"
            className="hover:text-[#9fce32] transition-colors no-underline">
            inquiries@jetwingtravels.com
          </a>
          <span className="opacity-40">|</span>
          <a href="tel:+94777265746"
            className="flex items-center gap-1.5 hover:text-[#9fce32] transition-colors no-underline">
            <FaPhone size={11} /> Call Us
          </a>
          <button
            onClick={() => setVideoOpen(true)}
            className="bg-[#e30079] hover:bg-[#c50067] text-white text-xs px-3 py-1 flex items-center gap-1.5 transition-colors border-none cursor-pointer">
            📹 Video Chat
          </button>
        </div>

        {/* MAIN NAVBAR */}
        <div className="flex items-center justify-between px-6 md:px-10 py-4">

          {/* Logo */}
          <img
            src="https://jetwingtravels.com/wp-content/uploads/2023/03/main-logo.png"
            alt="Jetwing Travels"
            className="h-9 md:h-12 cursor-pointer object-contain"
            style={{ filter: scrolled ? "none" : "brightness(0) invert(1)" }}
            onClick={() => navigate("/")}
          />

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-10">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              if (item.label === "ABOUT US") {
                return (
                  <div key="ABOUT US" className="relative"
                    onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                    <Link to="/about-us"
                      className={`text-sm font-semibold tracking-wide transition-colors no-underline ${
                        active ? activeColor : textColor
                      } hover:text-[#9fce32]`}>
                      ABOUT US +
                    </Link>
                    {aboutOpen && (
                      <div
                        className="absolute top-8 left-0 bg-[#251f26ee] backdrop-blur-sm text-white w-52 shadow-xl z-60"
                        onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                        <Link to="/about-us/leadership"
                          className="block px-5 py-3 text-xs font-bold tracking-widest hover:text-[#9fce32] border-b border-white/10 transition-colors no-underline"
                          onClick={() => setAboutOpen(false)}>
                          LEADERSHIP
                        </Link>
                        <Link to="/about-us"
                          className="block px-5 py-3 text-xs font-bold tracking-widest hover:text-[#9fce32] transition-colors no-underline"
                          onClick={() => setAboutOpen(false)}>
                          VISION AND MISSION
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link key={item.label} to={item.href}
                  className={`text-sm font-semibold tracking-wide transition-colors no-underline ${
                    active ? activeColor : textColor
                  } hover:text-[#9fce32]`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right icons */}
          <div className={`flex items-center gap-2 md:gap-3 ${textColor}`}>
            {/* Home */}
            <Link to="/"
              className={`w-8 h-8 md:w-9 md:h-9 flex items-center justify-center border rounded-full transition-colors no-underline ${
                scrolled ? "border-gray-300 text-gray-700 hover:border-[#adab3f] hover:text-[#adab3f]"
                         : "border-white/70 text-white hover:border-[#adab3f] hover:text-[#adab3f]"
              }`}>
              <FaHome size={13} />
            </Link>
            {/* Search */}
            <button
              onClick={() => setSearchOpen(v => !v)}
              className={`w-8 h-8 md:w-9 md:h-9 flex items-center justify-center border rounded-full transition-colors cursor-pointer ${
                scrolled ? "border-gray-300 text-gray-700 hover:border-[#adab3f] hover:text-[#adab3f]"
                         : "border-white/70 text-white hover:border-[#adab3f] hover:text-[#adab3f]"
              }`}>
              <FaSearch size={13} />
            </button>
            {/* Menu */}
            <button
              onClick={() => setMenuOpen(true)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer border-none bg-transparent transition-colors ${
                scrolled ? "text-gray-700 hover:text-[#adab3f]" : "text-white hover:text-[#adab3f]"
              }`}>
              <HiMenuAlt3 size={24} />
              <span className="text-[9px] font-bold tracking-[3px] hidden md:block">MENU</span>
            </button>
          </div>
        </div>

        {/* Mobile bottom mini-nav */}
        <div className={`md:hidden flex items-center justify-around px-4 py-2.5 text-[10px] font-bold tracking-widest border-t ${
          scrolled ? "border-gray-100 text-gray-700 bg-white" : "border-white/20 text-white bg-black/10"
        }`}>
          {[
            {to:"/destinations", label:"DESTINATIONS"},
            {to:"/experiences",  label:"EXPERIENCES"},
            {to:"/tours",        label:"TOURS"},
            {to:"/contact-us",   label:"CONTACT"},
          ].map(x => (
            <Link key={x.to} to={x.to}
              className={`no-underline transition-colors ${
                isActive(x.to) ? activeColor : (scrolled ? "text-gray-700" : "text-white")
              } hover:text-[#9fce32]`}>
              {x.label}
            </Link>
          ))}
          <button onClick={() => setMenuOpen(true)}
            className={`border-none bg-transparent cursor-pointer ${scrolled ? "text-gray-700" : "text-white"}`}>
            <HiMenuAlt3 size={20} />
          </button>
        </div>
      </header>

      {/* ══ SEARCH BOX ══════════════════════════════════════════════════ */}
      {searchOpen && (
        <div className="fixed right-4 md:right-20 top-32 md:top-36 bg-white p-6 md:p-8 w-72 md:w-80 shadow-2xl z-[60] border border-gray-100">
          <button onClick={() => setSearchOpen(false)}
            className="absolute right-4 top-3 text-gray-400 hover:text-gray-800 text-lg border-none bg-transparent cursor-pointer">
            ✕
          </button>
          <input placeholder="Search here…"
            className="w-full border-b border-[#8b7d3a] pb-2 outline-none text-sm bg-transparent"
            autoFocus/>
          <button className="mt-4 text-[#8b7d3a] font-semibold text-sm flex items-center gap-2 hover:text-[#6d6230] border-none bg-transparent cursor-pointer">
            Search ▶
          </button>
        </div>
      )}

      {/* ══ SIDE MENU DRAWER ════════════════════════════════════════════ */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/70 z-[60] flex"
          onClick={() => setMenuOpen(false)}>
          <div className="ml-auto w-72 md:w-80 bg-[#251f26] text-white h-full p-8 md:p-12 flex flex-col gap-1 overflow-y-auto"
            onClick={e => e.stopPropagation()}>
            <button onClick={() => setMenuOpen(false)}
              className="self-end mb-6 hover:text-[#9fce32] transition-colors border-none bg-transparent cursor-pointer text-white">
              <HiX size={28} />
            </button>
            {sideMenu.map(item =>
              item.href !== "#" ? (
                <Link key={item.label} to={item.href}
                  className={`py-4 text-xs font-bold tracking-widest border-b border-white/10 transition-colors no-underline ${
                    isActive(item.href) ? activeColor : "text-white hover:text-[#9fce32]"
                  }`}
                  onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href="#"
                  className="py-4 text-xs font-bold tracking-widest border-b border-white/10 hover:text-[#9fce32] transition-colors no-underline text-white"
                  onClick={e => { e.preventDefault(); setMenuOpen(false); }}>
                  {item.label}
                </a>
              )
            )}
            <div className="mt-8 pt-4 border-t border-white/20 space-y-2">
              <a href="mailto:inquiries@jetwingtravels.com"
                className="block text-xs text-white/60 hover:text-white transition-colors no-underline">
                inquiries@jetwingtravels.com
              </a>
              <a href="tel:+94777265746"
                className="flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors no-underline">
                <FaPhone size={10}/> +94 77 726 5746
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ══ VIDEO CHAT MODAL ════════════════════════════════════════════ */}
      {videoOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[70] p-4"
          onClick={() => setVideoOpen(false)}>
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 md:p-12 relative rounded-sm"
            onClick={e => e.stopPropagation()}>
            <button onClick={() => setVideoOpen(false)}
              className="absolute right-5 top-4 text-xl text-gray-400 hover:text-gray-800 transition-colors border-none bg-transparent cursor-pointer">
              ✕
            </button>
            <h3 style={{fontFamily:"'Playfair Display',Georgia,serif"}}
              className="text-2xl font-light mb-8 text-center text-gray-800">
              Schedule a Video Chat
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {label:"Your Name*", type:"text"},
                {label:"Your Email*", type:"email"},
                {label:"Phone*", type:"tel"},
              ].map(({label,type}) => (
                <div key={label}>
                  <p className="text-xs mb-2 font-bold text-gray-500 uppercase tracking-wider">{label}</p>
                  <input type={type}
                    className="w-full border-b border-gray-300 pb-2 outline-none focus:border-[#adab3f] transition-colors text-sm bg-transparent"/>
                </div>
              ))}
              <div>
                <p className="text-xs mb-2 font-bold text-gray-500 uppercase tracking-wider">Country*</p>
                <select className="w-full border-b border-gray-300 pb-2 outline-none focus:border-[#adab3f] text-sm bg-white cursor-pointer">
                  <option value="">Select</option>
                  {["Sri Lanka","United States","United Kingdom","Australia","India","Germany","France","Japan","Canada","Singapore","Maldives","UAE"].map(c =>
                    <option key={c}>{c}</option>
                  )}
                </select>
              </div>
              <div>
                <p className="text-xs mb-2 font-bold text-gray-500 uppercase tracking-wider">Your Date</p>
                <input type="date"
                  className="w-full border-b border-gray-300 pb-2 outline-none focus:border-[#adab3f] transition-colors text-sm bg-transparent"/>
              </div>
              <div>
                <p className="text-xs mb-2 font-bold text-gray-500 uppercase tracking-wider">Your Time</p>
                <select className="w-full border-b border-gray-300 pb-2 outline-none focus:border-[#adab3f] text-sm bg-white cursor-pointer">
                  <option>Select Time</option>
                  {["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM"].map(t =>
                    <option key={t}>{t}</option>
                  )}
                </select>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-xs mb-2 font-bold text-gray-500 uppercase tracking-wider">Message</p>
              <textarea rows={4}
                className="w-full border-b border-gray-300 pb-2 outline-none focus:border-[#adab3f] transition-colors resize-none text-sm bg-transparent"/>
            </div>
            <div className="flex justify-end mt-8">
              <button className="bg-[#adab3f] hover:bg-[#8b8a32] text-white px-10 py-3 flex items-center gap-3 transition-colors text-xs font-bold tracking-widest border-none cursor-pointer">
                Submit ▶
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;