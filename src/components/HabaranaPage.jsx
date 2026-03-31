import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ── Local image imports ────────────────────────────────────────────
import heroImg         from "../assets/images/destination/habarana/Habarana-1920x1080-3.jpg";
import mapImg          from "../assets/images/destination/habarana/Habarana-1100x1380-1.jpg";
import expCatamaranImg from "../assets/images/destination/habarana/Kandalama-Lake.jpg";
import expHuruluImg    from "../assets/images/destination/habarana/Hurulu-Eco-Park.jpg";
import expVillageImg   from "../assets/images/destination/habarana/Hiriwadunna-Village-Walk.jpg";
import gallery1Img     from "../assets/images/destination/habarana/Habarana-1920x960-1.jpg";
import gallery2Img     from "../assets/images/destination/habarana/Habarana-1920x1080-2.jpg";
import blogBgImg       from "../assets/images/destination/habarana/wild.jpg";
import blog1Img        from "../assets/images/destination/habarana/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img        from "../assets/images/destination/habarana/ECWxJW_Vil011-scaled.jpg";

// ── Jetwing brand dot ──────────────────────────────────────────────
function JetwingDot({ size = 14 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.93)}
      viewBox="0 0 15 13"
      fill="none"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    >
      <path
        fillRule="evenodd" clipRule="evenodd"
        d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z"
        fill="#FCB900"
      />
      <path
        fillRule="evenodd" clipRule="evenodd"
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
    title: "Catamaran Ride",
    desc: "Enjoy a leisurely ride on a traditional canoe called catamaran on the tranquil Habarana Lake, and watch fishermen and the kingfishers at work.",
    img: expCatamaranImg,
  },
  {
    id: 2,
    title: "Hurulu Eco Park",
    desc: "Explore the 10,000 hectares of land home to elephants and other wildlife on an exciting game drive, early morning or late evening.",
    img: expHuruluImg,
  },
  {
    id: 3,
    title: "Hiriwadunna Village Walk",
    desc: "Take a walk through paddy fields and 'chena' cultivations to a rural village home for a typical Sri Lankan lunch - rice and curry.",
    img: expVillageImg,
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
export default function HabaranaPage() {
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
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap');

        @keyframes scrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── INTRO: text LEFT, map RIGHT ─── */
        .hb-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: start;
          padding: 56px 60px 64px;
          max-width: 1300px;
          margin: 0 auto;
          gap: 0;
        }
        .hb-intro-text { padding-right: 56px; }
        .hb-intro-map  { display: flex; justify-content: flex-end; align-items: flex-start; }

        @media (max-width: 1024px) {
          .hb-intro-grid { padding: 40px 32px 52px; }
          .hb-intro-text { padding-right: 32px; }
        }
        @media (max-width: 768px) {
          /* On mobile: text first, map below */
          .hb-intro-grid {
            grid-template-columns: 1fr;
            padding: 32px 20px 40px;
          }
          .hb-intro-text { padding-right: 0; }
          .hb-intro-map  { justify-content: center; margin-top: 10px; }
        }

        /* ─── MAP image ─── */
        .hb-map-img {
          width: 100%;
          max-width: 500px;
          height: auto;
          object-fit: contain;
          display: block;
        }
        @media (max-width: 768px) { .hb-map-img { max-width: 300px; } }

        /* ─── EXPERIENCES ─── */
        .hb-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) { .hb-exp-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 560px) { .hb-exp-grid { grid-template-columns: 1fr; } }

        /* ─── GALLERY ─── */
        .hb-gallery { height: clamp(220px, 48vw, 620px); }

        /* ─── BLOG cards ─── */
        .hb-blog-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          max-width: 840px;
          margin: 0 auto;
        }
        @media (max-width: 600px) { .hb-blog-cards { grid-template-columns: 1fr; } }

        /* ─── Generic section padding ─── */
        .hb-sec {
          padding: 72px 60px;
          max-width: 1300px;
          margin: 0 auto;
        }
        @media (max-width: 1024px) { .hb-sec { padding: 52px 32px; } }
        @media (max-width: 600px)  { .hb-sec { padding: 36px 20px; } }

        /* ─── Breadcrumb ─── */
        .hb-bc { padding: 14px 60px; }
        @media (max-width: 1024px) { .hb-bc { padding: 14px 32px; } }
        @media (max-width: 600px)  { .hb-bc { padding: 12px 20px; } }

        /* ─── Scroll indicator ─── */
        .hb-scroll { display: flex; }
        @media (max-width: 600px) { .hb-scroll { display: none; } }

        /* ─── Card images ─── */
        .hb-exp-img  { height: 200px; overflow: hidden; }
        .hb-blog-img { height: 190px; overflow: hidden; }
        @media (max-width: 560px) {
          .hb-exp-img  { height: 210px; }
          .hb-blog-img { height: 200px; }
        }

        /* ─── Hover / zoom ─── */
        .hb-exp-card:hover  { box-shadow: 0 12px 36px rgba(0,0,0,0.13) !important; transform: translateY(-4px); }
        .hb-blog-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.14) !important;  transform: translateY(-4px); }
        .hb-exp-card:hover .hb-zoom,
        .hb-blog-card:hover .hb-zoom { transform: scale(1.06); }
        .hb-exp-card,  .hb-blog-card { transition: box-shadow .3s, transform .3s; }
        .hb-zoom { transition: transform .55s ease; }
        .hb-read-more:hover { gap: 10px !important; }
        .hb-nav-up:hover   { background: rgba(255,255,255,0.32) !important; }
        .hb-nav-down:hover { background: #9a9a30 !important; }
      `}</style>

      {/* ══════ HERO ══════ */}
      <section style={{
        position: "relative", width: "100%", height: "100vh",
        minHeight: 480, overflow: "hidden",
      }}>
        <img
          src={heroImg} alt="Habarana elephant safari"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
          }}
        />
        {/* gradient overlay — dark top for header, slight bottom for scroll */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: "linear-gradient(to bottom, rgba(24,20,26,0.65) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.40) 100%)",
        }}/>

        {/* Scroll indicator — right edge */}
        <div className="hb-scroll" style={{
          position: "absolute", right: 0, top: 0, bottom: 0,
          width: 50, zIndex: 3,
          flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
        }}>
          <span style={{
            writingMode: "vertical-rl", color: "#fff", fontSize: 10,
            letterSpacing: "0.28em", fontWeight: 700, opacity: 0.85,
            textTransform: "uppercase", userSelect: "none",
          }}>SCROLL</span>
          <div style={{
            position: "relative", width: 1, height: 72,
            background: "rgba(255,255,255,0.2)", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", left: 0, width: "100%", height: "35%",
              background: "rgba(255,255,255,0.95)",
              animation: "scrollLine 1.5s ease-in-out infinite",
            }}/>
          </div>
        </div>
      </section>

      {/* ══════ BREADCRUMB ══════ */}
      <div className="hb-bc" style={{
        borderBottom: "1px solid #eaeaea",
        display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
      }}>
        <Link to="/" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 13, color: "#666", textDecoration: "none",
        }}>
          <JetwingDot size={14}/>
          <span style={{ marginLeft: 2 }}>Home</span>
        </Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }}/>
        <Link to="/destinations" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>Destinations</Link>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }}/>
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Habarana</span>
      </div>

      {/* ══════ INTRO: TEXT LEFT | MAP RIGHT ══════ */}
      <div className="hb-intro-grid">

        {/* LEFT — text column */}
        <div className="hb-intro-text" style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 16 }}>
          {/* tagline */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <JetwingDot size={13}/>
            <span style={{ fontFamily: "'Raleway',sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
              At the crossroads of the cultural triangle
            </span>
          </div>

          {/* subtitle */}
          <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: 13, color: "#888", fontWeight: 500, margin: 0 }}>
            Where nature and heritage embrace
          </p>

          {/* H1 */}
          <h1 style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(32px, 4.5vw, 62px)",
            fontWeight: 700, color: "#111", margin: 0, lineHeight: 1.05,
            textTransform: "uppercase",
          }}>
            Habarana
          </h1>

          {/* body */}
          <p style={{
            fontFamily: "'Raleway',sans-serif",
            fontSize: "clamp(14px,1.15vw,16px)", lineHeight: 1.9, color: "#555", margin: 0,
          }}>
            Strategically placed on the primary route to the North and East of Sri Lanka,{" "}
            <strong>Habarana</strong> is central to <strong>tourist places</strong> within the
            cultural triangle. It is the ideal base to explore the key sites, being within easy
            reach of Polonnaruwa, Anuradhapura, Dambulla, Sigiriya and Ritigala, as well as
            serving as a stopover for journeys to Jaffna or Trincomalee. Many elephant watching
            excursions to Minneriya and Kaudulla national parks also start from here.
          </p>

          <p style={{
            fontFamily: "'Raleway',sans-serif",
            fontSize: "clamp(14px,1.15vw,16px)", lineHeight: 1.9, color: "#555", margin: 0,
          }}>
            The scenic Habarana Lake and its surrounds are also an attraction with many village
            tours offering an insight into rural life.
          </p>
        </div>

        {/* RIGHT — Sri Lanka illustrated map */}
        <div className="hb-intro-map">
          <img src={mapImg} alt="Sri Lanka map — Habarana" className="hb-map-img"/>
        </div>

      </div>

      {/* ══════ FEATURED EXPERIENCES ══════ */}
      <section style={{ background: "#fff" }}>
        <div className="hb-sec" style={{ paddingTop: 0 }}>
          {/* section heading */}
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={13}/>
              <span style={{ fontFamily: "'Raleway',sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
                Things to do
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(22px,3.5vw,42px)", fontWeight: 700, color: "#111", margin: "0 0 6px",
            }}>
              FEATURED EXPERIENCES
            </h2>
            <h3 style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(15px,2vw,24px)", fontWeight: 400, fontStyle: "italic", color: "#777", margin: 0,
            }}>
              in Habarana
            </h3>
          </div>

          {/* 3 cards */}
          <div className="hb-exp-grid">
            {EXPERIENCES.map((exp) => <ExperienceCard key={exp.id} exp={exp}/>)}
          </div>
        </div>
      </section>

      {/* ══════ GALLERY SLIDER ══════ */}
      <section className="hb-gallery" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        {GALLERY.map((src, i) => (
          <img
            key={i} src={src} alt={`Habarana ${i + 1}`}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%", objectFit: "cover",
              opacity: i === galleryIdx ? 1 : 0,
              transition: "opacity 0.7s ease",
            }}
          />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.05)" }}/>

        {/* nav buttons — right side */}
        <div style={{
          position: "absolute", right: 22, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 10, zIndex: 10,
        }}>
          {/* prev — larger, white outline */}
          <button
            onClick={prevSlide}
            className="hb-nav-up"
            aria-label="Previous"
            style={{
              width: 42, height: 42, borderRadius: "50%",
              background: "rgba(255,255,255,0.20)",
              border: "1px solid rgba(255,255,255,0.65)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", transition: "background .2s",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 14 12" fill="none">
              <path d="M13 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
          {/* next — smaller, gold fill */}
          <button
            onClick={nextSlide}
            className="hb-nav-down"
            aria-label="Next"
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "#adab3f", border: "1px solid #adab3f",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", transition: "background .2s",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 14 12" fill="none">
              <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ══════ BLOG SECTION — centered layout ══════ */}
      <section style={{ position: "relative", overflow: "hidden", background: "#fff" }}>
        {/* background elephant image — subtle */}
        <img
          src={blogBgImg} alt=""
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.22,
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(255,255,255,0.82)",
        }}/>

        <div className="hb-sec" style={{ position: "relative", zIndex: 10 }}>
          {/* centred heading block */}
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
              <JetwingDot size={13}/>
              <span style={{ fontFamily: "'Raleway',sans-serif", fontSize: 13, fontWeight: 600, color: "#555" }}>
                Journey Beyond the Guidebooks
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(24px,3vw,42px)", fontWeight: 700, color: "#111", margin: "0 0 6px",
            }}>
              Our Blog
            </h2>
            <h3 style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(13px,1.6vw,22px)", fontWeight: 400, fontStyle: "italic",
              color: "#777", margin: "0 0 18px",
            }}>
              Local Insights, Hidden Gems and Travel Tales
            </h3>
            <a
              href="https://jetwingtravels.com/blog/"
              target="_blank" rel="noopener noreferrer"
              className="hb-read-more"
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                fontFamily: "'Raleway',sans-serif", fontSize: 14, fontWeight: 700,
                color: "#adab3f", textDecoration: "none", transition: "gap .2s",
              }}
            >
              Read More
              <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
                <path d="M1 6H13M13 6L8 1M13 6L8 11" stroke="#adab3f" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* 2-col blog cards — centred */}
          <div className="hb-blog-cards">
            {BLOGS.map((b) => <BlogCard key={b.id} blog={b}/>)}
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
      className="hb-exp-card"
      style={{
        background: "#fff", overflow: "hidden",
        boxShadow: "0 2px 14px rgba(0,0,0,0.07)",
        border: "1px solid #efefef",
      }}
    >
      <div className="hb-exp-img">
        <img
          src={exp.img} alt={exp.title} className="hb-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "22px 24px 26px" }}>
        <h4 style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: "clamp(17px,1.7vw,21px)", fontWeight: 600, color: "#111", margin: "0 0 12px",
        }}>
          {exp.title}
        </h4>
        <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: 14, lineHeight: 1.8, color: "#666", margin: 0 }}>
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
      href={blog.link} target="_blank" rel="noopener noreferrer"
      className="hb-blog-card"
      style={{
        display: "block", background: "#fff", overflow: "hidden",
        textDecoration: "none",
        boxShadow: "0 2px 14px rgba(0,0,0,0.08)",
        border: "1px solid #efefef",
      }}
    >
      <div className="hb-blog-img">
        <img
          src={blog.img} alt={blog.title} className="hb-zoom"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "18px 20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <JetwingDot size={12}/>
          <span style={{ fontFamily: "'Raleway',sans-serif", fontSize: 12, fontWeight: 600, color: "#adab3f" }}>
            {blog.category}
          </span>
        </div>
        <h4 style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: 16, fontWeight: 600, color: "#111", margin: "0 0 5px", lineHeight: 1.35,
        }}>
          {blog.title}
        </h4>
        <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: 11, fontWeight: 600, color: "#adab3f", margin: "0 0 8px" }}>
          Published on {blog.date}
        </p>
        <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: 12, lineHeight: 1.75, color: "#777", margin: "0 0 12px" }}>
          {blog.desc}
        </p>
        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          fontFamily: "'Raleway',sans-serif", fontSize: 12, fontWeight: 700, color: "#adab3f",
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