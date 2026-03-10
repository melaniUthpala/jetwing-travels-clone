import { useState, useEffect } from "react";
import testimonials from "../data/testimonialsData";

import bgImg    from "../assets/images/testomad-background.jpg";
import boatImg  from "../assets/images/tesboart.jpg";
import smileImg from "../assets/images/tessmile.jpg";

const JetwingDot = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill="#e8372b" />
    <circle cx="6" cy="6" r="2" fill="white" />
  </svg>
);

const GoldBtn = ({ onClick, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        border: "none",
        backgroundColor: hov ? "#6b5f2e" : "#8a7c3f",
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

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[index];

  return (
    <section
      style={{
        backgroundColor: "#fff",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          minHeight: "700px",
        }}
      >
        {/* ── LEFT: image collage ── */}
        <div
          style={{
            flex: "0 0 58%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Row 1 — full-width top image (55% height) */}
          <div
            style={{
              flex: "0 0 55%",
              overflow: "hidden",
            }}
          >
            <img
              src={bgImg}
              alt="Sigiriya sunset"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 30%",
                display: "block",
              }}
            />
          </div>

          {/* Row 2 — three equal columns (45% height) */}
          <div
            style={{
              flex: "0 0 45%",
              display: "flex",
              overflow: "hidden",
            }}
          >
            {/* Col 1 — rafting */}
            <div style={{ flex: "1 1 33.33%", overflow: "hidden" }}>
              <img
                src={boatImg}
                alt="River rafting"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </div>

            {/* Col 2 — smiling couple */}
            <div style={{ flex: "1 1 33.33%", overflow: "hidden" }}>
              <img
                src={smileImg}
                alt="Happy couple"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>

            {/* Col 3 — warm crop from bg image */}
            <div style={{ flex: "1 1 33.33%", overflow: "hidden" }}>
              <img
                src={bgImg}
                alt="Warm tones"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "right bottom",
                  display: "block",
                  filter: "brightness(0.85) saturate(1.3)",
                }}
              />
            </div>
          </div>
        </div>

        {/* ── RIGHT: testimonial content ── */}
        <div
          style={{
            flex: "0 0 42%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 56px 60px 56px",
            backgroundColor: "#fff",
          }}
        >
          {/* tag */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "18px",
            }}
          >
            <JetwingDot />
            <span style={{ color: "#555", fontSize: "13px", letterSpacing: "0.04em" }}>
              The memories they made
            </span>
          </div>

          {/* heading */}
          <h2
            style={{
              margin: "0 0 4px",
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "clamp(24px, 2.8vw, 38px)",
              fontWeight: 700,
              color: "#111",
              lineHeight: 1.25,
            }}
          >
            Our guests share their thoughts
          </h2>

          <p
            style={{
              margin: "0 0 32px",
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(16px, 1.8vw, 22px)",
              color: "#111",
              fontWeight: 400,
            }}
          >
            Testimonials
          </p>

          {/* quote mark */}
          <div
            style={{
              color: "#c0392b",
              fontSize: "52px",
              lineHeight: 0.9,
              marginBottom: "14px",
              fontFamily: "Georgia, serif",
              fontWeight: 700,
            }}
          >
            "
          </div>

          {/* quote */}
          <p
            key={`q-${current.id}`}
            style={{
              margin: "0 0 24px",
              color: "#222",
              fontSize: "clamp(13px, 1.3vw, 15px)",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              lineHeight: 1.85,
              animation: "fadeInUp 0.45s ease",
            }}
          >
            {current.quote}
          </p>

          {/* author */}
          <p
            key={`a-${current.id}`}
            style={{
              margin: "0 0 36px",
              fontSize: "14px",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              animation: "fadeInUp 0.45s ease 0.1s both",
            }}
          >
            <span style={{ color: "#c0392b", fontWeight: 600 }}>{current.name}</span>{" "}
            <span style={{ color: "#666" }}>{current.country}</span>
          </p>

          {/* gold arrows */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
            <GoldBtn onClick={prev}>←</GoldBtn>
            <GoldBtn onClick={next}>→</GoldBtn>
          </div>

          {/* dot indicators */}
          <div style={{ display: "flex", gap: "7px" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "22px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: i === index ? "#8a7c3f" : "#ccc",
                  cursor: "pointer",
                  padding: 0,
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}