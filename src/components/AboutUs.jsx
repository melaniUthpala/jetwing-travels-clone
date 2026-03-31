import { useState, useRef } from "react";
import herbertImg from "../assets/images/About-us/aboutusman.jpg";
import aboutus2Img from "../assets/images/About-us/aboutus2.jpg";
import heroBg from "../assets/images/About-us/Aboutus1.jpg";
import shiromalImg from "../assets/images/About-us/shiromal-cooray.jpg";
import greenWorldImg from "../assets/images/About-us/greeworldn.jpg";
import ss1Img from "../assets/images/About-us/ss-1.jpg";

// ── WhatsApp icon ──
const WA_NUMBER = "94777265746";
const WA_MESSAGE = "How may I help you today ?";
const WaIcon = ({ size = 28, color = "#25d366" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="24" fill={color} />
    <path d="M24 10C16.268 10 10 16.268 10 24c0 2.96.87 5.72 2.37 8.04L10 38l6.18-1.62A13.94 13.94 0 0024 38c7.732 0 14-6.268 14-14S31.732 10 24 10z" fill="#fff" />
    <path d="M31.5 27.9c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.19-.57-.34z" fill="#25d366" />
  </svg>
);

// ── WhatsApp Floating Button ──
function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const openWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(WA_MESSAGE)}`, "_blank");
  };
  return (
    <>
      {open && (
        <div className="wa-popup" style={{ position: "fixed", bottom: 96, right: 24, zIndex: 10000, borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.22)", fontFamily: "'Raleway', sans-serif", animation: "waFadeUp 0.2s ease forwards" }}>
          <div style={{ background: "#25d366", padding: "18px 18px 16px", display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <WaIcon size={26} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 17, lineHeight: 1.25 }}>Start a Conversation</div>
              <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 12.5, marginTop: 5, lineHeight: 1.5 }}>Hi! Click one of our member below to chat on WhatsApp</div>
            </div>
          </div>
          <div style={{ background: "#fff", padding: "14px 14px 12px" }}>
            <p style={{ fontSize: 12, color: "#aaa", margin: "0 0 12px", textAlign: "center" }}>The team typically replies in a few minutes.</p>
            <div
              onClick={openWhatsApp}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 13px", border: "1px solid #eee", borderRadius: 8, cursor: "pointer", marginBottom: 8, background: "#fff", transition: "background 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f4fdf6")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e6f9ed", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <WaIcon size={22} color="#25d366" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>Jetwing Travels</div>
                <div style={{ fontSize: 12, color: "#888" }}>Jetwing Travels</div>
              </div>
              <WaIcon size={22} color="#25d366" />
            </div>
          </div>
        </div>
      )}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 10001, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        {open && (
          <div onClick={() => setOpen(false)} style={{ width: 44, height: 44, borderRadius: "50%", background: "#555", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: 18, boxShadow: "0 2px 10px rgba(0,0,0,0.2)", userSelect: "none" }}>✕</div>
        )}
        <div
          onClick={() => setOpen((p) => !p)}
          style={{ width: 56, height: 56, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 20px rgba(37,211,102,0.5)", transition: "transform 0.2s ease, box-shadow 0.2s ease", userSelect: "none" }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(37,211,102,0.65)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.5)"; }}
        >
          <WaIcon size={30} color="#fff" />
        </div>
      </div>
    </>
  );
}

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

// ── Data ──
const timelineData = [
  { year: "1973", events: [{ title: "Blue Oceanic Beach Hotel", desc: "Herbert Cooray, founding Chairman of Jetwing, established the Blue Oceanic Beach Hotel in Negombo with six rooms." }] },
  { year: "1978", events: [{ title: "Seashells Hotel", desc: "Seashells Hotel was bought, which he built in 1972 as a building contractor." }] },
  { year: "1981", events: [{ title: "Jet Travels", desc: "Destination management company. Jet Travels was launched in Negombo." }, { title: "The Royal Oceanic Hotel", desc: "The Royal Oceanic Hotel was opened with 48 rooms." }] },
  { year: "1983", events: [{ title: "The Yala Safari Game Lodge", desc: "The Yala Safari Game Lodge (previously Yala Safari Beach Hotel) was bought. This hotel was sadly destroyed in the tsunami in 2004." }] },
  { year: "1987", events: [{ title: "St. Andrew's Hotel & The Royal Oceanic Hotel", desc: "St. Andrew's Hotel in Nuwara Eliya was bought and a second wing was added to Royal Oceanic Hotel which brought the total to 91 rooms in operation." }] },
  { year: "1991", events: [{ title: "Hunas Falls Hotel & Airline Ticketing Operation", desc: "A joint venture company was formed with the Hayleys Group called Hayley-Jetwing and the partnership acquired the Hunas Falls Hotel. In the same year, Jet Travels commenced their airline ticketing operation." }] },
  { year: "1993", events: [{ title: "Tropical Villas & Jet Asia", desc: "Tropical Villas, a 50 roomed three star property in Beruwala, was constructed. Simultaneously, Jet Travels launched their Professional Event Management Company named Jet Asia." }, { title: "Jetwing Travels", desc: "Destination Management Company Jet Travels was rebranded as Jetwing Travels." }] },
  { year: "1995", events: [{ title: "Jetwing Hotels", desc: "The name was changed to Jetwing Hotels from Hayley-Jetwing." }] },
  { year: "1997", events: [{ title: "Jetwing Lighthouse", desc: "Jetwing Lighthouse was built. It won the accreditation of being a member of the 'Small Luxury Hotels of the World' in 1999." }] },
  { year: "1999", events: [{ title: "Ground Handling Contract & Jetwing Air", desc: "Jet Travels was awarded the ground handling contract for Germany. They also began their airline representation with Jetwing Air." }] },
  { year: "2001", events: [{ title: "Jetwing Eco Holidays", desc: "Jetwing Eco Holidays, the premier wildlife tour operator in Sri Lanka, was launched." }] },
  { year: "2004", events: [{ title: "Royal Oceanic Hotel", desc: "Following a major refurbishment, Royal Oceanic Hotel was reopened as The Beach. It was the first hotel in Negombo to be a member of the Small Luxury Hotels of the World in 2005." }, { title: "Jetwing Travels celebrated 25 years", desc: "Jetwing Travels celebrated 25 years in the travel industry." }] },
  { year: "2006", events: [{ title: "Jetwing Vil Uyana", desc: "Jetwing Vil Uyana was launched and it received membership of the Small Luxury Hotels of The World in the same year as well." }] },
  { year: "2007", events: [{ title: "Jetwing Warwick Gardens & Jetwing Kurulubedda", desc: "Jetwing Warwick Gardens and Jetwing Kurulubedda joined the Jetwing Family. Jetwing rebranded its chain of properties by adding the 'Jetwing' prefix." }] },
  { year: "2008", events: [{ title: "Business Superbrand in Sri Lanka", desc: "Jetwing was recognised as a Business Superbrand in Sri Lanka." }, { title: "Sri Lanka Tailor Made", desc: "Sri Lanka Tailor Made, a dedicated division for high-end and luxury tailor-made holidays was launched." }] },
  { year: "2011", events: [{ title: "Jetwing Sea & Jetwing Blue", desc: "Seashells Hotel & Blue Oceanic Beach Hotel were relaunched as Jetwing Sea and Jetwing Blue." }, { title: "Kottukal Beach House", desc: "Another villa added to the portfolio: Kottukal Beach House." }] },
  { year: "2013", events: [{ title: "Hotel J", desc: "Hotel J, a revolutionary hotel brand with a select services concept, was launched. The first hotel, Hotel J Negombo began operations." }] },
  { year: "2014", events: [{ title: "Jetwing Yala", desc: "Jetwing Yala commenced operations in January." }] },
  { year: "2017", events: [{ title: "Jetwing Colombo Seven & Jetwing Lake", desc: "Jetwing Colombo Seven, the first city hotel attached to the Jetwing family, was launched. Jetwing Lake opened in Dambulla." }] },
  { year: "2019", events: [{ title: "Jetwing Hotels", desc: "Jetwing Hotels was ranked among the Top 20 corporates in Sri Lanka by the LMD Magazine." }] },
  { year: "2020", events: [{ title: "Jetwing Kandy Gallery", desc: "Jetwing Kandy Gallery began operations in January 2020." }] },
];

const bulletPoints = [
  'We place a premium on providing a "legendary" service',
  "We have a well maintained fleet of vehicles and source the best available when required",
  "We perform to the highest standards possible and always strive to improve",
  "We pride ourselves on reliability",
  "We have over 50 years of experience and counting",
  "We provide excellent value for money",
];

const differenceCards = [
  {
    img: shiromalImg,
    title: "Our Leadership",
    subtitle: "Navigating Excellence",
    desc: "Our passionate visionaries dedicated to shaping unparalleled travel experiences. Explore leadership that goes beyond, guiding journeys with expertise and heart.",
  },
  {
    img: greenWorldImg,
    title: "Our Vision & Mission",
    subtitle: "Crafting Hospitality Legacies",
    desc: "Discover our passion for redefining journeys and creating moments that linger. Explore Jetwing Travels' vision and mission, where every adventure is a tale of warmth and care.",
  },
];

// ── All responsive styles in one place ──
const globalStyles = `
  /* Animations */
  @keyframes scrollLineDown {
    0%   { top: -40%; opacity: 1; }
    100% { top: 110%;  opacity: 0; }
  }
  @keyframes waFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* WhatsApp popup — desktop default */
  .wa-popup {
    width: 310px;
  }

  /* Scroll indicator — visible by default */
  .about-scroll-indicator {
    display: flex;
  }

  /* Breadcrumb — desktop default */
  .about-breadcrumb {
    padding: 16px 60px;
  }

  /* Welcome section — desktop default */
  .about-welcome {
    padding: 80px 60px;
    gap: 60px;
    flex-direction: row;
  }

  /* Herbert section — desktop default */
  .about-herbert {
    padding: 60px 60px;
    gap: 60px;
    flex-direction: row;
  }
  .about-herbert-img {
    flex: 0 0 420px;
    max-width: 100%;
  }

  /* Timeline header — desktop default */
  .about-timeline-header {
    padding: 0 20px;
  }

  /* Timeline cards — desktop default */
  .about-timeline-card {
    flex: 0 0 260px;
    min-width: 220px;
    padding: 30px 24px;
  }

  /* Our Difference section — desktop default */
  .about-difference {
    padding: 100px 60px;
  }

  /* Difference cards — desktop default */
  .about-difference-card {
    flex: 1 1 400px;
    max-width: 500px;
  }

  /* ── TABLET (≤ 900px) ── */
  @media (max-width: 900px) {
    .about-breadcrumb {
      padding: 14px 28px;
    }
    .about-welcome {
      padding: 60px 28px;
      gap: 40px;
    }
    .about-herbert {
      padding: 50px 28px;
      gap: 40px;
    }
    .about-herbert-img {
      flex: 0 0 100%;
    }
    .about-difference {
      padding: 70px 28px;
    }
  }

  /* ── MOBILE (≤ 600px) ── */
  @media (max-width: 600px) {
    /* Hide scroll indicator */
    .about-scroll-indicator {
      display: none;
    }

    /* Breadcrumb */
    .about-breadcrumb {
      padding: 12px 18px;
    }

    /* Welcome — stack vertically */
    .about-welcome {
      padding: 44px 18px;
      gap: 28px;
      flex-direction: column;
    }

    /* Herbert — stack vertically, image full width */
    .about-herbert {
      padding: 40px 18px;
      gap: 28px;
      flex-direction: column;
    }
    .about-herbert-img {
      flex: 0 0 100%;
    }

    /* Timeline header */
    .about-timeline-header {
      padding: 0 18px;
    }

    /* Timeline cards — slightly narrower */
    .about-timeline-card {
      flex: 0 0 220px;
      min-width: 190px;
      padding: 22px 16px;
    }

    /* Our Difference section */
    .about-difference {
      padding: 52px 18px;
    }

    /* Difference cards — full width */
    .about-difference-card {
      flex: 1 1 100%;
      max-width: 100%;
    }

    /* WhatsApp popup — fit screen width */
    .wa-popup {
      width: calc(100vw - 32px);
      right: 16px;
      bottom: 90px;
    }
  }
`;

export default function AboutUs() {
  const timelineRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - timelineRef.current.offsetLeft);
    setScrollLeftState(timelineRef.current.scrollLeft);
  };
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - timelineRef.current.offsetLeft;
    timelineRef.current.scrollLeft = scrollLeftState - (x - startX) * 1.5;
  };

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#000", background: "#fff" }}>

      <style>{globalStyles}</style>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 500,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={heroBg}
          alt="Hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.42) 100%)", zIndex: 1 }} />

        {/* Center text */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(38px, 6vw, 80px)",
              fontWeight: 400,
              color: "#fff",
              margin: 0,
              lineHeight: 1.1,
              textShadow: "0 2px 12px rgba(0,0,0,0.25)",
            }}
          >
            Where Our Story Begins
          </h1>
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(15px, 2vw, 20px)",
              color: "#fff",
              marginTop: 16,
              letterSpacing: "0.03em",
              textShadow: "0 1px 6px rgba(0,0,0,0.2)",
            }}
          >
            Discover the Essence of Hospitality
          </p>
        </div>

        {/* Animated scroll indicator — right side */}
        <div
          className="about-scroll-indicator"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 50,
            zIndex: 3,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              color: "#fff",
              fontSize: 10,
              letterSpacing: "0.28em",
              fontWeight: 700,
              opacity: 0.85,
              textTransform: "uppercase",
              userSelect: "none",
            }}
          >
            SCROLL
          </span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "35%",
                background: "rgba(255,255,255,0.95)",
                animation: "scrollLineDown 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── BREADCRUMB ── */}
      <div className="about-breadcrumb" style={{ borderBottom: "1px solid #eaeaea", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: "#666" }}>🏠 Home</span>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>About Us</span>
      </div>

      {/* ── WELCOME SECTION ── */}
      <section
        className="about-welcome"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          maxWidth: 1400,
          margin: "0 auto",
        }}
      >
        <div style={{ flex: "1 1 420px", minWidth: 280 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <JetwingDot />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>Welcome to Jetwing Travels</span>
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px, 3vw, 42px)",
              fontWeight: 700,
              color: "#111",
              margin: "0 0 24px",
              lineHeight: 1.2,
            }}
          >
            Your Home of Legendary Sri Lankan Hospitality
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: "#444", marginBottom: 28 }}>
            A part of the Jetwing family, our journey began in 1980 to show visitors from near and far, the wonders of the paradise we call home. Today, we are a leading destination management company renowned for our legendary hospitality. Our team comprises experienced professionals who know the country and take pride in sharing its treasures. Our mission is to ensure that every guest enjoys the best experience possible while in our care. The many global accolades we have received confirm our deep commitment to excellence in all we do and our ability to deliver the highest of service standards.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {bulletPoints.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flexShrink: 0, marginTop: 7, width: 7, height: 7, borderRadius: "50%", background: "#222", display: "inline-block" }} />
                <span style={{ fontSize: 15, color: "#333", lineHeight: 1.65 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: "1 1 380px", minWidth: 260 }}>
          <img src={aboutus2Img} alt="About Jetwing" style={{ width: "100%", height: "auto", objectFit: "cover", display: "block" }} />
        </div>
      </section>

      {/* ── HERBERT COORAY ── */}
      <section
        className="about-herbert"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          maxWidth: 1400,
          margin: "0 auto",
          background: "#faf9f7",
        }}
      >
        <div className="about-herbert-img">
          <img
            src={herbertImg}
            alt="Herbert Cooray"
            style={{ width: "100%", maxWidth: 460, height: "auto", objectFit: "cover", display: "block" }}
          />
        </div>
        <div style={{ flex: "1 1 320px", minWidth: 260 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <JetwingDot />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>Founder Chairman, Jetwing Hotels</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 700, color: "#111", margin: "0 0 28px" }}>
            Herbert Cooray
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.9, color: "#444", marginBottom: 20 }}>
            In the early 1970s, amidst the rhythmic dance of waves along Negombo beach, Herbert Cooray stood, a dreamer captivated by the brightening horizon. Founder extraordinaire of Jetwing, he birthed the intimate haven, Blue Oceanic. This humble abode of six rooms whispered warmth, marking the genesis of our pioneering journey.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.9, color: "#444" }}>
            Jetwing Travels, a familial tapestry woven with passion, humility, integrity and tenacity, has evolved into Sri Lanka's tourism maestro. For over four decades, we've sculpted an unrivalled hospitality culture, embracing innovation, sustainability and community upliftment. Join us on a journey where you transcend being a mere visitor—you become family.
          </p>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ padding: "80px 0", background: "#fff" }}>
        <div className="about-timeline-header" style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
            <JetwingDot />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>Jetwing Timeline</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 46px)", fontWeight: 700, color: "#111", margin: "0 0 16px" }}>
            Our Story
          </h2>
          <p style={{ fontSize: 17, color: "#444", maxWidth: 700, margin: "0 auto", lineHeight: 1.7 }}>
            Embrace the Home of Hospitality as we share our timeline, promising warmth, culture and luxury in every step of travel.
          </p>
        </div>

        <div
          ref={timelineRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          style={{
            display: "flex",
            overflowX: "auto",
            cursor: isDragging ? "grabbing" : "grab",
            userSelect: "none",
            paddingBottom: 20,
            scrollbarWidth: "thin",
            scrollbarColor: "#adab3f #f0f0f0",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {timelineData.map((item, idx) => (
            <div
              key={idx}
              className="about-timeline-card"
              style={{
                borderLeft: "1px solid #e0e0e0",
                background: idx % 2 === 0 ? "#fff" : "#faf9f7",
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(52px, 5vw, 70px)", fontWeight: 700, color: idx % 2 === 0 ? "#adab3f" : "#e30079", lineHeight: 1, marginBottom: 30, userSelect: "none" }}>
                {item.year}
              </div>
              {item.events.map((ev, ei) => (
                <div key={ei} style={{ marginBottom: ei < item.events.length - 1 ? 32 : 0 }}>
                  {ei > 0 && (
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color: idx % 2 === 0 ? "#e30079" : "#adab3f", lineHeight: 1, marginBottom: 18, userSelect: "none" }}>{item.year}</div>
                  )}
                  <h4 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 10px", lineHeight: 1.3 }}>{ev.title}</h4>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.75, margin: 0 }}>{ev.desc}</p>
                  <div style={{ width: "100%", height: 2, background: "#adab3f", marginTop: 18, opacity: 0.5 }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── OUR DIFFERENCE ── */}
      <section className="about-difference" style={{ position: "relative", overflow: "hidden", textAlign: "center" }}>
        <img src={ss1Img} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0, filter: "brightness(0.15) blur(2px)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(195,218,238,0.93) 0%, rgba(215,232,246,0.90) 50%, rgba(195,218,238,0.93) 100%)", zIndex: 1 }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
            <JetwingDot />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>Our difference</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3.5vw, 48px)", fontWeight: 700, color: "#111", margin: "0 0 10px" }}>
            A few little things that make us so distinctive
          </h2>
          <p style={{ fontSize: 17, color: "#555", marginBottom: 60, fontStyle: "italic" }}>Why we're unique</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 30, justifyContent: "center", maxWidth: 1100, margin: "0 auto" }}>
            {differenceCards.map((card, i) => (
              <div
                key={i}
                className="about-difference-card"
                style={{ background: "#fff", overflow: "hidden", boxShadow: "0 4px 30px rgba(0,0,0,0.10)" }}
              >
                <div style={{ overflow: "hidden", height: 300 }}>
                  <img
                    src={card.img}
                    alt={card.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div style={{ padding: "30px 32px 36px", textAlign: "left" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: "#111", margin: "0 0 10px" }}>{card.title}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                    <JetwingDot />
                    <span style={{ fontSize: 14, color: "#555", fontStyle: "italic" }}>{card.subtitle}</span>
                  </div>
                  <p style={{ fontSize: 14, color: "#555", lineHeight: 1.85, margin: "0 0 20px" }}>{card.desc}</p>
                  <a href="#" style={{ fontSize: 14, color: "#adab3f", fontWeight: 600, textDecoration: "none" }}>Read More ▶</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHATSAPP FLOATING BUTTON ── */}
      <WhatsAppFloat />
    </div>
  );
}