import { useState } from "react";
import promotions from "../data/promotionsData";
import offerBg from "../assets/images/offer-background.jpg";

const JetwingIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill="#e8372b" />
    <circle cx="6" cy="6" r="2" fill="white" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const PromotionCard = ({ promo }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        flex: "1 1 0",
        minWidth: 0,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.13)"
          : "0 2px 12px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image section — overflow hidden here for zoom clip */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "340px",
          overflow: "hidden",   // ← zoom clip is HERE, not on img
        }}
      >
        <img
          src={promo.image}
          alt={promo.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.6s ease",  // smooth zoom on hover
          }}
        />

        {/* Badge */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "rgba(20, 20, 20, 0.82)",
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <CalendarIcon />
          <span
            style={{
              color: "white",
              fontSize: "13px",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            {promo.badge}
          </span>
        </div>
      </div>

      {/* Content section */}
      <div
        style={{
          padding: "32px 36px 36px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          flex: 1,
          backgroundColor: "#fff",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(20px, 2.2vw, 26px)",
            fontWeight: 700,
            color: "#1a1a1a",
            lineHeight: 1.2,
          }}
        >
          {promo.title}
        </h3>

        <p
          style={{
            margin: 0,
            color: "#8a7c3f",
            fontSize: "14px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: 500,
            letterSpacing: "0.01em",
          }}
        >
          {promo.price}
        </p>

        <p
          style={{
            margin: "6px 0 0",
            color: "#444",
            fontSize: "14px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            lineHeight: 1.75,
            fontWeight: 400,
          }}
        >
          {promo.description}
        </p>

        <a
          href={promo.enquireLink}
          style={{
            marginTop: "14px",
            color: "#8a7c3f",
            fontSize: "13px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            letterSpacing: "0.03em",
          }}
        >
          Enquire Now
          <span style={{ fontSize: "10px" }}>▶</span>
        </a>
      </div>
    </div>
  );
};

export default function Promotions() {
  return (
    <section
      style={{
        position: "relative",
        padding: "80px 0 100px",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background lighthouse image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${offerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
          zIndex: 0,
        }}
      />

      {/* Light overlay so text stays readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(220,232,240,0.82) 0%, rgba(220,232,240,0.65) 50%, rgba(200,220,235,0.55) 100%)",
          zIndex: 1,
        }}
      />

      {/* All content above background */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "48px",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "14px",
            }}
          >
            <JetwingIcon />
            <span
              style={{
                color: "#444",
                fontSize: "13px",
                letterSpacing: "0.05em",
              }}
            >
              Latest Promotions
            </span>
          </div>

          <h2
            style={{
              margin: "0 0 8px",
              fontSize: "clamp(26px, 4vw, 42px)",
              fontWeight: 700,
              fontFamily: "'Georgia', 'Times New Roman', serif",
              color: "#111",
              letterSpacing: "-0.01em",
            }}
          >
            More reasons to say yes
          </h2>

          <p
            style={{
              margin: "0 0 20px",
              color: "#222",
              fontSize: "clamp(15px, 2vw, 20px)",
              fontFamily: "'Georgia', serif",
              fontWeight: 400,
            }}
          >
            Deals and Special Offers
          </p>

          <a
            href="#"
            style={{
              color: "#8a7c3f",
              fontSize: "13px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              letterSpacing: "0.03em",
            }}
          >
            View All Special Offers
            <span style={{ fontSize: "10px" }}>▶</span>
          </a>
        </div>

        {/* Cards */}
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          {promotions.map((promo) => (
            <PromotionCard key={promo.id} promo={promo} />
          ))}
        </div>
      </div>
    </section>
  );
}