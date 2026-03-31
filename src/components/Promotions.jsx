import { useState, useRef } from "react";
import promotions from "../data/promotionsData";
import offerBg from "../assets/images/offer-background.jpg";

const JetwingIcon = () => (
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
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={{ flexShrink: 0 }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8"  y1="2" x2="8"  y2="6" />
    <line x1="3"  y1="10" x2="21" y2="10" />
  </svg>
);

// ── card — accepts isMobile prop for sizing ────────────────────────
const PromotionCard = ({ promo, isMobile }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: isMobile ? "0 0 100%" : "1 1 0",
        minWidth: 0,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.13)"
          : "0 2px 12px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Image */}
      <div style={{
        position: "relative",
        width: "100%",
        height: isMobile ? "240px" : "340px",
        overflow: "hidden",
      }}>
        <img
          src={promo.image}
          alt={promo.title}
          style={{
            width: "100%", height: "100%",
            objectFit: "cover", display: "block",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.6s ease",
          }}
        />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          backgroundColor: "rgba(20,20,20,0.82)",
          padding: "10px 18px",
          display: "flex", alignItems: "center", gap: "8px",
        }}>
          <CalendarIcon />
          <span style={{
            color: "white", fontSize: "13px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.02em",
          }}>
            {promo.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{
        padding: isMobile ? "24px 20px 28px" : "32px 36px 36px",
        display: "flex", flexDirection: "column",
        gap: "10px", flex: 1,
        backgroundColor: "#fff",
      }}>
        <h3 style={{
          margin: 0,
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: isMobile ? "clamp(22px, 5vw, 28px)" : "clamp(20px, 2.2vw, 26px)",
          fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2,
        }}>
          {promo.title}
        </h3>

        <p style={{
          margin: 0, color: "#8a7c3f", fontSize: "14px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontWeight: 500, letterSpacing: "0.01em",
        }}>
          {promo.price}
        </p>

        <p style={{
          margin: "6px 0 0", color: "#444", fontSize: "14px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          lineHeight: 1.75, fontWeight: 400,
        }}>
          {promo.description}
        </p>

        <a href={promo.enquireLink} style={{
          marginTop: "14px", color: "#8a7c3f", fontSize: "13px",
          textDecoration: "none", display: "inline-flex",
          alignItems: "center", gap: "6px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          letterSpacing: "0.03em",
        }}>
          Enquire Now <span style={{ fontSize: "10px" }}>▶</span>
        </a>
      </div>
    </div>
  );
};

// ── shared header ──────────────────────────────────────────────────
const Header = () => (
  <div style={{ textAlign: "center", marginBottom: "48px", padding: "0 20px" }}>
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: "8px", marginBottom: "14px",
    }}>
      <JetwingIcon />
      <span style={{ color: "#444", fontSize: "13px", letterSpacing: "0.05em" }}>
        Latest Promotions
      </span>
    </div>

    <h2 style={{
      margin: "0 0 8px",
      fontSize: "clamp(26px, 4vw, 42px)",
      fontWeight: 700,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#111", letterSpacing: "-0.01em",
    }}>
      More reasons to say yes
    </h2>

    <p style={{
      margin: "0 0 20px", color: "#222",
      fontSize: "clamp(15px, 2vw, 20px)",
      fontFamily: "'Georgia', serif", fontWeight: 400,
    }}>
      Deals and Special Offers
    </p>

    <a href="#" style={{
      color: "#8a7c3f", fontSize: "13px", textDecoration: "none",
      display: "inline-flex", alignItems: "center", gap: "6px",
      letterSpacing: "0.03em",
    }}>
      View All Special Offers <span style={{ fontSize: "10px" }}>▶</span>
    </a>
  </div>
);

// ── main ───────────────────────────────────────────────────────────
export default function Promotions() {
  const [index, setIndex] = useState(0);
  const total = promotions.length;
  const touchStartX = useRef(null);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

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

  const sectionStyle = {
    position: "relative",
    padding: "80px 0 100px",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    overflow: "hidden",
  };

  return (
    <section style={sectionStyle}>

      {/* Background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${offerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
        zIndex: 0,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(220,232,240,0.82) 0%, rgba(220,232,240,0.65) 50%, rgba(200,220,235,0.55) 100%)",
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2 }}>

        <Header />

        {/* ══════════════════════════════════════
            MOBILE: 1 card + swipe + dots
        ══════════════════════════════════════ */}
        <div
          className="promo-mobile"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ padding: "0 16px" }}
        >
          <PromotionCard promo={promotions[index]} isMobile={true} />

          {/* dots */}
          <div style={{
            display: "flex", justifyContent: "center",
            gap: "8px", marginTop: "24px",
          }}>
            {promotions.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "12px" : "10px",
                  height: i === index ? "12px" : "10px",
                  borderRadius: "50%",
                  background: i === index ? "#8a7c3f" : "rgba(0,0,0,0.25)",
                  border: "none", cursor: "pointer", padding: 0,
                  transition: "all 0.2s",
                }}
              />
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP: side-by-side cards (unchanged)
        ══════════════════════════════════════ */}
        <div
          className="promo-desktop"
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 20px",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          {promotions.map((promo) => (
            <PromotionCard key={promo.id} promo={promo} isMobile={false} />
          ))}
        </div>

      </div>

      {/* Responsive CSS */}
      <style>{`
        .promo-mobile  { display: block !important; }
        .promo-desktop { display: none  !important; }
        @media (min-width: 768px) {
          .promo-mobile  { display: none !important; }
          .promo-desktop { display: flex !important; }
        }
      `}</style>
    </section>
  );
}