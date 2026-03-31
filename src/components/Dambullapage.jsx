import { useState } from "react";
import { Link } from "react-router-dom";

// ── Local image imports ───────────────────────────────────────────
import hero1Img    from "../assets/images/destination/dambulla/Dambulla-1920-x-1080.jpg";
import hero2Img    from "../assets/images/destination/dambulla/Dambulla-Cave-Temple-1920-x-960.jpg";
import mapImg      from "../assets/images/destination/dambulla/Dambulla-1100x1380-1.jpg";
import exp1Img     from "../assets/images/destination/dambulla/Dambulla-Cave-Temple-800-x-500.jpg";
import exp2Img     from "../assets/images/destination/dambulla/Hot-Air-Balloon-Ride.jpg";
import exp3Img     from "../assets/images/destination/dambulla/Rose-quartz-mountain.jpg";
import gallery1Img from "../assets/images/destination/dambulla/Dambulla-Cave-Temple-1920-x-960.jpg";
import gallery2Img from "../assets/images/destination/dambulla/Dambulla-1920-x-1080.jpg";
import blog1Img    from "../assets/images/destination/dambulla/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img    from "../assets/images/destination/colombo/ECWxJW_Vil011-scaled.jpg";
import blogBgImg   from "../assets/images/destination/dambulla/wild.jpg";

const HERO_SLIDES = [hero1Img, hero2Img];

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
    title: "Dambulla Cave Temple",
    desc: "The largest and the best preserved cave monastery in the island, its five sanctuaries comprise 157 statues and intricate frescoes covering the walls.",
    img: exp1Img,
  },
  {
    id: 2,
    title: "Hot Air Balloon Ride",
    desc: "There is perhaps no better way to get a bird's eye view of Dambulla and take in the beauty of the surrounding landscape.",
    img: exp2Img,
  },
  {
    id: 3,
    title: "Rose Quartz Mountain",
    desc: "Around 180 and 300 metres above sea level, this unusual pink quartz mountain range is believed to be over 500 million years old.",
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
export default function DambullaPage() {
  const [heroIdx, setHeroIdx]     = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const heroPrev = () => setHeroIdx((i) => (i === 0 ? HERO_SLIDES.length - 1 : i - 1));
  const heroNext = () => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
  const prevSlide = () => setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () => setGalleryIdx((i) => (i + 1) % GALLERY.length);

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @keyframes dmScrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }

        /* ══ INTRO: Text LEFT, Map RIGHT ══ */
        .dm-intro-grid  { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        @media (max-width: 1024px) { .dm-intro-grid { gap: 40px; } }
        @media (max-width: 768px)  {
          .dm-intro-grid  { grid-template-columns: 1fr; gap: 24px; }
          .dm-intro-map   { order: 1; }
          .dm-intro-text  { order: 2; }
        }

        /* ══ EXPERIENCE GRID ══ */
        .dm-exp-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 28px; }
        @media (max-width: 900px) { .dm-exp-grid { grid-template-columns: repeat(2,1fr); gap: 20px; } }
        @media (max-width: 560px) { .dm-exp-grid { grid-template-columns: 1fr; gap: 16px; } }

        /* ══ GALLERY ══ */
        .dm-gallery { height: clamp(220px, 50vw, 640px); }

        /* ══ BLOG CARDS ══ */
        .dm-blog-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; max-width: 960px; margin: 0 auto; }
        @media (max-width: 640px) { .dm-blog-cards { grid-template-columns: 1fr; } }

        /* ══ SPACING ══ */
        .dm-pad { padding: 80px 60px; max-width: 1300px; margin: 0 auto; }
        @media (max-width: 1024px) { .dm-pad { padding: 60px 32px; } }
        @media (max-width: 600px)  { .dm-pad { padding: 40px 20px; } }

        .dm-blog-outer { padding: 80px 60px; }
        @media (max-width: 1024px) { .dm-blog-outer { padding: 60px 32px; } }
        @media (max-width: 600px)  { .dm-blog-outer { padding: 48px 20px; } }

        .dm-breadcrumb { padding: 14px 60px; }
        @media (max-width: 1024px) { .dm-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .dm-breadcrumb { padding: 12px 20px; } }

        /* ══ MISC ══ */
        .dm-scroll-ind { display: flex; }
        @media (max-width: 600px) { .dm-scroll-ind { display: none; } }

        .dm-map-img { width: 100%; display: block; object-fit: cover; object-position: center top; }
        @media (max-width: 768px) { .dm-map-img { max-height: 400px; } }

        .dm-exp-img  { height: 260px; overflow: hidden; }
        .dm-blog-img { height: 220px; overflow: hidden; }
        @media (max-width: 560px) { .dm-exp-img { height: 200px; } .dm-blog-img { height: 180px; } }

        /* ══ HOVER EFFECTS ══ */
        .dm-exp-card  { transition: box-shadow .3s, transform .3s; }
        .dm-blog-card { transition: box-shadow .3s, transform .3s; }
        .dm-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,.13) !important; transform: translateY(-4px); }
        .dm-blog-card:hover { box-shadow: 0 10px 36px rgba(0,0,0,.16) !important; transform: translateY(-4px); }
        .dm-zoom { transition: transform .55s ease; }
        .dm-exp-card:hover  .dm-zoom,
        .dm-blog-card:hover .dm-zoom { transform: scale(1.06); }
        .dm-read-more:hover { gap: 10px !important; }

        /* ══ HERO ARROW ══ */
        .dm-hero-btn { transition: background .2s; }
        .dm-hero-btn:hover { background: rgba(255,255,255,0.4) !important; }

        /* ══ HERO DOTS ══ */
        .dm-dot { width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,0.5); border:none; cursor:pointer; padding:0; transition: background .2s, transform .2s; }
        .dm-dot.active { background:#adab3f; transform:scale(1.25); }
      `}</style>

      {/* ════ HERO — manual slider ════ */}
      <section style={{ position: "relative", width: "100%", height: "100vh", minHeight: 400, overflow: "hidden" }}>

        {/* Slides */}
        {HERO_SLIDES.map((src, i) => (
          <img key={i} src={src} alt="Dambulla"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center",
              opacity: i === heroIdx ? 1 : 0,
              transition: "opacity 0.9s ease",
            }} />
        ))}

        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.18) 60%, rgba(0,0,0,0.45) 100%)" }} />

        {/* ← → Arrows — right side vertical stack */}
        <div style={{
          position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 10, zIndex: 10,
        }}>
          <button className="dm-hero-btn" onClick={heroPrev} aria-label="Previous"
            style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.75)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none">
              <path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
          <button className="dm-hero-btn" onClick={heroNext} aria-label="Next"
            style={{ width: 44, height: 44, borderRadius: "50%", background: "#adab3f", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none">
              <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Dot indicators — bottom center */}
        <div style={{
          position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
          display: "flex", gap: 10, zIndex: 10,
        }}>
          {HERO_SLIDES.map((_, i) => (
            <button key={i} className={`dm-dot${i === heroIdx ? " active" : ""}`}
              onClick={() => setHeroIdx(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>

        {/* SCROLL indicator */}
        <div className="dm-scroll-ind" style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 50, zIndex: 3,
          flexDirection: "column", alignItems: "center", justifyContent: "flex-end",
          paddingBottom: 32, gap: 14, pointerEvents: "none",
        }}>
          <span style={{ writingMode: "vertical-rl", color: "#fff", fontSize: 10, letterSpacing: "0.28em", fontWeight: 700, opacity: 0.85, textTransform: "uppercase", userSelect: "none" }}>SCROLL</span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, width: "100%", height: "35%", background: "rgba(255,255,255,0.95)", animation: "dmScrollLine 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* ════ BREADCRUMB ════ */}
      <div className="dm-breadcrumb" style={{ borderBottom: "1px solid #eaeaea", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#666", textDecoration: "none" }}>
          <JetwingDot size={14} /><span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <Link to="/destinations" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>Destinations</Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Dambulla</span>
      </div>

      {/* ════ INTRO — Text LEFT, Map RIGHT ════ */}
      <div className="dm-pad">
        <div className="dm-intro-grid">

          {/* LEFT — text */}
          <div className="dm-intro-text" style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Sri Lanka's largest, best preserved cave monastery</span>
            </div>
            <p style={{ fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>Where ancient craftsmanship lives on</p>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(30px, 4.5vw, 62px)",
              fontWeight: 900, color: "#111", margin: 0,
              lineHeight: 1.05, letterSpacing: "-0.01em",
            }}>DAMBULLA</h1>
            <div style={{ width: 48, height: 2, background: "linear-gradient(to right, #adab3f, #e30079)" }} />
            <p style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              One of the main <strong>tourist attractions in Dambulla</strong> is the sacred cave complex.
              Spread over an area of 2,100 sq metres, it is the largest and best-preserved cave temple complex
              in Sri Lanka. A UNESCO World Heritage Site, the cave temple has been in continuous use for over
              22 centuries.
            </p>
            <p style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              Apart from being historically significant, Dambulla continues to be a busy hub of activity,
              and there are many places of interest to visit.
            </p>
          </div>

          {/* RIGHT — Sri Lanka map */}
          <div className="dm-intro-map" style={{ overflow: "hidden" }}>
            <img src={mapImg} alt="Sri Lanka map — Dambulla" className="dm-map-img" />
          </div>
        </div>
      </div>

      {/* ════ FEATURED EXPERIENCES ════ */}
      <section style={{ background: "#f8f8f6" }}>
        <div className="dm-pad">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#555" }}>Places to visit</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3.5vw, 44px)", fontWeight: 700, color: "#111", margin: "0 0 6px" }}>
              FEATURED EXPERIENCES
            </h2>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(15px, 2vw, 24px)", fontWeight: 400, fontStyle: "italic", color: "#777", margin: 0 }}>
              in Dambulla
            </h3>
          </div>
          <div className="dm-exp-grid">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="dm-exp-card"
                style={{ background: "#fff", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>
                <div className="dm-exp-img">
                  <img src={exp.img} alt={exp.title} className="dm-zoom"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "24px 26px 28px" }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(17px, 1.8vw, 22px)", fontWeight: 600, color: "#111", margin: "0 0 14px", lineHeight: 1.25 }}>
                    {exp.title}
                  </h4>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: "#666", margin: 0 }}>{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ GALLERY SLIDER ════ */}
      <section className="dm-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img key={i} src={src} alt="Dambulla gallery"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: i === galleryIdx ? 1 : 0, transition: "opacity 0.7s ease" }} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.05)" }} />
        <div style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 10, zIndex: 10 }}>
          <button onClick={prevSlide} aria-label="Previous"
            style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none"><path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button onClick={nextSlide} aria-label="Next"
            style={{ width: 42, height: 42, borderRadius: "50%", background: "#adab3f", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
      </section>

      {/* ════ BLOG SECTION — full-width BG (wild.jpg) ════ */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        {/* Full-width background image */}
        <img src={blogBgImg} alt="" style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center",
          pointerEvents: "none",
        }} />
        {/* Semi-transparent white overlay so text is readable */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.82)" }} />

        <div className="dm-blog-outer" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
              <JetwingDot size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#555" }}>Journey Beyond the Guidebooks</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3.5vw, 44px)", fontWeight: 700, color: "#111", margin: "0 0 10px" }}>Our Blog</h2>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(14px, 2vw, 22px)", fontWeight: 400, color: "#555", margin: "0 0 18px" }}>
              Local Insights, Hidden Gems and Travel Tales
            </h3>
            <a href="https://jetwingtravels.com/blog/" target="_blank" rel="noopener noreferrer"
              className="dm-read-more"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: "#adab3f", textDecoration: "none", transition: "gap 0.2s" }}>
              Read More
              <svg width="10" height="10" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </a>
          </div>

          <div className="dm-blog-cards">
            {BLOGS.map((b) => (
              <a key={b.id} href={b.link} target="_blank" rel="noopener noreferrer"
                className="dm-blog-card"
                style={{ display: "block", background: "#fff", overflow: "hidden", textDecoration: "none", boxShadow: "0 2px 20px rgba(0,0,0,0.10)" }}>
                <div className="dm-blog-img">
                  <img src={b.img} alt={b.title} className="dm-zoom"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "20px 22px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                    <JetwingDot size={12} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#555" }}>{b.category}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px, 1.6vw, 20px)", fontWeight: 600, color: "#111", margin: "0 0 6px", lineHeight: 1.35 }}>{b.title}</h4>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#adab3f", margin: "0 0 10px" }}>Published on {b.date}</p>
                  <p style={{ fontSize: 13, lineHeight: 1.75, color: "#777", margin: "0 0 14px" }}>{b.desc}</p>
                  <div className="dm-read-more" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 700, color: "#adab3f", transition: "gap 0.2s" }}>
                    Read More
                    <svg width="10" height="10" viewBox="0 0 14 12" fill="none"><path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}