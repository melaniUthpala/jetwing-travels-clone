import { useState } from "react";
import destinations from "../data/destinationData";

const JetwingIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill="#e8372b" />
    <circle cx="6" cy="6" r="2" fill="white" />
  </svg>
);

const DestinationCard = ({ destination, style }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...style,
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${destination.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: hovered ? "scale(1.05)" : "scale(1)",
          transition: "transform 0.6s ease",
        }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: hovered
            ? "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 60%)"
            : "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.05) 55%)",
          transition: "background 0.4s ease",
        }}
      />

      {/* Label */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          padding: "20px 22px",
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "white",
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(18px, 2vw, 26px)",
            fontWeight: 400,
            letterSpacing: "0.01em",
            lineHeight: 1.1,
            marginBottom: "6px",
            textShadow: "0 1px 4px rgba(0,0,0,0.4)",
          }}
        >
          {destination.name}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <JetwingIcon />
          <span
            style={{
              color: "rgba(255,255,255,0.88)",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.05em",
            }}
          >
            {destination.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function Destinations() {
  return (
    <section
      style={{
        backgroundColor: "#fff",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          padding: "60px 20px 40px",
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
              color: "#555",
              fontSize: "13px",
              letterSpacing: "0.05em",
            }}
          >
            A land of places like no other
          </span>
        </div>

        <h2
          style={{
            margin: "0 0 10px",
            fontSize: "clamp(26px, 4vw, 42px)",
            fontWeight: 700,
            fontFamily: "'Georgia', 'Times New Roman', serif",
            color: "#111",
            letterSpacing: "-0.01em",
          }}
        >
          Fortresses, forests, temples, treasures
        </h2>

        <p
          style={{
            margin: "0 0 22px",
            color: "#333",
            fontSize: "clamp(15px, 2vw, 18px)",
            fontFamily: "'Georgia', serif",
            fontWeight: 400,
          }}
        >
          Magical destinations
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
          View more destinations
          <span style={{ fontSize: "10px" }}>▶</span>
        </a>
      </div>

      {/* Destination Grid — matches Jetwing layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "340px 420px",
          gridTemplateAreas: `
            "anuradhapura arugam colombo"
            "bentota ella galle"
          `,
          gap: 0,
        }}
      >
        {destinations.map((dest) => (
          <DestinationCard
            key={dest.id}
            destination={dest}
            style={{ gridArea: dest.gridArea }}
          />
        ))}
      </div>
    </section>
  );
}