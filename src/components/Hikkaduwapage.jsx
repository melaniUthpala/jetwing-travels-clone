import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ── Vite image imports ─────────────────────────────────────────────
import heroBanner from "../assets/images/destination/hikkaduwa/HikkaduwaHeadBanner-01-scaled.jpg";
import introMap from "../assets/images/destination/hikkaduwa/Hikkaduwa-1100x1380-1.jpg";
import expSnorkelling from "../assets/images/destination/hikkaduwa/Trincomalee-feathured-experinces-01-1.jpg";
import expBoat from "../assets/images/destination/hikkaduwa/Glass-Bottom-Boat-Ride-2.jpg";
import expTurtle from "../assets/images/destination/hikkaduwa/Benthota-Feathured-Experinces-03-1.jpg";
import gallerySlide1 from "../assets/images/destination/hikkaduwa/Sliders-01-1.jpg";
import gallerySlide2 from "../assets/images/destination/hikkaduwa/Sliders-02.jpg";
import blogWild from "../assets/images/destination/hikkaduwa/wild.jpg";
import blogImg1 from "../assets/images/destination/hikkaduwa/man-go-to-the-waterfall-in-the-forest.jpg";
import blogImg2 from "../assets/images/destination/hikkaduwa/ECWxJW_Vil011-scaled.jpg";

// ── Jetwing brand SVG dot ──────────────────────────────────────────
function JetwingDot({ size = 14 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.93)}
      viewBox="0 0 15 13"
      fill="none"
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
      }}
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

// ── Data ───────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    id: 1,
    title: "Snorkelling and Coral Reefs",
    desc: "Dive down to a calm undersea world where over 60 species of corals, 170 species of reef fish and other marine life thrive.",
    img: expSnorkelling,
  },
  {
    id: 2,
    title: "Glass Bottom Boat Ride",
    desc: "If you don't fancy getting in the water, a glass bottom boat is the best way to witness the wonders of underwater life.",
    img: expBoat,
  },
  {
    id: 3,
    title: "Hikkaduwa Turtle Hatchery",
    desc: "Spend some quality time with baby turtles and support a project that's dedicated to study, care for and protect Sri Lanka's turtle species.",
    img: expTurtle,
  },
];

const GALLERY = [gallerySlide1, gallerySlide2];

const BLOGS = [
  {
    id: 1,
    title: "Unravelling the Secrets of Unexplored Destinations",
    category: "Sri Lanka Travel",
    date: "28 Feb 2023",
    desc: "Explore the alluring allure of Sri Lanka's hidden gems on a journey...",
    img: blogImg1,
    link: "https://jetwingtravels.com/unravelling-the-secrets-of-unexplored-destinations/",
  },
  {
    id: 2,
    title: "Exploring Sri Lanka's Flavourful Tapestry",
    category: "Sri Lanka Travel",
    date: "16 Sep 2023",
    desc: "Set out on a culinary tour through Sri Lanka's diverse landscapes, where...",
    img: blogImg2,
    link: "https://jetwingtravels.com/exploring-sri-lankas-flavourful-tapestry/",
  },
];

// ══════════════════════════════════════════════════════════════════
export default function HikkaduwaPage() {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const prevSlide = () =>
    setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () =>
    setGalleryIdx((i) => (i === GALLERY.length - 1 ? 0 : i + 1));

  return (
    <div
      style={{
        fontFamily: "'Raleway', sans-serif",
        color: "#111",
        background: "#fff",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @keyframes scrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hk-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        @media (max-width: 1024px) { .hk-intro-grid { gap: 40px; } }
        @media (max-width: 768px) {
          .hk-intro-grid { grid-template-columns: 1fr; gap: 28px; }
          .hk-intro-text { order: 1; }
          .hk-intro-map  { order: 2; }
        }

        .hk-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        @media (max-width: 900px) { .hk-exp-grid { grid-template-columns: repeat(2,1fr); gap: 20px; } }
        @media (max-width: 580px) { .hk-exp-grid { grid-template-columns: 1fr; gap: 16px; } }

        .hk-gallery { height: clamp(220px, 50vw, 640px); }

        .hk-blog-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 900px) { .hk-blog-grid { grid-template-columns: 1fr; gap: 32px; } }

        .hk-blog-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        @media (max-width: 580px) { .hk-blog-cards { grid-template-columns: 1fr; } }

        .hk-section-pad { padding: 80px 60px; max-width: 1300px; margin: 0 auto; }
        @media (max-width: 1024px) { .hk-section-pad { padding: 60px 32px; } }
        @media (max-width: 600px)  { .hk-section-pad { padding: 40px 20px; } }

        .hk-breadcrumb { padding: 14px 60px; }
        @media (max-width: 1024px) { .hk-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .hk-breadcrumb { padding: 12px 20px; } }

        .hk-scroll-ind { display: flex; }
        @media (max-width: 600px) { .hk-scroll-ind { display: none; } }

        .hk-map-img { width: 100%; height: auto; display: block; }
        @media (max-width: 768px) { .hk-map-img { max-width: 340px; margin: 0 auto; } }

        .hk-exp-img { height: 210px; }
        @media (max-width: 580px) { .hk-exp-img { height: 200px; } }

        .hk-blog-img { height: 200px; }
        @media (max-width: 580px) { .hk-blog-img { height: 200px; } }

        .hk-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,0.14) !important; transform: translateY(-4px); }
        .hk-blog-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.18) !important; transform: translateY(-4px); }
        .hk-exp-card:hover .hk-zoom,
        .hk-blog-card:hover .hk-zoom { transform: scale(1.06); }
        .hk-exp-card, .hk-blog-card { transition: box-shadow 0.3s ease, transform 0.3s ease; }
        .hk-zoom { transition: transform 0.55s ease; }
        .hk-read-more:hover { gap: 10px !important; }
        .hk-nav-prev:hover { border-color: #adab3f !important; background: rgba(173,171,63,0.15) !important; }
        .hk-nav-next:hover { background: #8c8a01 !important; }
      `}</style>

      {/* ════ HERO ════ */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 480,
          overflow: "hidden",
        }}
      >
        <img
          src={heroBanner}
          alt="Hikkaduwa stilt fishermen"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.22) 40%, rgba(0,0,0,0.55) 100%)",
            zIndex: 1,
          }}
        />

        {/* Scroll indicator */}
        <div
          className="hk-scroll-ind"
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
          <div
            style={{
              position: "relative",
              width: 1,
              height: 72,
              background: "rgba(255,255,255,0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "35%",
                background: "rgba(255,255,255,0.95)",
                animation: "scrollLine 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* ════ BREADCRUMB ════ */}
      <div
        className="hk-breadcrumb"
        style={{
          borderBottom: "1px solid #eaeaea",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "#666",
            textDecoration: "none",
          }}
        >
          <JetwingDot size={14} />
          <span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#e30079",
            display: "inline-block",
          }}
        />
        <Link
          to="/destinations"
          style={{ fontSize: 13, color: "#666", textDecoration: "none" }}
        >
          Destinations
        </Link>
        <span
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#e30079",
            display: "inline-block",
          }}
        />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>
          Hikkaduwa
        </span>
      </div>

      {/* ════ INTRO ════ */}
      <div className="hk-section-pad">
        <div className="hk-intro-grid">

          {/* LEFT — text */}
          <div
            className="hk-intro-text"
            style={{ display: "flex", flexDirection: "column", gap: 18 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#444",
                }}
              >
                The chill pill of the South Coast
              </span>
            </div>

            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: 13,
                color: "#888",
                fontWeight: 500,
                margin: 0,
              }}
            >
              Where the party never ends
            </p>

            <h1
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "clamp(32px, 5vw, 60px)",
                fontWeight: 800,
                color: "#111",
                margin: 0,
                lineHeight: 1.05,
                letterSpacing: "-0.5px",
              }}
            >
              HIKKADUWA
            </h1>

            <div
              style={{
                width: 48,
                height: 2,
                background: "linear-gradient(to right, #adab3f, #e30079)",
              }}
            />

            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                lineHeight: 1.9,
                color: "#555",
                margin: 0,
              }}
            >
              A popular beach destination for both locals and visitors,
              Hikkaduwa or 'Hikka' as it is known by many, is especially
              sought after by travellers who want a vacation with a party
              vibe. When it comes to a lively atmosphere 'Hikka' has plenty
              to offer with many cafes, restaurants and bars with good food
              and great music. Action extends to the water too: snorkelling
              and diving amongst the corals, schools of tropical fish and old
              shipwrecks.
            </p>

            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                lineHeight: 1.9,
                color: "#555",
                margin: 0,
              }}
            >
              The surf off Hikka bay is also regarded as one of the best
              surfing spots in the island.
            </p>
          </div>

          {/* RIGHT — Sri Lanka map */}
          <div
            className="hk-intro-map"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={introMap}
              alt="Sri Lanka map — Hikkaduwa location"
              className="hk-map-img"
            />
          </div>

        </div>
      </div>

      {/* ════ FEATURED EXPERIENCES ════ */}
      <section style={{ background: "#fff", padding: 0 }}>
        <div className="hk-section-pad" style={{ paddingTop: 0 }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginBottom: 14,
              }}
            >
              <JetwingDot size={14} />
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#555",
                }}
              >
                Things to do
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3.5vw, 44px)",
                fontWeight: 700,
                color: "#111",
                margin: "0 0 6px",
                letterSpacing: "0.05em",
              }}
            >
              FEATURED EXPERIENCES
            </h2>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(15px, 2vw, 24px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#777",
                margin: 0,
              }}
            >
              in Hikkaduwa
            </h3>
          </div>

          <div className="hk-exp-grid">
            {EXPERIENCES.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* ════ GALLERY SLIDER ════ */}
      <section
        className="hk-gallery"
        style={{ position: "relative", width: "100%", overflow: "hidden" }}
      >
        {GALLERY.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Hikkaduwa gallery ${i + 1}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              opacity: i === galleryIdx ? 1 : 0,
              transition: "opacity 0.7s ease",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.06)",
          }}
        />

        {/* Nav */}
        <div
          style={{
            position: "absolute",
            right: 24,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            zIndex: 10,
          }}
        >
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hk-nav-prev"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              border: "1.5px solid rgba(255,255,255,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "border-color 0.2s, background 0.2s",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path
                d="M13 6H1M1 6L6 1M1 6L6 11"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="hk-nav-next"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "#adab3f",
              border: "1.5px solid #adab3f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path
                d="M1 6H13M13 6L8 1M13 6L8 11"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* ════ BLOG SECTION ════ */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <img
          src={blogWild}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.12,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 60%, rgba(255,255,255,0.5) 100%)",
          }}
        />

        <div
          className="hk-section-pad"
          style={{ position: "relative", zIndex: 10 }}
        >
          <div className="hk-blog-grid">
            {/* Left */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <JetwingDot size={14} />
                <span
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#666",
                  }}
                >
                  Journey Beyond the Guidebooks
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(24px, 3vw, 40px)",
                  fontWeight: 700,
                  color: "#111",
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Our Blog
              </h2>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(13px, 1.5vw, 20px)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "#777",
                  margin: 0,
                }}
              >
                Local Insights, Hidden Gems and Travel Tales
              </h3>

              <a
                href="https://jetwingtravels.com/blog/"
                target="_blank"
                rel="noopener noreferrer"
                className="hk-read-more"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#adab3f",
                  textDecoration: "none",
                  marginTop: 6,
                  transition: "gap 0.2s",
                }}
              >
                Read More
                <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
                  <path
                    d="M1 6H13M13 6L8 1M13 6L8 11"
                    stroke="#adab3f"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            </div>

            {/* Right — cards */}
            <div className="hk-blog-cards">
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
      className="hk-exp-card"
      style={{
        background: "#fff",
        overflow: "hidden",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        border: "1px solid #f0f0f0",
      }}
    >
      <div className="hk-exp-img" style={{ overflow: "hidden" }}>
        <img
          src={exp.img}
          alt={exp.title}
          className="hk-zoom"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
      <div style={{ padding: "28px 30px 32px" }}>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(17px, 1.8vw, 22px)",
            fontWeight: 600,
            color: "#111",
            margin: "0 0 14px",
            lineHeight: 1.3,
          }}
        >
          {exp.title}
        </h4>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 14,
            lineHeight: 1.8,
            color: "#666",
            margin: 0,
          }}
        >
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
      className="hk-blog-card"
      style={{
        display: "block",
        background: "#fff",
        overflow: "hidden",
        textDecoration: "none",
        boxShadow: "0 2px 16px rgba(0,0,0,0.10)",
        border: "1px solid #f0f0f0",
      }}
    >
      <div className="hk-blog-img" style={{ overflow: "hidden" }}>
        <img
          src={blog.img}
          alt={blog.title}
          className="hk-zoom"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
      <div style={{ padding: "22px 24px 26px" }}>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            fontWeight: 600,
            color: "#111",
            margin: "0 0 10px",
            lineHeight: 1.35,
          }}
        >
          {blog.title}
        </h4>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 6,
          }}
        >
          <JetwingDot size={12} />
          <span
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: "#444",
            }}
          >
            {blog.category}
          </span>
        </div>

        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: "#adab3f",
            margin: "0 0 10px",
          }}
        >
          Published on {blog.date}
        </p>

        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 13,
            lineHeight: 1.75,
            color: "#777",
            margin: "0 0 14px",
          }}
        >
          {blog.desc}
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "'Raleway', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            color: "#adab3f",
          }}
        >
          Read More
          <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
            <path
              d="M1 6H13M13 6L8 1M13 6L8 11"
              stroke="#adab3f"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </a>
  );
}