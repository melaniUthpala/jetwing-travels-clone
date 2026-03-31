import { useState } from "react";
import { Link } from "react-router-dom";
import img_anuradhapura from "../assets/images/destination/anuradhapura.jpg";
import img_arugam_bay from "../assets/images/destination/arugam-bay.jpg";
import img_bentota from "../assets/images/destination/bentota.jpg";
import img_colombo from "../assets/images/destination/colombo.jpg";
import img_dambulla from "../assets/images/destination/dambulla.jpg";
import img_ella from "../assets/images/destination/ella.jpg";
import img_galle from "../assets/images/destination/galle.jpg";
import img_habarana from "../assets/images/destination/habarana.jpg";
import img_hatton from "../assets/images/destination/hatton.jpg";
import img_hikkaduwa from "../assets/images/destination/hikkaduwa.jpg";
import img_jaffna from "../assets/images/destination/jaffna.jpg";
import img_kalpitiya from "../assets/images/destination/kalpitiya.jpg";
import img_kandy from "../assets/images/destination/kandy.jpg";
import img_kitulgala from "../assets/images/destination/kitulgala.jpg";
import img_mirissa from "../assets/images/destination/mirissa.jpg";
import img_negombo from "../assets/images/destination/negombo.jpg";
import img_nuwara_eliya from "../assets/images/destination/nuwara-eliya.jpg";
import img_passikudah from "../assets/images/destination/passikudah.jpg";
import img_pinnawala from "../assets/images/destination/pinnawala.jpg";
import img_polonnaruwa from "../assets/images/destination/polonnaruwa.jpg";
import img_sigiriya from "../assets/images/destination/sigiriya.jpg";
import img_tangalle from "../assets/images/destination/tangalle.jpg";
import img_trincomalee from "../assets/images/destination/trincomalee.jpg";
import img_unawatuna from "../assets/images/destination/unawatuna.jpg";
import img_weligama from "../assets/images/destination/weligama.jpg";
import img_wilpattu from "../assets/images/destination/wilpattu.jpg";
import img_yala from "../assets/images/destination/yala.jpg";
import heroBg from "../assets/images/destination/hero-bg.jpg";


// nuwara-eliya-hills.jpg - add to src/assets/images/destination/ if available
const img_nuwara_eliya_hills = "";
// udawalawe.jpg - add to src/assets/images/destination/ if available
const img_udawalawe = "";


const imageMap = {
  "anuradhapura": img_anuradhapura,
  "arugam-bay": img_arugam_bay,
  "bentota": img_bentota,
  "colombo": img_colombo,
  "dambulla": img_dambulla,
  "ella": img_ella,
  "galle": img_galle,
  "habarana": img_habarana,
  "hatton": img_hatton,
  "hikkaduwa": img_hikkaduwa,
  "jaffna": img_jaffna,
  "kalpitiya": img_kalpitiya,
  "kandy": img_kandy,
  "kitulgala": img_kitulgala,
  "mirissa": img_mirissa,
  "negombo": img_negombo,
  "nuwara-eliya": img_nuwara_eliya,
  "passikudah": img_passikudah,
  "pinnawala": img_pinnawala,
  "polonnaruwa": img_polonnaruwa,
  "sigiriya": img_sigiriya,
  "tangalle": img_tangalle,
  "trincomalee": img_trincomalee,
  "unawatuna": img_unawatuna,
  "weligama": img_weligama,
  "nuwara-eliya-hills": img_nuwara_eliya_hills,
  "udawalawe": img_udawalawe,
  "wilpattu": img_wilpattu,
  "yala": img_yala,
};

const img = (filename) => imageMap[filename.replace(".jpg", "")] || "";


// ─────────────────────────────────────────────────────────────────────────────
// DESTINATION DATA — 4 pages × 9 = 36 destinations
// ─────────────────────────────────────────────────────────────────────────────
const ALL_DESTINATIONS = [
  // ── PAGE 1 ──────────────────────────────────────────────────────────────
  {
    slug: "anuradhapura",
    name: "Anuradhapura",
    img: img("anuradhapura.jpg"),
    desc: "The epicentre of Sinhalese civilization dating back to 4th century BC, Anuradhapura…",
  },
  {
    slug: "arugam-bay",
    name: "Arugam Bay",
    img: img("arugam-bay.jpg"),
    desc: "Unspoilt beaches and magnificent waves: it's the ultimate 'hangout' for surfers and…",
  },
  {
    slug: "bentota",
    name: "Bentota",
    img: img("bentota.jpg"),
    desc: "With a mix of beautiful beaches, watersports and buzzing streets that attract…",
  },
  {
    slug: "colombo",
    name: "Colombo",
    img: img("colombo.jpg"),
    desc: "A hotspot full of diverse attractions from upscale shopping malls to busy…",
  },
  {
    slug: "dambulla",
    name: "Dambulla",
    img: img("dambulla.jpg"),
    desc: "One of the main tourist attractions in Dambulla is the sacred cave…",
  },
  {
    slug: "ella",
    name: "Ella",
    img: img("ella.jpg"),
    desc: "Majestic waterfalls, hidden caves, breathtaking vistas across the mountains: Ella is a…",
  },
  {
    slug: "galle",
    name: "Galle",
    img: img("galle.jpg"),
    desc: "In this Southern capital natural and cultural diversity thrives, and history lives…",
  },
  {
    slug: "habarana",
    name: "Habarana",
    img: img("habarana.jpg"),
    desc: "Strategically placed on the primary route to the North and East of…",
  },
  {
    slug: "hatton",
    name: "Hatton",
    img: img("hatton.jpg"),
    desc: "The legacy of colonial plantations, traditions and lifestyles live on here, in…",
  },

  // ── PAGE 2 ──────────────────────────────────────────────────────────────
  {
    slug: "hikkaduwa",
    name: "Hikkaduwa",
    img: img("hikkaduwa.jpg"),
    desc: "A popular beach destination for both locals and visitors, Hikkaduwa or 'Hikka'…",
  },
  {
    slug: "jaffna",
    name: "Jaffna",
    img: img("jaffna.jpg"),
    desc: "Unique in landscape and identity, and steeped in complex history both ancient…",
  },
  {
    slug: "kalpitiya",
    name: "Kalpitiya",
    img: img("kalpitiya.jpg"),
    desc: "Paradise for nature lovers and watersports enthusiasts, Kalpitiya sits between the lagoon…",
  },
  {
    slug: "kandy",
    name: "Kandy",
    img: img("kandy.jpg"),
    desc: "With history, heritage and tradition melding with modernity, there are many remarkable…",
  },
  {
    slug: "kitulgala",
    name: "Kitulgala",
    img: img("kitulgala.jpg"),
    desc: "White-water rafting, jungle trekking, outbound training, cave explorations: it's all about action…",
  },
  {
    slug: "mirissa",
    name: "Mirissa",
    img: img("mirissa.jpg"),
    desc: "A small town on the South coast of Sri Lanka, Mirissa is…",
  },
  {
    slug: "negombo",
    name: "Negombo",
    img: img("negombo.jpg"),
    desc: "Although renowned for its golden beaches, in Negombo, sightseeing opportunities are also…",
  },
  {
    slug: "nuwara-eliya",
    name: "Nuwara Eliya",
    img: img("nuwara-eliya.jpg"),
    desc: "Renowned as 'Little England', here in the tea country, traditions, breathtaking views…",
  },
  {
    slug: "passikudah",
    name: "Passikudah",
    img: img("passikudah.jpg"),
    desc: "The pristine shore of Passikudah is much sought after by those who…",
  },

  // ── PAGE 3 ──────────────────────────────────────────────────────────────
  {
    slug: "pinnawala",
    name: "Pinnawala",
    img: img("pinnawala.jpg"),
    desc: "Home to the world-famous Elephant Orphanage, Pinnawala is a sanctuary for rescued…",
  },
  {
    slug: "polonnaruwa",
    name: "Polonnaruwa",
    img: img("polonnaruwa.jpg"),
    desc: "The second ancient capital of Sri Lanka, Polonnaruwa is a treasure-trove of…",
  },
  {
    slug: "sigiriya",
    name: "Sigiriya",
    img: img("sigiriya.jpg"),
    desc: "Rising dramatically from the central plains, the iconic rocky fortress of Sigiriya…",
  },
  {
    slug: "tangalle",
    name: "Tangalle",
    img: img("tangalle.jpg"),
    desc: "Tangalle is a serene fishing town surrounded by beautiful beaches, lagoons and…",
  },
  {
    slug: "trincomalee",
    name: "Trincomalee",
    img: img("trincomalee.jpg"),
    desc: "With one of the world's finest natural harbours and pristine beaches, Trincomalee…",
  },
  {
    slug: "unawatuna",
    name: "Unawatuna",
    img: img("unawatuna.jpg"),
    desc: "A picture-perfect bay fringed with golden sands and swaying palms, Unawatuna is…",
  },
  {
    slug: "weligama",
    name: "Weligama",
    img: img("weligama.jpg"),
    desc: "Famous for its unique stilt fishermen and excellent surfing conditions, Weligama is…",
  },
  {
    slug: "nuwara-eliya-hills",
    name: "Nuwara Eliya Hills",
    img: img("nuwara-eliya-hills.jpg"),
    desc: "Rolling tea estates, misty mountains and colonial-era bungalows define this enchanting hill…",
  },
  {
    slug: "udawalawe",
    name: "Udawalawe",
    img: img("udawalawe.jpg"),
    desc: "Udawalawe National Park is one of the best places in Asia to observe wild elephants…",
  },

  // ── PAGE 4 — 2 cards ────────────────────────────────────────────────────
  {
    slug: "wilpattu",
    name: "Wilpattu",
    img: img("wilpattu.jpg"),
    desc: "With over 131,000 hectares stretching from the North Western coast to the…",
  },
  {
    slug: "yala",
    name: "Yala",
    img: img("yala.jpg"),
    desc: "Diverse habitats, 44 mammal species, over 200 species of birds and a…",
  },
];

const ITEMS_PER_PAGE = 9;
const TOTAL_PAGES = Math.ceil(ALL_DESTINATIONS.length / ITEMS_PER_PAGE);

// ─────────────────────────────────────────────────────────────────────────────
// JETWING BRAND DOT
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// DESTINATION CARD
// ─────────────────────────────────────────────────────────────────────────────
function DestCard({ slug, name, img: imgSrc, desc }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #f0f0f0",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.13)"
          : "0 2px 12px rgba(0,0,0,0.06)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image ── */}
      <div
        style={{
          overflow: "hidden",
          position: "relative",
          height: 220,
          background: "#e8ede8",
          flexShrink: 0,
        }}
      >
        {!imgError ? (
          <img
            src={imgSrc}
            alt={name}
            onError={() => setImgError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              transition: "transform 0.55s ease",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
          />
        ) : (
          /* Placeholder when image file is missing */
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #c8d8b0 0%, #a8c890 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 15l4-4 3 3 4-5 5 6H4z"
                fill="rgba(255,255,255,0.7)"
              />
              <circle cx="8.5" cy="8.5" r="1.5" fill="rgba(255,255,255,0.7)" />
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="2"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
            <span
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.8)",
                fontFamily: "'Raleway', sans-serif",
                textAlign: "center",
                padding: "0 12px",
              }}
            >
              Add image to
              <br />
              <code style={{ fontSize: 10 }}>public/images/destination/{slug}.jpg</code>
            </span>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div style={{ padding: "24px 28px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Name */}
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(20px, 2.2vw, 26px)",
            fontWeight: 400,
            color: "#111",
            margin: "0 0 14px",
            lineHeight: 1.25,
          }}
        >
          {name}
        </h2>

        {/* Jetwing tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            marginBottom: 14,
          }}
        >
          <JetwingDot />
          <span
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: "#444",
            }}
          >
            Destinations
          </span>
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 14,
            lineHeight: 1.8,
            color: "#555",
            margin: "0 0 20px",
            flex: 1,
          }}
        >
          {desc}
        </p>

        {/* Read More */}
        <Link
          to={`/destinations/${slug}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "'Raleway', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: "#9aab3f",
            textDecoration: "none",
            marginTop: "auto",
          }}
        >
          Read More
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M1 5H9M9 5L5.5 1.5M9 5L5.5 8.5"
              stroke="#9aab3f"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGINATION  ← 1 2 3 4 →
// ─────────────────────────────────────────────────────────────────────────────
function Pagination({ current, total, onChange }) {
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const Btn = ({ id, children, page, isActive }) => {
    const disabled = page === null;
    const isHov = hoveredBtn === id && !disabled;

    return (
      <button
        onMouseEnter={() => !disabled && setHoveredBtn(id)}
        onMouseLeave={() => setHoveredBtn(null)}
        onClick={() => !disabled && onChange(page)}
        disabled={disabled}
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: isActive ? "none" : "1.5px solid #c8c88a",
          background: isActive
            ? "#adab3f"
            : isHov
            ? "#f5f5e8"
            : "#fff",
          color: isActive ? "#fff" : "#555",
          fontFamily: "'Raleway', sans-serif",
          fontSize: 14,
          fontWeight: isActive ? 700 : 400,
          cursor: disabled ? "default" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.18s",
          opacity: disabled ? 0.35 : 1,
          flexShrink: 0,
        }}
      >
        {children}
      </button>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap",
        margin: "48px 0 32px",
      }}
    >
      {/* Prev arrow */}
      <Btn id="prev" page={current > 1 ? current - 1 : null}>
        <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
          <path
            d="M13 6H1M1 6L6 1M1 6L6 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </Btn>

      {/* Page numbers */}
      {Array.from({ length: total }, (_, i) => (
        <Btn key={i + 1} id={i + 1} page={i + 1} isActive={current === i + 1}>
          {i + 1}
        </Btn>
      ))}

      {/* Next arrow */}
      <Btn id="next" page={current < total ? current + 1 : null}>
        <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
          <path
            d="M1 6H13M13 6L8 1M13 6L8 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </Btn>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function DestinationsPage() {
  const [page, setPage] = useState(1);

  const pageItems = ALL_DESTINATIONS.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff" }}>

      <style>{`
        @keyframes destScrollLine {
          0%   { top: -40%; opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }

        /* 3 → 2 → 1 column responsive grid */
        .dest-page-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .dest-page-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .dest-page-grid { grid-template-columns: 1fr; gap: 16px; }
        }

        .dest-page-wrap {
          max-width: 1300px;
          margin: 0 auto;
          padding: 60px 60px 80px;
        }
        @media (max-width: 1200px) {
          .dest-page-wrap { padding: 50px 32px 70px; }
        }
        @media (max-width: 768px) {
          .dest-page-wrap { padding: 40px 20px 60px; }
        }

        .dest-breadcrumb {
          padding: 16px 60px;
        }
        @media (max-width: 768px) {
          .dest-breadcrumb { padding: 12px 20px; }
        }
      `}</style>

      {/* ════ HERO ════ */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 520,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1a2a1a 0%, #1e3a1e 50%, #0f2a0f 100%)",
        }}
      >
        {/* Hero background image */}
        <img
          src={heroBg}
          alt=""
          onError={(e) => { e.target.style.display = "none"; }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.50) 100%)",
            zIndex: 1,
          }}
        />

        {/* Caption */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            padding: "0 20px",
          }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 6vw, 80px)",
              fontWeight: 400,
              color: "#fff",
              margin: 0,
              lineHeight: 1.1,
              textShadow: "0 2px 14px rgba(0,0,0,0.3)",
            }}
          >
            An Island Of Wonder
          </h1>
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(13px, 2vw, 20px)",
              color: "#fff",
              marginTop: 18,
              letterSpacing: "0.06em",
              textShadow: "0 1px 8px rgba(0,0,0,0.25)",
            }}
          >
            Come Explore With Us
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 50,
            zIndex: 3,
            display: "flex",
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
                animation: "destScrollLine 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* ════ BREADCRUMB ════ */}
      <div
        className="dest-breadcrumb"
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
            gap: 5,
            fontSize: 13,
            color: "#666",
            textDecoration: "none",
          }}
        >
          <JetwingDot />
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
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>
          Destinations
        </span>
      </div>

      {/* ════ CONTENT ════ */}
      <div className="dest-page-wrap">

        {/* Heading block */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 820,
            margin: "0 auto 52px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <JetwingDot />
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: "#333",
              }}
            >
              A new treasure awaits wherever you roam
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px, 4.5vw, 54px)",
              fontWeight: 700,
              color: "#111",
              margin: "0 0 10px",
              lineHeight: 1.1,
            }}
          >
            Diverse Destinations
          </h2>

          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(16px, 2.5vw, 26px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#444",
              margin: "0 0 26px",
            }}
          >
            Your &lsquo;Must-See&rsquo; Places
          </h3>

          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(14px, 1.4vw, 16px)",
              lineHeight: 1.9,
              color: "#555",
              margin: 0,
            }}
          >
            With myriad places to visit, Sri Lanka is a little paradise isle full of
            surprising variety. You can swap the chaos of a city for a tranquil
            beach in an hour or less, or switch from tropical heat to cool heights
            and cloud forests for a few more. There are mountains to climb, waves to
            surf, whales to watch, history to revisit, jungles to explore, even
            elephants to meet. The destinations in Sri Lanka are wide and varied and
            we'll gladly share them with you in the very best way.
          </p>
        </div>

        {/* Destination grid */}
        <div className="dest-page-grid">
          {pageItems.map((d) => (
            <DestCard key={d.slug} {...d} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          current={page}
          total={TOTAL_PAGES}
          onChange={handlePageChange}
        />

        {/* View All Tours */}
        <div style={{ textAlign: "center", marginTop: 8 }}>
          <Link
            to="/tours"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Raleway', sans-serif",
              fontSize: 15,
              fontWeight: 700,
              color: "#9aab3f",
              textDecoration: "none",
              borderBottom: "1.5px solid #9aab3f",
              paddingBottom: 3,
            }}
          >
            View All Sri Lanka Tour Packages
            <svg width="12" height="12" viewBox="0 0 14 12" fill="none">
              <path
                d="M1 6H13M13 6L8 1M13 6L8 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}