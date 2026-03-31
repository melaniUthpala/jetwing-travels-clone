import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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
      <path fillRule="evenodd" clipRule="evenodd" d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z" fill="#FCB900"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M6.83692 5.44041C10.6498 5.83187 13.6739 7.65865 13.6739 9.61591C13.6739 11.5732 10.5183 13.0085 6.83692 12.7475C3.02402 12.3561 0 10.5293 0 8.57204C0 6.61477 3.02402 5.17944 6.83692 5.44041Z" fill="#E30079"/>
    </svg>
  );
}

// ── Experiences data ───────────────────────────────────────────────
const EXPERIENCES = [
  {
    id: 1,
    title: "Sri Maha Bodhiya",
    desc: "Considered to be the oldest planted tree in the world with a recorded history, this sacred Bo tree dates back to 245 BC.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/08/jaya-sri-maha-bodhi-800-x-500.jpg",
  },
  {
    id: 2,
    title: "Ruwanweli Maha Seya",
    desc: "Built by King Dutugemunu around 140 BC, this giant stupa contains the largest collection of relics of Lord Buddha, and is highly venerated.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/08/Ruwanwelisaya-Stupa-Anuradhapura-golden-triangle-sri-lanka-800-x-500.jpg",
  },
  {
    id: 3,
    title: "Mihintale",
    desc: "Deemed the birthplace of Buddhism in Sri Lanka, this 500m tall outcrop features ancient stupas, a stone hewed stairway, and 68 cave dwellings.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/08/Mihintale-Anuradhapura-sri-lanka-800-x-500.jpg",
  },
];

// ── Gallery slides ─────────────────────────────────────────────────
const GALLERY = [
  "https://jetwingtravels.com/wp-content/uploads/2023/07/Mihinthale-1920-x-960-scaled.jpg",
  "https://jetwingtravels.com/wp-content/uploads/2023/07/Mihintale-1920-x-960.jpg",
];

// ── Blog posts ─────────────────────────────────────────────────────
const BLOGS = [
  {
    id: 1,
    title: "Unravelling the Secrets of Unexplored Destinations",
    category: "Sri Lanka Travel",
    date: "28 Feb 2023",
    desc: "Explore the alluring allure of Sri Lanka's hidden gems on a journey...",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/02/man-go-to-the-waterfall-in-the-forest.jpg",
    link: "https://jetwingtravels.com/unravelling-the-secrets-of-unexplored-destinations/",
  },
  {
    id: 2,
    title: "Exploring Sri Lanka's Flavourful Tapestry",
    category: "Sri Lanka Travel",
    date: "16 Sep 2023",
    desc: "Set out on a culinary tour through Sri Lanka's diverse landscapes, where...",
    img: "https://jetwingtravels.com/wp-content/uploads/2022/09/ECWxJW_Vil011-scaled.jpg",
    link: "https://jetwingtravels.com/exploring-sri-lankas-flavourful-tapestry/",
  },
];

// ══════════════════════════════════════════════════════════════════
export default function AnuradhapuraPage() {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const prevSlide = () => setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () => setGalleryIdx((i) => (i === GALLERY.length - 1 ? 0 : i + 1));

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @keyframes scrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── INTRO SECTION ── */
        .an-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        /* tablet */
        @media (max-width: 1024px) {
          .an-intro-grid { gap: 40px; }
        }
        /* mobile — stack: image first, then text */
        @media (max-width: 768px) {
          .an-intro-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        /* ── EXPERIENCES GRID ── */
        .an-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        @media (max-width: 900px) {
          .an-exp-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        }
        @media (max-width: 580px) {
          .an-exp-grid { grid-template-columns: 1fr; gap: 16px; }
        }

        /* ── GALLERY height ── */
        .an-gallery { height: clamp(220px, 50vw, 640px); }

        /* ── BLOG GRID ── */
        .an-blog-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .an-blog-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
        .an-blog-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        @media (max-width: 580px) {
          .an-blog-cards { grid-template-columns: 1fr; }
        }

        /* ── Section padding ── */
        .an-section-pad {
          padding: 80px 60px;
          max-width: 1300px;
          margin: 0 auto;
        }
        @media (max-width: 1024px) {
          .an-section-pad { padding: 60px 32px; }
        }
        @media (max-width: 600px) {
          .an-section-pad { padding: 40px 20px; }
        }

        /* ── Breadcrumb padding ── */
        .an-breadcrumb {
          padding: 14px 60px;
        }
        @media (max-width: 1024px) { .an-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .an-breadcrumb { padding: 12px 20px; } }

        /* ── Scroll indicator — hide on small screens ── */
        .an-scroll-ind {
          display: flex;
        }
        @media (max-width: 600px) {
          .an-scroll-ind { display: none; }
        }

        /* ── Image max-height ── */
        .an-intro-img {
          max-height: 680px;
          width: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        @media (max-width: 768px) {
          .an-intro-img { max-height: 380px; }
        }

        /* ── Exp card image ── */
        .an-exp-img { height: 210px; }
        @media (max-width: 580px) { .an-exp-img { height: 200px; } }

        /* ── Blog card image ── */
        .an-blog-img { height: 180px; }
        @media (max-width: 580px) { .an-blog-img { height: 200px; } }

        /* hover effects */
        .an-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,0.14) !important; transform: translateY(-4px); }
        .an-blog-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.18) !important; transform: translateY(-4px); }
        .an-exp-card:hover  .an-zoom,
        .an-blog-card:hover .an-zoom { transform: scale(1.06); }

        .an-exp-card, .an-blog-card {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .an-zoom { transition: transform 0.55s ease; }

        /* Read more link hover */
        .an-read-more:hover { gap: 10px !important; }
      `}</style>

      {/* ════════════════ HERO ════════════════ */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 480,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src="https://jetwingtravels.com/wp-content/uploads/2023/07/Mihinthale-1920-x-1080.jpg"
          alt="Anuradhapura"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        {/* overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.62) 100%)", zIndex: 1 }} />

        {/* SCROLL indicator — right side */}
        <div
          className="an-scroll-ind"
          style={{
            position: "absolute", right: 0, top: 0, bottom: 0,
            width: 50, zIndex: 3,
            flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
          }}
        >
          <span style={{
            writingMode: "vertical-rl", color: "#fff",
            fontSize: 10, letterSpacing: "0.28em", fontWeight: 700,
            opacity: 0.85, textTransform: "uppercase", userSelect: "none",
          }}>SCROLL</span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div style={{
              position: "absolute", left: 0, width: "100%", height: "35%",
              background: "rgba(255,255,255,0.95)",
              animation: "scrollLine 1.5s ease-in-out infinite",
            }} />
          </div>
        </div>

        {/* Hero caption */}
        <div
          style={{
            position: "relative", zIndex: 2,
            textAlign: "center", padding: "0 20px",
            animation: heroVisible ? "heroFade 1s ease forwards" : "none",
            opacity: heroVisible ? 1 : 0,
          }}
        >
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 6vw, 80px)",
            fontWeight: 400, color: "#fff", margin: 0, lineHeight: 1.1,
            textShadow: "0 2px 14px rgba(0,0,0,0.3)",
          }}>
            The Sacred City of Glory
          </h1>
          <p style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(11px, 1.6vw, 18px)",
            color: "#fff", marginTop: 16,
            letterSpacing: "0.18em",
            textShadow: "0 1px 8px rgba(0,0,0,0.25)",
          }}>
            ANURADHAPURA
          </p>
        </div>
      </section>

      {/* ════════════════ BREADCRUMB ════════════════ */}
      <div
        className="an-breadcrumb"
        style={{
          borderBottom: "1px solid #eaeaea",
          display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
        }}
      >
        <Link to="/" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 13, color: "#666", textDecoration: "none",
        }}>
          <JetwingDot size={14} />
          <span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <Link to="/destinations" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>Destinations</Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Anuradhapura</span>
      </div>

      {/* ════════════════ INTRO ════════════════ */}
      <div className="an-section-pad">
        <div className="an-intro-grid">

          {/* LEFT — image/map */}
          <div style={{ overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}>
            <img
              src="https://jetwingtravels.com/wp-content/uploads/2023/07/Anuradhapura-1100x1380-2.jpg"
              alt="Anuradhapura"
              className="an-intro-img"
            />
          </div>

          {/* RIGHT — text */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#444" }}>
                The first historical capital of ancient Lanka
              </span>
            </div>

            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>
              The Sacred City of Glory
            </p>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 56px)",
              fontWeight: 700, color: "#111", margin: 0, lineHeight: 1.15,
            }}>
              Anuradhapura
            </h1>

            <div style={{
              width: 48, height: 2,
              background: "linear-gradient(to right, #adab3f, #e30079)",
            }} />

            <p style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 16px)",
              lineHeight: 1.9, color: "#555", margin: 0,
            }}>
              The epicentre of Sinhalese civilization dating back to 4th century BC, Anuradhapura
              was the first historical capital of Sri Lanka, and its marvels still radiate greatness.
              Reigning for over a millennium, the kingdom had 117 rulers who built magnificent palaces,
              great reservoirs and irrigation systems, pleasure gardens, and Buddhist temples — some,
              amongst the biggest architectural creations of the ancient world, smaller in size only
              to the pyramids of Giza.
            </p>

            <p style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 16px)",
              lineHeight: 1.9, color: "#555", margin: 0,
            }}>
              The surviving ruins, and the restored temples and stupas are just a few of the{" "}
              <strong>places to visit in</strong> the sacred city of <strong>Anuradhapura</strong>.
            </p>
          </div>

        </div>
      </div>

      {/* ════════════════ FEATURED EXPERIENCES ════════════════ */}
      <section style={{ background: "#f8f8f6", padding: "0" }}>
        <div className="an-section-pad">
          {/* heading */}
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
                Things to see
              </span>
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
              in Anuradhapura
            </h3>
          </div>

          {/* cards */}
          <div className="an-exp-grid">
            {EXPERIENCES.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ GALLERY SLIDER ════════════════ */}
      <section className="an-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Anuradhapura gallery"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover",
              opacity: i === galleryIdx ? 1 : 0,
              transition: "opacity 0.7s ease",
            }}
          />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.08)" }} />

        {/* nav */}
        <div style={{
          position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 12, zIndex: 10,
        }}>
          <button
            onClick={prevSlide}
            aria-label="Previous"
            style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next"
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "#adab3f", border: "1px solid #adab3f",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ════════════════ BLOG SECTION ════════════════ */}
      <section style={{
        position: "relative", overflow: "hidden",
        background: "linear-gradient(135deg, #1a2a1a 0%, #1e3a1e 60%, #0f2a0f 100%)",
      }}>
        <img
          src="https://jetwingtravels.com/wp-content/uploads/2023/08/wild.jpg"
          alt=""
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.28,
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 100%)",
        }} />

        <div className="an-section-pad" style={{ position: "relative", zIndex: 10 }}>
          <div className="an-blog-grid">

            {/* Left — intro text */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <JetwingDot size={14} />
                <span style={{
                  fontFamily: "'Raleway', sans-serif", fontSize: 13,
                  fontWeight: 600, color: "rgba(255,255,255,0.75)",
                }}>
                  Journey Beyond the Guidebooks
                </span>
              </div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 3vw, 40px)",
                fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.2,
              }}>
                Our Blog
              </h2>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(13px, 1.5vw, 20px)",
                fontWeight: 400, color: "rgba(255,255,255,0.65)", margin: 0,
              }}>
                Local Insights, Hidden Gems and Travel Tales
              </h3>
              <a
                href="https://jetwingtravels.com/blog/"
                className="an-read-more"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontFamily: "'Raleway', sans-serif", fontSize: 14,
                  fontWeight: 700, color: "#adab3f", textDecoration: "none",
                  marginTop: 6, transition: "gap 0.2s",
                }}
              >
                Read More
                <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
                  <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
            </div>

            {/* Right — blog cards */}
            <div className="an-blog-cards">
              {BLOGS.map((b) => (
                <BlogCard key={b.id} blog={b} />
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

// ── Experience Card ────────────────────────────────────────────────
function ExperienceCard({ exp }) {
  return (
    <div
      className="an-exp-card"
      style={{
        background: "#fff",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
      }}
    >
      <div className="an-exp-img" style={{ overflow: "hidden" }}>
        <img
          src={exp.img}
          alt={exp.title}
          className="an-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "24px 26px 28px" }}>
        <h4 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(17px, 1.8vw, 22px)",
          fontWeight: 600, color: "#111",
          margin: "0 0 12px",
        }}>
          {exp.title}
        </h4>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 14, lineHeight: 1.8, color: "#666", margin: 0,
        }}>
          {exp.desc}
        </p>
      </div>
    </div>
  );
}

// ── Blog Card ──────────────────────────────────────────────────────
function BlogCard({ blog }) {
  return (
    <a
      href={blog.link}
      target="_blank"
      rel="noopener noreferrer"
      className="an-blog-card"
      style={{
        display: "block",
        background: "#fff",
        overflow: "hidden",
        textDecoration: "none",
        boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
      }}
    >
      <div className="an-blog-img" style={{ overflow: "hidden" }}>
        <img
          src={blog.img}
          alt={blog.title}
          className="an-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "18px 20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <JetwingDot size={12} />
          <span style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 12, fontWeight: 600, color: "#adab3f",
          }}>
            {blog.category}
          </span>
        </div>
        <h4 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 16, fontWeight: 600, color: "#111",
          margin: "0 0 6px", lineHeight: 1.35,
        }}>
          {blog.title}
        </h4>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 11, fontWeight: 600, color: "#adab3f", margin: "0 0 8px",
        }}>
          Published on {blog.date}
        </p>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 12, lineHeight: 1.75, color: "#777", margin: "0 0 12px",
        }}>
          {blog.desc}
        </p>
        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          fontFamily: "'Raleway', sans-serif",
          fontSize: 12, fontWeight: 700, color: "#adab3f",
        }}>
          Read More
          <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
            <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </a>
  );
}