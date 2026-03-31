import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ── Static image imports ───────────────────────────────────────────
import heroImg  from "../assets/images/destination/Hatton/HeadBanner-01-7-scaled.jpg";
import mapImg   from "../assets/images/destination/Hatton/Hatton-1100x1380-1.jpg";
import exp1     from "../assets/images/destination/Hatton/feathured-experinces-01-8.jpg";
import exp2     from "../assets/images/destination/Hatton/feathured-experinces-02-8.jpg";
import exp3     from "../assets/images/destination/Hatton/feathured-experinces-03-3.jpg";
import slider1  from "../assets/images/destination/Hatton/sliders-01-8.jpg";
import slider2  from "../assets/images/destination/Hatton/sliders-02-8.jpg";
import wildImg  from "../assets/images/destination/Hatton/wild.jpg";
import blog1Img from "../assets/images/destination/Hatton/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img from "../assets/images/destination/Hatton/ECWxJW_Vil011.jpg";

// ── Jetwing brand SVG dot ──────────────────────────────────────────
function JetwingDot({ size = 14 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.93)}
      viewBox="0 0 15 13"
      fill="none"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    >
      <path fillRule="evenodd" clipRule="evenodd"
        d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z"
        fill="#FCB900"/>
      <path fillRule="evenodd" clipRule="evenodd"
        d="M6.83692 5.44041C10.6498 5.83187 13.6739 7.65865 13.6739 9.61591C13.6739 11.5732 10.5183 13.0085 6.83692 12.7475C3.02402 12.3561 0 10.5293 0 8.57204C0 6.61477 3.02402 5.17944 6.83692 5.44041Z"
        fill="#E30079"/>
    </svg>
  );
}

// ── Data ───────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    id: 1,
    title: "Adam's Peak Sunrise",
    desc: "Climb the holy mountain of Adam's Peak to watch the sunrise and the incredible sight of its triangular shadow falling across the sky.",
    img: exp1,
  },
  {
    id: 2,
    title: "Kayaking on Castlereagh",
    desc: "Take a kayak out on the tranquil castlereagh Reservoir surrounded by high mountains; and enjoy the breathtaking scenery and a sense of serenity.",
    img: exp2,
  },
  {
    id: 3,
    title: "Warleigh Church",
    desc: "Step into this old British church and step back in time to 1878. The period interior remains mostly unchanged, even the views outside.",
    img: exp3,
  },
];

const GALLERY = [slider1, slider2];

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
export default function HattonPage() {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const prevSlide = () => setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () => setGalleryIdx((i) => (i + 1) % GALLERY.length);

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @keyframes htScrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes htHeroFade {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── INTRO ── */
        .ht-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 1024px) { .ht-intro-grid { gap: 40px; } }
        @media (max-width: 768px) {
          .ht-intro-grid { grid-template-columns: 1fr; gap: 24px; }
          .ht-intro-map  { order: 1; }
          .ht-intro-text { order: 2; }
        }

        /* ── EXPERIENCES ── */
        .ht-exp-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 28px; }
        @media (max-width: 900px) { .ht-exp-grid { grid-template-columns: repeat(2,1fr); gap: 20px; } }
        @media (max-width: 560px) { .ht-exp-grid { grid-template-columns: 1fr; gap: 16px; } }

        /* ── GALLERY ── */
        .ht-gallery { height: clamp(220px, 50vw, 640px); }

        /* ── BLOG — left text + right 2 cards (same as original site) ── */
        .ht-blog-inner {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 56px;
          align-items: start;
          max-width: 1300px;
          margin: 0 auto;
        }
        @media (max-width: 900px) {
          .ht-blog-inner { grid-template-columns: 1fr; gap: 36px; }
        }
        .ht-blog-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 640px) { .ht-blog-cards { grid-template-columns: 1fr; } }

        /* ── PADDING ── */
        .ht-pad { padding: 80px 60px; max-width: 1300px; margin: 0 auto; }
        @media (max-width: 1024px) { .ht-pad { padding: 60px 32px; } }
        @media (max-width: 600px)  { .ht-pad { padding: 40px 20px; } }

        .ht-blog-outer { padding: 80px 60px; }
        @media (max-width: 1024px) { .ht-blog-outer { padding: 60px 32px; } }
        @media (max-width: 600px)  { .ht-blog-outer { padding: 48px 20px; } }

        .ht-breadcrumb { padding: 14px 60px; }
        @media (max-width: 1024px) { .ht-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .ht-breadcrumb { padding: 12px 20px; } }

        /* ── MISC ── */
        .ht-scroll-ind { display: flex; }
        @media (max-width: 600px) { .ht-scroll-ind { display: none; } }

        .ht-map-img { width: 100%; display: block; object-fit: cover; object-position: center top; }
        @media (max-width: 768px) { .ht-map-img { max-height: 400px; } }

        .ht-exp-img  { height: 210px; overflow: hidden; }
        .ht-blog-img { height: 200px; overflow: hidden; }
        @media (max-width: 560px) { .ht-exp-img { height: 190px; } .ht-blog-img { height: 180px; } }

        /* ── HOVER ── */
        .ht-exp-card, .ht-blog-card { transition: box-shadow .3s, transform .3s; }
        .ht-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,.13) !important; transform: translateY(-4px); }
        .ht-blog-card:hover { box-shadow: 0 10px 36px rgba(0,0,0,.16) !important; transform: translateY(-4px); }
        .ht-zoom { transition: transform .55s ease; }
        .ht-exp-card:hover  .ht-zoom,
        .ht-blog-card:hover .ht-zoom { transform: scale(1.06); }
        .ht-read-more:hover { gap: 10px !important; }

        .ht-hero-btn { transition: background .2s; }
        .ht-hero-btn:hover { background: rgba(255,255,255,0.4) !important; }
      `}</style>

      {/* ════════════════ HERO ════════════════ */}
      <section style={{
        position: "relative", width: "100%", height: "100vh",
        minHeight: 480, overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <img src={heroImg} alt="Hatton"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.62) 100%)",
          zIndex: 1,
        }} />

        {/* SCROLL indicator */}
        <div className="ht-scroll-ind" style={{
          position: "absolute", right: 0, top: 0, bottom: 0,
          width: 50, zIndex: 3,
          flexDirection: "column", alignItems: "center", justifyContent: "flex-end",
          paddingBottom: 32, gap: 14, pointerEvents: "none",
        }}>
          <span style={{
            writingMode: "vertical-rl", color: "#fff", fontSize: 10,
            letterSpacing: "0.28em", fontWeight: 700, opacity: 0.85,
            textTransform: "uppercase", userSelect: "none",
          }}>SCROLL</span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div style={{
              position: "absolute", left: 0, width: "100%", height: "35%",
              background: "rgba(255,255,255,0.95)",
              animation: "htScrollLine 1.5s ease-in-out infinite",
            }} />
          </div>
        </div>

        {/* Hero caption */}
        <div style={{
          position: "relative", zIndex: 2,
          textAlign: "center", padding: "0 20px",
          animation: heroVisible ? "htHeroFade 1s ease forwards" : "none",
          opacity: heroVisible ? 1 : 0,
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 6vw, 80px)",
            fontWeight: 400, color: "#fff", margin: 0, lineHeight: 1.1,
            textShadow: "0 2px 14px rgba(0,0,0,0.3)",
          }}>
            Where the Clocks Seem Reversed
          </h1>
          <p style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(11px, 1.6vw, 18px)",
            color: "#fff", marginTop: 16,
            letterSpacing: "0.18em",
            textShadow: "0 1px 8px rgba(0,0,0,0.25)",
          }}>
            HATTON
          </p>
        </div>
      </section>

      {/* ════════════════ BREADCRUMB ════════════════ */}
      <div className="ht-breadcrumb" style={{
        borderBottom: "1px solid #eaeaea",
        display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
      }}>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#666", textDecoration: "none" }}>
          <JetwingDot size={14} /><span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <Link to="/destinations" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>Destinations</Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Hatton</span>
      </div>

      {/* ════════════════ INTRO — Text LEFT, Map RIGHT ════════════════ */}
      <div className="ht-pad">
        <div className="ht-intro-grid">

          {/* LEFT — text */}
          <div className="ht-intro-text" style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>
                The heart of Sri Lanka's tea country
              </span>
            </div>
            <p style={{ fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>
              Where the clocks seem reversed
            </p>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 56px)",
              fontWeight: 700, color: "#111", margin: 0, lineHeight: 1.15,
            }}>
              Hatton
            </h1>
            <div style={{ width: 48, height: 2, background: "linear-gradient(to right, #adab3f, #e30079)" }} />
            <p style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              The legacy of colonial plantations, traditions and lifestyles live on here, in the home of Ceylon
              Tea. Hatton was a busy hill station during the colonial era and continues to be so. At over 4000
              feet above sea level, the climate is cool, and many planter's bungalows now serve as hotels and
              guest houses offering a total 'tea experience' — giving good insights to the process of tea from
              leaf to cup.
            </p>
            <p style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: 1.9, color: "#555", margin: 0 }}>
              Apart from the tea plantations, the town is best known as a getaway to{" "}
              <strong>Adam's Peak</strong> and the Sinharaja rain forest reserve.
            </p>
          </div>

          {/* RIGHT — map image */}
          <div className="ht-intro-map" style={{ overflow: "hidden" }}>
            <img src={mapImg} alt="Hatton Sri Lanka Map" className="ht-map-img" />
          </div>

        </div>
      </div>

      {/* ════════════════ FEATURED EXPERIENCES ════════════════ */}
      <section style={{ background: "#f8f8f6" }}>
        <div className="ht-pad">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={14} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#555" }}>Things to do</span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(22px, 3.5vw, 44px)",
              fontWeight: 700, color: "#111", margin: "0 0 6px",
            }}>
              FEATURED EXPERIENCES
            </h2>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(15px, 2vw, 24px)",
              fontWeight: 400, fontStyle: "italic", color: "#777", margin: 0,
            }}>
              in Hatton
            </h3>
          </div>

          <div className="ht-exp-grid">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="ht-exp-card"
                style={{ background: "#fff", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>
                <div className="ht-exp-img">
                  <img src={exp.img} alt={exp.title} className="ht-zoom"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: "24px 26px 28px" }}>
                  <h4 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(17px, 1.8vw, 22px)",
                    fontWeight: 600, color: "#111", margin: "0 0 12px",
                  }}>
                    {exp.title}
                  </h4>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: "#666", margin: 0 }}>{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ GALLERY SLIDER ════════════════ */}
      <section className="ht-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img key={i} src={src} alt="Hatton gallery"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover",
              opacity: i === galleryIdx ? 1 : 0,
              transition: "opacity 0.7s ease",
            }}
          />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.05)" }} />

        {/* nav buttons */}
        <div style={{
          position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 10, zIndex: 10,
        }}>
          <button className="ht-hero-btn" onClick={prevSlide} aria-label="Previous"
            style={{
              width: 42, height: 42, borderRadius: "50%",
              background: "rgba(255,255,255,0.22)",
              border: "1.5px solid rgba(255,255,255,0.7)",
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
            }}>
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button onClick={nextSlide} aria-label="Next"
            style={{
              width: 42, height: 42, borderRadius: "50%",
              background: "#adab3f", border: "none",
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
            }}>
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none">
              <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ════════════════ BLOG SECTION ════════════════
           Layout: dark overlay BG (wild.jpg)
           Left col  → tagline + title + subtitle + Read More link
           Right col → 2 blog cards side by side
      ══════════════════════════════════════════════ */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        {/* Background image */}
        <img src={wildImg} alt=""
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center", pointerEvents: "none",
          }}
        />
        {/* Dark overlay — same green-dark tint as original */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(20, 30, 18, 0.78)",
        }} />

        <div className="ht-blog-outer" style={{ position: "relative", zIndex: 2 }}>
          <div className="ht-blog-inner">

            {/* LEFT — text block */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <JetwingDot size={14} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>
                  Journey Beyond the Guidebooks
                </span>
              </div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(26px, 3.5vw, 44px)",
                fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.15,
              }}>
                Our Blog
              </h2>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(14px, 1.8vw, 22px)",
                fontWeight: 400, color: "rgba(255,255,255,0.65)", margin: 0,
              }}>
                Local Insights, Hidden Gems and Travel Tales
              </h3>
              <a
                href="https://jetwingtravels.com/blog/"
                target="_blank"
                rel="noopener noreferrer"
                className="ht-read-more"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 14, fontWeight: 700, color: "#adab3f",
                  textDecoration: "none", marginTop: 4, transition: "gap 0.2s",
                }}
              >
                Read More
                <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
                  <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
            </div>

            {/* RIGHT — 2 blog cards */}
            <div className="ht-blog-cards">
              {BLOGS.map((b) => (
                <a key={b.id} href={b.link} target="_blank" rel="noopener noreferrer"
                  className="ht-blog-card"
                  style={{
                    display: "block", background: "#fff",
                    overflow: "hidden", textDecoration: "none",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.18)",
                  }}
                >
                  <div className="ht-blog-img">
                    <img src={b.img} alt={b.title} className="ht-zoom"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ padding: "18px 20px 22px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                      <JetwingDot size={12} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#adab3f" }}>{b.category}</span>
                    </div>
                    <h4 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(15px, 1.5vw, 19px)",
                      fontWeight: 600, color: "#111",
                      margin: "0 0 6px", lineHeight: 1.35,
                    }}>
                      {b.title}
                    </h4>
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#adab3f", margin: "0 0 8px" }}>
                      Published on {b.date}
                    </p>
                    <p style={{ fontSize: 12, lineHeight: 1.75, color: "#777", margin: "0 0 12px" }}>
                      {b.desc}
                    </p>
                    <div className="ht-read-more" style={{
                      display: "inline-flex", alignItems: "center", gap: 5,
                      fontSize: 12, fontWeight: 700, color: "#adab3f", transition: "gap 0.2s",
                    }}>
                      Read More
                      <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
                        <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}