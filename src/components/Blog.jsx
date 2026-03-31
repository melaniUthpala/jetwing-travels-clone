import { useState, useEffect, useRef } from "react";
import blogs from "../data/blogData";
import teaBg from "../assets/images/tea.jpg";

// ── icons ──────────────────────────────────────────────────────────
const JetwingDot = () => (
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
const BlogCard = ({ blog, fullWidth }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: fullWidth ? "0 0 100%" : "0 0 calc(50% - 12px)",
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
      <div style={{ position: "relative", height: fullWidth ? "220px" : "260px", overflow: "hidden" }}>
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
        <div style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          backgroundColor: "rgba(20,20,20,0.80)",
          padding: "9px 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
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
        padding: fullWidth ? "20px 20px 24px" : "28px 30px 30px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        flex: 1,
      }}>
        <h3 style={{
          margin: 0,
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: fullWidth ? "clamp(18px, 4vw, 24px)" : "clamp(17px, 1.8vw, 22px)",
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

// ── desktop arrow button ───────────────────────────────────────────
const NavBtn = ({ onClick, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "48px", height: "48px",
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

  // auto-advance every 4s
  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, []);

  // desktop: show 2 cards
  const visibleBlogs = [blogs[index], blogs[(index + 1) % total]];

  // ── touch/swipe for mobile ────────────────────────────────────────
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
    touchStartX.current = null;
  };

  const sharedBg = {
    position: "relative",
    padding: "80px 0 100px",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    overflow: "hidden",
  };

  return (
    <section style={sharedBg}>

      {/* ── background ── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${teaBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        zIndex: 0,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "rgba(235,245,230,0.45)",
        zIndex: 1,
      }} />

      {/* ── content ── */}
      <div style={{ position: "relative", zIndex: 2 }}>

        {/* header — shared mobile + desktop */}
        <div style={{ textAlign: "center", marginBottom: "48px", padding: "0 20px" }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "8px", marginBottom: "14px",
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
            color: "#8a7c3f", fontSize: "13px", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: "6px",
            letterSpacing: "0.03em",
          }}>
            View more blogs <span style={{ fontSize: "10px" }}>▶</span>
          </a>
        </div>

        {/* ══════════════════════════════════════
            MOBILE: 1 card full width + dots + swipe
        ══════════════════════════════════════ */}
        <div
          className="blog-mobile"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ padding: "0 16px" }}
        >
          {/* single card */}
          <BlogCard blog={blogs[index]} fullWidth={true} />

          {/* dot indicators */}
          <div style={{
            display: "flex", justifyContent: "center",
            gap: "8px", marginTop: "24px",
          }}>
            {blogs.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "12px" : "10px",
                  height: i === index ? "12px" : "10px",
                  borderRadius: "50%",
                  background: i === index ? "#8a7c3f" : "rgba(0,0,0,0.25)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.2s",
                }}
              />
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP: 2 cards + right arrows (unchanged)
        ══════════════════════════════════════ */}
        <div
          className="blog-desktop"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 0 0 60px",
            alignItems: "stretch",
            gap: 0,
          }}
        >
          {/* cards */}
          <div style={{ flex: 1, display: "flex", gap: "24px", overflow: "hidden" }}>
            {visibleBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} fullWidth={false} />
            ))}
          </div>

          {/* arrows stacked right */}
          <div style={{
            display: "flex", flexDirection: "column",
            justifyContent: "center", gap: "12px",
            paddingLeft: "24px", paddingRight: "24px",
            flexShrink: 0,
          }}>
            <NavBtn onClick={prev}>←</NavBtn>
            <NavBtn onClick={next}>→</NavBtn>
          </div>
        </div>

      </div>

      {/* responsive CSS */}
      <style>{`
        .blog-mobile  { display: block !important; }
        .blog-desktop { display: none  !important; }
        @media (min-width: 768px) {
          .blog-mobile  { display: none  !important; }
          .blog-desktop { display: flex  !important; }
        }
      `}</style>
    </section>
  );
}