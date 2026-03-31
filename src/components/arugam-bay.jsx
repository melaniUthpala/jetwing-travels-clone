import { useState, useEffect } from "react";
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

// ── Data ───────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    id: 1,
    title: "Kumana National Park",
    desc: "Located at the eastern edge of Yala, Kumana is renowned for large flocks of migratory waterfowl and wading birds – a paradise for birdwatchers.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/05/Kumana-National-Park_800x500.jpg",
  },
  {
    id: 2,
    title: "Learn Surfing",
    desc: "If you fancy your turn on the board, there are many surf schools and qualified instructors to help you hit the waves safely.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/05/Aerial-view-of-surfers.jpg",
  },
  {
    id: 3,
    title: "Kudumbigala Sanctuary",
    desc: "This isolated monastic complex built in 246 BC offers scenic views. 26 km south, the drive alongside the jungle is rather exciting too.",
    img: "https://jetwingtravels.com/wp-content/uploads/2023/05/kudumbigala.jpg",
  },
];

const GALLERY = [
  "https://jetwingtravels.com/wp-content/uploads/2023/08/fisherman.jpg",
  "https://jetwingtravels.com/wp-content/uploads/2023/08/boats.jpg",
];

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
export default function ArugamBayPage() {
  const [galleryIdx, setGalleryIdx] = useState(0);

  const prevSlide = () => setGalleryIdx((i) => (i === 0 ? GALLERY.length - 1 : i - 1));
  const nextSlide = () => setGalleryIdx((i) => (i === GALLERY.length - 1 ? 0 : i + 1));

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @keyframes abScrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }

        /* ════ INTRO: text LEFT, map RIGHT ════ */
        .ab-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 1024px) { .ab-intro-grid { gap: 40px; } }
        @media (max-width: 768px) {
          .ab-intro-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          /* mobile: map first, then text */
          .ab-intro-map  { order: 1; }
          .ab-intro-text { order: 2; }
        }

        /* ════ EXPERIENCES ════ */
        .ab-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        @media (max-width: 900px) { .ab-exp-grid { grid-template-columns: repeat(2,1fr); gap: 20px; } }
        @media (max-width: 560px) { .ab-exp-grid { grid-template-columns: 1fr; gap: 16px; } }

        /* ════ GALLERY height ════ */
        .ab-gallery { height: clamp(220px, 50vw, 640px); }

        /* ════ BLOG cards ════ */
        .ab-blog-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          max-width: 960px;
          margin: 0 auto;
        }
        @media (max-width: 640px) { .ab-blog-cards { grid-template-columns: 1fr; } }

        /* ════ Section padding ════ */
        .ab-pad {
          padding: 80px 60px;
          max-width: 1300px;
          margin: 0 auto;
        }
        @media (max-width: 1024px) { .ab-pad { padding: 60px 32px; } }
        @media (max-width: 600px)  { .ab-pad { padding: 40px 20px; } }

        .ab-blog-outer { padding: 80px 60px; }
        @media (max-width: 1024px) { .ab-blog-outer { padding: 60px 32px; } }
        @media (max-width: 600px)  { .ab-blog-outer { padding: 48px 20px; } }

        /* ════ Breadcrumb ════ */
        .ab-breadcrumb { padding: 14px 60px; }
        @media (max-width: 1024px) { .ab-breadcrumb { padding: 14px 32px; } }
        @media (max-width: 600px)  { .ab-breadcrumb { padding: 12px 20px; } }

        /* ════ SCROLL indicator — hide on small screens ════ */
        .ab-scroll-ind { display: flex; }
        @media (max-width: 600px) { .ab-scroll-ind { display: none; } }

        /* ════ Map image height ════ */
        .ab-map-img {
          width: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }
        @media (max-width: 768px) { .ab-map-img { max-height: 400px; } }

        /* ════ Exp card image ════ */
        .ab-exp-img  { height: 260px; overflow: hidden; }
        .ab-blog-img { height: 220px; overflow: hidden; }
        @media (max-width: 560px) {
          .ab-exp-img  { height: 200px; }
          .ab-blog-img { height: 180px; }
        }

        /* ════ Hover effects ════ */
        .ab-exp-card  { transition: box-shadow 0.3s, transform 0.3s; }
        .ab-blog-card { transition: box-shadow 0.3s, transform 0.3s; }
        .ab-exp-card:hover  { box-shadow: 0 12px 40px rgba(0,0,0,0.13) !important; transform: translateY(-4px); }
        .ab-blog-card:hover { box-shadow: 0 10px 36px rgba(0,0,0,0.16) !important; transform: translateY(-4px); }
        .ab-zoom { transition: transform 0.55s ease; }
        .ab-exp-card:hover  .ab-zoom,
        .ab-blog-card:hover .ab-zoom { transform: scale(1.06); }

        .ab-read-more:hover { gap: 10px !important; }
      `}</style>

      {/* ════════════════ HERO — full-screen drone shot, NO text ════════════════ */}
      <section style={{
        position: "relative", width: "100%", height: "100vh", minHeight: 400,
        overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <img
          src="https://jetwingtravels.com/wp-content/uploads/2023/08/Aerial-view-of-surfers-arugambay.jpg"
          alt="Arugam Bay"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        {/* very light overlay — keep the teal ocean vibrant */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.18) 60%, rgba(0,0,0,0.45) 100%)",
        }} />

        {/* SCROLL indicator — right edge */}
        <div className="ab-scroll-ind" style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 50, zIndex: 3,
          flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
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
              animation: "abScrollLine 1.5s ease-in-out infinite",
            }} />
          </div>
        </div>
      </section>

      {/* ════════════════ BREADCRUMB ════════════════ */}
      <div className="ab-breadcrumb" style={{
        borderBottom: "1px solid #eaeaea",
        display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
      }}>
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
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Arugam Bay</span>
      </div>

      {/* ════════════════ INTRO — text LEFT, map RIGHT ════════════════ */}
      <div className="ab-pad">
        <div className="ab-intro-grid">

          {/* LEFT — text */}
          <div className="ab-intro-text" style={{ display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#444" }}>
                The 'coolest' surfing spot in Sri Lanka
              </span>
            </div>

            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>
              Where waves meet happy places
            </p>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(30px, 4.5vw, 62px)",
              fontWeight: 900, color: "#111", margin: 0, lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}>
              Arugam Bay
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
              Unspoilt beaches and magnificent waves: it's the ultimate 'hangout' for surfers and
              travellers from around the world. Located on the South Eastern shoreline, 'the Bay' is
              possibly the 'coolest' little seaside town in Sri Lanka. Famed as one of the top ten
              surfing spots in the world, it attracts big talent. With several local and international
              events taking place in <strong>Arugam Bay,</strong> the{" "}
              <strong>best time to visit</strong> would be May to August during the season.
            </p>

            <p style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 16px)",
              lineHeight: 1.9, color: "#555", margin: 0,
            }}>
              Apart from the waves, there is the lagoon, river, mangroves, jungle, rice fields and
              dunes to explore too.
            </p>
          </div>

          {/* RIGHT — Sri Lanka map */}
          <div className="ab-intro-map" style={{ overflow: "hidden" }}>
            <img
              src="https://jetwingtravels.com/wp-content/uploads/2023/08/Arugambay-1100x1380-3.jpg"
              alt="Sri Lanka map — Arugam Bay location"
              className="ab-map-img"
            />
          </div>

        </div>
      </div>

      {/* ════════════════ FEATURED EXPERIENCES ════════════════ */}
      <section style={{ background: "#f8f8f6" }}>
        <div className="ab-pad">
          {/* heading */}
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
                Things to do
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
              in Arugam Bay
            </h3>
          </div>

          <div className="ab-exp-grid">
            {EXPERIENCES.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ GALLERY SLIDER ════════════════ */}
      <section className="ab-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Arugam Bay gallery"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover",
              opacity: i === galleryIdx ? 1 : 0,
              transition: "opacity 0.7s ease",
            }}
          />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.05)" }} />

        {/* nav buttons — right side */}
        <div style={{
          position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 10, zIndex: 10,
        }}>
          <button
            onClick={prevSlide}
            aria-label="Previous"
            style={{
              width: 42, height: 42, borderRadius: "50%",
              background: "rgba(255,255,255,0.22)",
              border: "1.5px solid rgba(255,255,255,0.7)",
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
              width: 42, height: 42, borderRadius: "50%",
              background: "#adab3f", border: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none">
              <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ════════════════ BLOG SECTION ════════════════ */}
      <section style={{ position: "relative", overflow: "hidden", background: "#fff" }}>
        {/* bg image — subtle, full width */}
        <img
          src="https://jetwingtravels.com/wp-content/uploads/2023/08/wild.jpg"
          alt=""
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.09,
            pointerEvents: "none",
          }}
        />

        <div className="ab-blog-outer" style={{ position: "relative", zIndex: 2 }}>
          {/* Centered heading */}
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
              <JetwingDot size={14} />
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
                Journey Beyond the Guidebooks
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px, 3.5vw, 44px)",
              fontWeight: 700, color: "#111", margin: "0 0 10px",
            }}>
              Our Blog
            </h2>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(14px, 2vw, 22px)",
              fontWeight: 400, color: "#555", margin: "0 0 18px",
            }}>
              Local Insights, Hidden Gems and Travel Tales
            </h3>
            <a
              href="https://jetwingtravels.com/blog/"
              target="_blank"
              rel="noopener noreferrer"
              className="ab-read-more"
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                fontFamily: "'Raleway', sans-serif", fontSize: 14,
                fontWeight: 700, color: "#adab3f", textDecoration: "none",
                transition: "gap 0.2s",
              }}
            >
              Read More
              <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
                <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* 2 blog cards */}
          <div className="ab-blog-cards">
            {BLOGS.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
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
      className="ab-exp-card"
      style={{
        background: "#fff",
        overflow: "hidden",
        boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
      }}
    >
      <div className="ab-exp-img">
        <img
          src={exp.img}
          alt={exp.title}
          className="ab-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "24px 26px 28px" }}>
        <h4 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(17px, 1.8vw, 22px)",
          fontWeight: 600, color: "#111",
          margin: "0 0 14px", lineHeight: 1.25,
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
      className="ab-blog-card"
      style={{
        display: "block",
        background: "#fff",
        overflow: "hidden",
        textDecoration: "none",
        boxShadow: "0 2px 16px rgba(0,0,0,0.09)",
      }}
    >
      <div className="ab-blog-img">
        <img
          src={blog.img}
          alt={blog.title}
          className="ab-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "20px 22px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <JetwingDot size={12} />
          <span style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 12, fontWeight: 600, color: "#555",
          }}>
            {blog.category}
          </span>
        </div>
        <h4 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(16px, 1.6vw, 20px)",
          fontWeight: 600, color: "#111",
          margin: "0 0 6px", lineHeight: 1.35,
        }}>
          {blog.title}
        </h4>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 12, fontWeight: 600, color: "#adab3f", margin: "0 0 10px",
        }}>
          Published on {blog.date}
        </p>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: 13, lineHeight: 1.75, color: "#777", margin: "0 0 14px",
        }}>
          {blog.desc}
        </p>
        <div
          className="ab-read-more"
          style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            fontFamily: "'Raleway', sans-serif",
            fontSize: 13, fontWeight: 700, color: "#adab3f",
          }}
        >
          Read More
          <svg width="10" height="10" viewBox="0 0 14 12" fill="none">
            <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </a>
  );
}