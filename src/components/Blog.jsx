import { useState, useEffect } from "react";
import blogs from "../data/blogData";
import teaBg from "../assets/images/tea.jpg";

// ── icons ──────────────────────────────────────────────────────────
const JetwingDot = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill="#e8372b" />
    <circle cx="6" cy="6" r="2" fill="white" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8"  y1="2" x2="8"  y2="6" />
    <line x1="3"  y1="10" x2="21" y2="10" />
  </svg>
);

// ── blog card ──────────────────────────────────────────────────────
const BlogCard = ({ blog }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: "0 0 calc(50% - 12px)",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#fff",
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.13)"
          : "0 2px 10px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.3s ease",
        cursor: "pointer",
      }}
    >
      {/* image */}
      <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
        <img
          src={blog.image}
          alt={blog.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.6s ease",
          }}
        />
        {/* date badge */}
        <div
          style={{
            position: "absolute",
            bottom: 0, left: 0, right: 0,
            backgroundColor: "rgba(20,20,20,0.80)",
            padding: "9px 16px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <CalendarIcon />
          <span style={{
            color: "white",
            fontSize: "12px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.02em",
          }}>
            {blog.publishedDate}
          </span>
        </div>
      </div>

      {/* content */}
      <div style={{
        padding: "28px 30px 30px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        flex: 1,
      }}>
        <h3 style={{
          margin: 0,
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: "clamp(17px, 1.8vw, 22px)",
          fontWeight: 700,
          color: "#1a1a1a",
          lineHeight: 1.35,
        }}>
          {blog.title}
        </h3>

        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <JetwingDot />
          <span style={{
            color: "#333",
            fontSize: "13px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}>
            {blog.author}
          </span>
        </div>

        <a href={blog.learnMoreLink} style={{
          marginTop: "6px",
          color: "#8a7c3f",
          fontSize: "13px",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          letterSpacing: "0.03em",
        }}>
          Learn More <span style={{ fontSize: "10px" }}>▶</span>
        </a>
      </div>
    </div>
  );
};

// ── arrow button — circle, white border ───────────────────────────
const NavBtn = ({ onClick, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        border: "2px solid rgba(255,255,255,0.85)",
        backgroundColor: hov ? "rgba(255,255,255,0.20)" : "transparent",
        color: "white",
        fontSize: "18px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s ease",
        flexShrink: 0,
        lineHeight: 1,
      }}
    >
      {children}
    </button>
  );
};

// ── main section ───────────────────────────────────────────────────
export default function Blog() {
  const [index, setIndex] = useState(0);
  const total = blogs.length; // 3

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // auto-advance every 4 s
  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, []);

  // show 2 cards at a time
  const visibleBlogs = [blogs[index], blogs[(index + 1) % total]];

  return (
    <section style={{
      position: "relative",
      padding: "80px 0 100px",
      fontFamily: "'Helvetica Neue', Arial, sans-serif",
      overflow: "hidden",
    }}>

      {/* ── tea plantation background ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url(${teaBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        zIndex: 0,
      }} />
      {/* very light overlay so text stays readable */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(235,245,230,0.45)",
        zIndex: 1,
      }} />

      {/* ── content ── */}
      <div style={{ position: "relative", zIndex: 2 }}>

        {/* header */}
        <div style={{ textAlign: "center", marginBottom: "48px", padding: "0 20px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "14px",
          }}>
            <JetwingDot />
            <span style={{ color: "#333", fontSize: "13px", letterSpacing: "0.05em" }}>
              Our Blog
            </span>
          </div>

          <h2 style={{
            margin: "0 0 8px",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700,
            fontFamily: "'Georgia', 'Times New Roman', serif",
            color: "#111",
            letterSpacing: "-0.01em",
          }}>
            Tales of travels
          </h2>

          <p style={{
            margin: "0 0 20px",
            color: "#222",
            fontSize: "clamp(16px, 2vw, 20px)",
            fontFamily: "'Georgia', serif",
            fontWeight: 400,
          }}>
            Stories from all over
          </p>

          <a href="#" style={{
            color: "#8a7c3f",
            fontSize: "13px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            letterSpacing: "0.03em",
          }}>
            View more blogs <span style={{ fontSize: "10px" }}>▶</span>
          </a>
        </div>

        {/* ── slider: cards + arrows stacked on right ── */}
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 0 0 60px",   /* left padding only; right side has arrows */
          display: "flex",
          alignItems: "stretch",
          gap: 0,
        }}>

          {/* cards area */}
          <div style={{
            flex: 1,
            display: "flex",
            gap: "24px",
            overflow: "hidden",
          }}>
            {visibleBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          {/* arrows stacked vertically on the RIGHT — like original site */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "12px",
            paddingLeft: "24px",
            paddingRight: "24px",
            flexShrink: 0,
          }}>
            <NavBtn onClick={prev}>←</NavBtn>
            <NavBtn onClick={next}>→</NavBtn>
          </div>

        </div>

      </div>
    </section>
  );
}