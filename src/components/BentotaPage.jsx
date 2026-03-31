import { useState } from "react";
import { Link } from "react-router-dom";

// ── Local image imports ───────────────────────────────────────────
import heroImg     from "../assets/images/destination/bentota/BentotaHeadBanner-01-scaled.jpg";
import mapImg      from "../assets/images/destination/bentota/Benthota-1100x1380-1.jpg";
import exp1Img     from "../assets/images/destination/bentota/feathured-experinces-01-12.jpg";
import exp2Img     from "../assets/images/destination/bentota/feathured-experinces-02-11.jpg";
import exp3Img     from "../assets/images/destination/bentota/feathured-experinces-03-4.jpg";
import gallery1Img from "../assets/images/destination/bentota/BenthotaSliders-01.jpg";
import gallery2Img from "../assets/images/destination/bentota/BenthotaSliders-02.jpg";
import blog1Img    from "../assets/images/destination/bentota/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img    from "../assets/images/destination/bentota/ECWxJW_Vil011-scaled.jpg";
import blogBgImg   from "../assets/images/destination/bentota/wild.jpg";

// ── Jetwing Brand Dot ─────────────────────────────────────────────
function JetwingDot({ size = 14 }) {
  return (
    <svg width={size} height={Math.round(size * 0.93)} viewBox="0 0 15 13" fill="none"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}>
      <path fillRule="evenodd" clipRule="evenodd"
        d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z"
        fill="#FCB900"/>
      <path fillRule="evenodd" clipRule="evenodd"
        d="M6.83692 5.44041C10.6498 5.83187 13.6739 7.65865 13.6739 9.61591C13.6739 11.5732 10.5183 13.0085 6.83692 12.7475C3.02402 12.3561 0 10.5293 0 8.57204C0 6.61477 3.02402 5.17944 6.83692 5.44041Z"
        fill="#E30079"/>
    </svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    id: 1,
    title: "Lunuganga Gardens",
    desc: "14 acres of lush, beautifully landscaped gardens on the banks of the Dedduwa lake, this was the renowned architect Geoffrey Bawa's personal hideaway.",
    img: exp1Img,
  },
  {
    id: 2,
    title: "Bentota Lagoon",
    desc: "Jet Skiing, windsurfing, boat rides, tube rides, waterboarding and much more, there are many thrills and spills to enjoy on the Bentota lagoon.",
    img: exp2Img,
  },
  {
    id: 3,
    title: "Kosgoda Turtle Hatchery",
    desc: "Here, five turtle species - Olive Ridleys, Leatherbacks, Green Turtles, Loggerheads and Hawksbills, make their nests. Your visit will help the project's conservation efforts.",
    img: exp3Img,
  },
];

const GALLERY = [gallery1Img, gallery2Img];

const BLOGS = [
  {
    id: 1,
    title: "Unravelling the Secrets of Unexplored Destinations",
    category: "Sri Lanka Travel",
    date: "28 Feb 2023",
    desc: "Explore the alluring allure of Sri Lanka's hidden gems on a journey...",
    img: blog1Img,
    link: "https://jetwingtravels.com/unravelling-the-secrets-of-unexplored-destinations/",
  },
  {
    id: 2,
    title: "Exploring Sri Lanka's Flavourful Tapestry",
    category: "Sri Lanka Travel",
    date: "16 Sep 2023",
    desc: "Set out on a culinary tour through Sri Lanka's diverse landscapes, where...",
    img: blog2Img,
    link: "https://jetwingtravels.com/exploring-sri-lankas-flavourful-tapestry/",
  },
];

// ══════════════════════════════════════════════════════════════════
export default function BentotaPage() {
  const [galleryIdx, setGalleryIdx] = useState(0);

  const prevSlide = () => setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () => setGalleryIdx((i) => (i === GALLERY.length - 1 ? 0 : i + 1));

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @keyframes btScrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .bt-intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        @media (max-width: 1024px) { .bt-intro-grid { gap: 40px; } }
        @media (max-width: 768px) {
          .bt-intro-grid { grid-template-columns: 1fr; gap: 24px; }
          .bt-intro-map  { order: 1; }
          .bt-intro-text { order: 2; }
        }
        .bt-exp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
        @media (max-width: 900px) { .bt-exp-grid { grid-template-columns: repeat(2,1fr); gap: 20px; } }
        @media (max-width: 560px) { .bt-exp-grid { grid-template-columns: 1fr; gap: 16px; } }
        .bt-gallery { height: clamp(220px, 50vw, 640px); }
        .bt-blog-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; max-width: 960px; margin: 0 auto; }
        @media (max-width: 640px) { .bt-blog-cards { grid-template-columns: 1fr; } }
        .bt-pad { padding: 80px 60px; max-width: 1300px; margin: 0 auto; }
        @media (max-width: 1024px) { .bt-pad { padding: 60px 32px; } }
        @media (max-width: 600px)  { .bt-pad { padding: 40px 20px; } }
        .bt-blog-outer { padding: 80px 60px; }
        @media (max-width: 1024px) { .bt-blog-outer { padding: 60px 32px; } }
        @media (max-width: 600px)  { .bt-blog-outer { padding: 48px 20px; } }
        .bt-breadcrumb { padding: 14px 60px; }
        @media (max-width: 1024px) { .bt-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .bt-breadcrumb { padding: 12px 20px; } }
        .bt-scroll-ind { display: flex; }
        @media (max-width: 600px) { .bt-scroll-ind { display: none; } }
        .bt-map-img { width: 100%; display: block; object-fit: cover; object-position: center top; }
        @media (max-width: 768px) { .bt-map-img { max-height: 400px; } }
        .bt-exp-img  { height: 260px; overflow: hidden; }
        .bt-blog-img { height: 220px; overflow: hidden; }
        @media (max-width: 560px) { .bt-exp-img { height: 200px; } .bt-blog-img { height: 180px; } }
        .bt-exp-card  { transition: box-shadow 0.3s, transform 0.3s; }
        .bt-blog-card { transition: box-shadow 0.3s, transform 0.3s; }
        .bt-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,0.13) !important; transform: translateY(-4px); }
        .bt-blog-card:hover { box-shadow: 0 10px 36px rgba(0,0,0,0.16) !important; transform: translateY(-4px); }
        .bt-zoom { transition: transform 0.55s ease; }
        .bt-exp-card:hover .bt-zoom, .bt-blog-card:hover .bt-zoom { transform: scale(1.06); }
        .bt-read-more { transition: gap 0.2s; }
        .bt-read-more:hover { gap: 10px !important; }
      `}</style>

      {/* HERO */}
      <section style={{ position: "relative", width: "100%", height: "100vh", minHeight: 400, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src={heroImg} alt="Bentota"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.18) 60%, rgba(0,0,0,0.45) 100%)" }} />
        <div className="bt-scroll-ind" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 50, zIndex: 3, flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <span style={{ writingMode: "vertical-rl", color: "#fff", fontSize: 10, letterSpacing: "0.28em", fontWeight: 700, opacity: 0.85, textTransform: "uppercase", userSelect: "none" }}>SCROLL</span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, width: "100%", height: "35%", background: "rgba(255,255,255,0.95)", animation: "btScrollLine 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="bt-breadcrumb" style={{ borderBottom: "1px solid #eaeaea", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#666", textDecoration: "none" }}>
          <JetwingDot size={14} /><span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <Link to="/destinations" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>Destinations</Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Bentota</span>
      </div>

      {/* INTRO — text LEFT, map RIGHT */}
      <div className="bt-pad">
        <div className="bt-intro-grid">
          <div className="bt-intro-text" style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#444" }}>
                The beach hotspot of the Southern coast
              </span>
            </div>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>
              Where life's really a beach
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4.5vw, 62px)", fontWeight: 900, color: "#111", margin: 0, lineHeight: 1.05, letterSpacing: "-0.01em" }}>
              BENTOTA
            </h1>
            <div style={{ width: 48, height: 2, background: "linear-gradient(to right, #adab3f, #e30079)" }} />
            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              With a mix of beautiful beaches, watersports and buzzing streets that attract tropical fun
              seekers, there are a myriad of <strong>things to do in Bentota</strong>. This popular resort
              town sits between the Bentota lagoon, the river and the ocean on the South West coast of
              Sri Lanka, and is at the centre of the watersport action in the region. Despite the activity,
              endangered sea turtles come to nest on the beach and many conservation projects operate in the area.
            </p>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              The river and the thick mangrove swamps are also home to diverse marine life.
            </p>
          </div>
          <div className="bt-intro-map" style={{ overflow: "hidden" }}>
            <img src={mapImg} alt="Sri Lanka map — Bentota location" className="bt-map-img" />
          </div>
        </div>
      </div>

      {/* FEATURED EXPERIENCES */}
      <section style={{ background: "#f8f8f6" }}>
        <div className="bt-pad">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>Places to visit</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 44px)", fontWeight: 700, color: "#111", margin: "0 0 6px" }}>FEATURED EXPERIENCES</h2>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(15px, 2vw, 24px)", fontWeight: 400, fontStyle: "italic", color: "#777", margin: 0 }}>in Bentota</h3>
          </div>
          <div className="bt-exp-grid">
            {EXPERIENCES.map((exp) => (<ExperienceCard key={exp.id} exp={exp} />))}
          </div>
        </div>
      </section>

      {/* GALLERY SLIDER */}
      <section className="bt-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img key={i} src={src} alt="Bentota gallery"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: i === galleryIdx ? 1 : 0, transition: "opacity 0.7s ease" }} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.05)" }} />
        <div style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 10, zIndex: 10 }}>
          <button onClick={prevSlide} aria-label="Previous" style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none"><path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button onClick={nextSlide} aria-label="Next" style={{ width: 42, height: 42, borderRadius: "50%", background: "#adab3f", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section style={{ position: "relative", overflow: "hidden", background: "#fff" }}>
        <img src={blogBgImg} alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.07, pointerEvents: "none" }} />
        <div className="bt-blog-outer" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>Journey Beyond the Guidebooks</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3.5vw, 44px)", fontWeight: 700, color: "#111", margin: "0 0 10px" }}>Our Blog</h2>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(14px, 2vw, 22px)", fontWeight: 400, color: "#555", margin: "0 0 18px" }}>Local Insights, Hidden Gems and Travel Tales</h3>
            <a href="https://jetwingtravels.com/blog/" target="_blank" rel="noopener noreferrer"
              className="bt-read-more"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "'Raleway', sans-serif", fontSize: 14, fontWeight: 700, color: "#adab3f", textDecoration: "none", transition: "gap 0.2s" }}>
              Read More
              <svg width="10" height="10" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </a>
          </div>
          <div className="bt-blog-cards">
            {BLOGS.map((b) => (<BlogCard key={b.id} blog={b} />))}
          </div>
        </div>
      </section>

    </div>
  );
}

// ── Experience Card ────────────────────────────────────────────────
function ExperienceCard({ exp }) {
  return (
    <div className="bt-exp-card" style={{ background: "#fff", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>
      <div className="bt-exp-img">
        <img src={exp.img} alt={exp.title} className="bt-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </div>
      <div style={{ padding: "24px 26px 28px" }}>
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(17px, 1.8vw, 22px)", fontWeight: 600, color: "#111", margin: "0 0 14px", lineHeight: 1.25 }}>{exp.title}</h4>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, lineHeight: 1.8, color: "#666", margin: 0 }}>{exp.desc}</p>
      </div>
    </div>
  );
}

// ── Blog Card ──────────────────────────────────────────────────────
function BlogCard({ blog }) {
  return (
    <a href={blog.link} target="_blank" rel="noopener noreferrer"
      className="bt-blog-card"
      style={{ display: "block", background: "#fff", overflow: "hidden", textDecoration: "none", boxShadow: "0 2px 16px rgba(0,0,0,0.09)" }}>
      <div className="bt-blog-img">
        <img src={blog.img} alt={blog.title} className="bt-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </div>
      <div style={{ padding: "20px 22px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <JetwingDot size={12} />
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: 600, color: "#555" }}>{blog.category}</span>
        </div>
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 1.6vw, 20px)", fontWeight: 600, color: "#111", margin: "0 0 6px", lineHeight: 1.35 }}>{blog.title}</h4>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: 600, color: "#adab3f", margin: "0 0 10px" }}>Published on {blog.date}</p>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, lineHeight: 1.75, color: "#777", margin: "0 0 14px" }}>{blog.desc}</p>
        <div className="bt-read-more" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 700, color: "#adab3f", transition: "gap 0.2s" }}>
          Read More
          <svg width="10" height="10" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
      </div>
    </a>
  );
}