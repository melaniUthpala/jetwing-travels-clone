import { useState, useRef, useEffect } from "react";

import logoImg     from "../assets/images/main-logo.png";
import safeTravels from "../assets/images/safe-travel.png";
import aftaImg     from "../assets/images/afta.png";
import lataImg     from "../assets/images/lata.png";
import pataImg     from "../assets/images/pata.png";
import sriLankaImg from "../assets/images/sri-lanka.png";

/* ─── SVG social icons ───────────────────────────── */
const FbIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L2.25 2.25h6.938l4.265 5.638zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const YtIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 001.95-1.97A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
  </svg>
);
const LiIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zm2-4a2 2 0 110 4 2 2 0 010-4z"/>
  </svg>
);
const IgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const TkIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z"/>
  </svg>
);

const socialLinks = [
  { icon: <FbIcon />, href: "#" },
  { icon: <XIcon />,  href: "#" },
  { icon: <YtIcon />, href: "#" },
  { icon: <LiIcon />, href: "#" },
  { icon: <IgIcon />, href: "#" },
  { icon: <TkIcon />, href: "#" },
];

const certLogos = [
  { src: safeTravels, alt: "Safe Travels",     h: "56px" },
  { src: aftaImg,     alt: "AFTA",             h: "46px" },
  { src: lataImg,     alt: "LATA",             h: "40px" },
  { src: pataImg,     alt: "PATA",             h: "46px" },
  { src: sriLankaImg, alt: "Sri Lanka Tourism", h: "36px" },
];

/* ─── Accordion section (mobile only) ───────────── */
const AccordionSection = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between",
          background: "none", border: "none", cursor: "pointer",
          padding: "20px 0", color: "#fff",
        }}
      >
        <span style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.01em" }}>
          {title}
        </span>
        {/* + / – circle */}
        <span style={{
          width: "28px", height: "28px", borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", lineHeight: 1, color: "rgba(255,255,255,0.7)",
          flexShrink: 0,
        }}>
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <ul style={{
          listStyle: "none", margin: "0 0 20px", padding: 0,
        }}>
          {children}
        </ul>
      )}
    </div>
  );
};

const AccLink = ({ label }) => (
  <li style={{ padding: "10px 0" }}>
    <a href="#" style={{
      color: "#aab8c2", fontSize: "14px", textDecoration: "none",
      display: "flex", alignItems: "center", gap: "10px",
    }}>
      <span style={{
        display: "inline-block", width: "6px", height: "6px",
        background: "#8a7c3f", borderRadius: "1px", flexShrink: 0,
      }} />
      {label}
    </a>
  </li>
);

/* ─── Cert logo carousel (mobile) — auto-animates ── */
const CertCarousel = () => {
  const [page, setPage] = useState(0);
  const perPage    = 2;
  const totalPages = Math.ceil(certLogos.length / perPage);
  const visible    = certLogos.slice(page * perPage, page * perPage + perPage);

  // Auto-advance every 2.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setPage(p => (p + 1) % totalPages);
    }, 2500);
    return () => clearInterval(timer);
  }, [totalPages]);

  return (
    <div style={{ textAlign: "center", padding: "32px 0 24px" }}>
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center",
        gap: "32px", minHeight: "70px",
      }}>
        {visible.map((c) => (
          <img key={c.alt} src={c.src} alt={c.alt}
               style={{ height: c.h, objectFit: "contain", opacity: 0.85 }} />
        ))}
      </div>
      {/* dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "20px" }}>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button key={i} onClick={() => setPage(i)}
            style={{
              width: i === page ? "12px" : "10px",
              height: i === page ? "12px" : "10px",
              borderRadius: "50%",
              background: i === page ? "#8a7c3f" : "rgba(255,255,255,0.3)",
              border: "none", cursor: "pointer", padding: 0,
              transition: "all 0.2s",
            }}
          />
        ))}
      </div>
    </div>
  );
};

/* ─── Newsletter ─────────────────────────────────── */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  return (
    <div style={{
      background: "linear-gradient(135deg, #0d1b2a 0%, #1a2f45 50%, #0d1b2a 100%)",
      padding: "60px 24px",
      textAlign: "center",
    }}>
      <h2 style={{
        color: "#fff", fontSize: "clamp(22px, 5vw, 32px)",
        fontFamily: "'Georgia', serif", fontWeight: 600,
        margin: "0 0 12px", lineHeight: 1.3,
      }}>
        Subscribe to our Newsletter
      </h2>
      <p style={{ color: "#aab8c2", fontSize: "14px", margin: "0 0 36px" }}>
        For the latest updates and special offers.
      </p>

      {/* Mobile: stacked. Desktop: side-by-side */}
      <div style={{
        maxWidth: "1060px", margin: "0 auto",
        display: "flex", flexDirection: "column",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
        className="newsletter-form"
      >
        <div style={{
          background: "#fff", padding: "16px 24px",
          display: "flex", flexDirection: "column", justifyContent: "center",
          minHeight: "70px",
        }}>
          <label style={{
            color: "#444", fontSize: "12px", marginBottom: "4px",
            textAlign: "left", display: "block",
          }}>
            Enter your email here.
          </label>
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              border: "none", outline: "none", fontSize: "15px",
              color: "#222", background: "transparent", width: "100%",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
            }}
          />
        </div>
        <button
          style={{
            background: "#8a7c3f", color: "#fff", border: "none",
            padding: "0 48px", fontSize: "15px", fontWeight: 600,
            letterSpacing: "0.08em", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "10px", minHeight: "70px",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#6b5f2e"}
          onMouseLeave={e => e.currentTarget.style.background = "#8a7c3f"}
        >
          SUBMIT <span style={{ fontSize: "18px" }}>›</span>
        </button>
      </div>

      {/* Desktop: side-by-side override */}
      <style>{`
        @media (min-width: 768px) {
          .newsletter-form { flex-direction: row !important; }
          .newsletter-form > div { flex: 1; }
        }
        /* Footer accordion only on mobile */
        .footer-desktop { display: none; }
        .footer-mobile  { display: block; }
        @media (min-width: 768px) {
          .footer-desktop { display: grid !important; }
          .footer-mobile  { display: none !important; }
          .cert-mobile    { display: none !important; }
          .cert-desktop   { display: flex !important; }
          .social-row     { flex-direction: row !important; }
        }
      `}</style>
    </div>
  );
};

/* ─── Main Footer ────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      <Newsletter />

      {/* Dark footer body */}
      <div style={{
        background: "linear-gradient(180deg, #0d1b2a 0%, #091422 100%)",
        color: "#aab8c2",
      }}>

        {/* ════════════════════════════════════════
            MOBILE: accordion columns
        ════════════════════════════════════════ */}
        <div className="footer-mobile" style={{ padding: "0 20px" }}>

          <AccordionSection title="Navigation">
            {["Home","About Us","Destinations","Experiences",
              "Tours","Events Calendar","Blog","Contact Us"].map(l => (
              <AccLink key={l} label={l} />
            ))}
          </AccordionSection>

          <AccordionSection title="Quick Links">
            {["Privacy Policy","Terms & Conditions","E – Brochure","FAQ"].map(l => (
              <AccLink key={l} label={l} />
            ))}
          </AccordionSection>

          <AccordionSection title="Jetwing Family">
            {["Jetwing Hotels","Sri Lanka Tailor-Made","Jetwing Journeys",
              "Jetwing Eco Holidays","Jetwing Events","Jetwing Air",
              "Jetwing Adventures","Jet Leisure Maldives"].map(l => (
              <AccLink key={l} label={l} />
            ))}
          </AccordionSection>

          <AccordionSection title="Tour">
            {["Authentic Ceylon","Plan Your Trip","Adventurous Spirit",
              "Barefoot Luxury","Following the Wild","Romantic Serendipity",
              "Island of Wellness","Join a Group"].map(l => (
              <AccLink key={l} label={l} />
            ))}
          </AccordionSection>

          {/* Hotline — mobile centered */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "32px 0", textAlign: "center",
          }}>
            <h4 style={{ color: "#fff", fontSize: "16px", fontWeight: 700,
                         marginBottom: "20px", marginTop: 0 }}>Hotline</h4>

            <div style={{
              width: "48px", height: "48px", borderRadius: "50%",
              border: "2px solid #8a7c3f",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                   stroke="#8a7c3f" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 015.19 12a19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </div>

            <p style={{ color: "#fff", fontSize: "28px", fontWeight: 700,
                        margin: "0 0 8px", letterSpacing: "0.02em" }}>
              +94 77 726 5746
            </p>
            <p style={{ color: "#aab8c2", fontSize: "13px", margin: "0 0 24px" }}>
              (24/7) Only for international inquiries
            </p>

            <p style={{ color: "#fff", fontSize: "15px", fontWeight: 700,
                        margin: "0 0 4px" }}>
              Jetwing Travels (Private) Ltd
            </p>
            <p style={{ color: "#aab8c2", fontSize: "13px", lineHeight: 1.8,
                        margin: "0 0 20px" }}>
              46/26, Navam Mawatha,<br />
              Colombo 02,<br />
              SRI LANKA.
            </p>

            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 700,
                        margin: "0 0 4px" }}>General:</p>
            <p style={{ color: "#aab8c2", fontSize: "13px", margin: "0 0 16px" }}>
              E-mail:{" "}
              <a href="mailto:inquiries@jetwingtravels.com"
                 style={{ color: "#aab8c2", textDecoration: "none" }}>
                inquiries@jetwingtravels.com
              </a>
            </p>

            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 700,
                        margin: "0 0 4px" }}>Opening Hours</p>
            <p style={{ color: "#aab8c2", fontSize: "13px", margin: 0 }}>
              Mon - Fri: 9 am to 5 pm
            </p>
          </div>

          {/* Stay Connected — mobile: social icons */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "28px 0", textAlign: "center",
          }}>
            <p style={{ color: "#fff", fontSize: "15px", fontWeight: 700,
                        marginBottom: "18px", marginTop: 0 }}>
              Stay Connected:
            </p>
            <div style={{
              display: "flex", flexWrap: "wrap",
              justifyContent: "center", gap: "12px",
            }}>
              {socialLinks.map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                   style={{
                     width: "44px", height: "44px", borderRadius: "50%",
                     border: "1.5px solid #8a7c3f",
                     display: "flex", alignItems: "center", justifyContent: "center",
                     color: "#ccc", textDecoration: "none", fontSize: "15px",
                   }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Logo — mobile centered, below social */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "28px 0", textAlign: "center",
          }}>
            <img src={logoImg} alt="Jetwing Travels"
                 style={{ height: "60px", objectFit: "contain" }} />
          </div>

          {/* Cert logos — mobile carousel, below logo */}
          <div className="cert-mobile"
               style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <CertCarousel />
          </div>

        </div>

        {/* ════════════════════════════════════════
            DESKTOP: original 4-column grid
        ════════════════════════════════════════ */}
        <div className="footer-desktop" style={{
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "60px 40px 0",
        }}>
          {/* Col 1 */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                         marginBottom: "18px", marginTop: 0 }}>Navigation</h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {["Home","About Us","Destinations","Experiences",
                "Tours","Events Calendar","Blog","Contact Us"].map(l => (
                <li key={l} style={{ marginBottom: "10px" }}>
                  <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                                       textDecoration: "none" }}
                     onMouseEnter={e => e.target.style.color = "#fff"}
                     onMouseLeave={e => e.target.style.color = "#aab8c2"}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                         marginBottom: "18px", marginTop: 0 }}>Jetwing Family</h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {["Jetwing Hotels","Sri Lanka Tailor-Made","Jetwing Journeys",
                "Jetwing Eco Holidays","Jetwing Events","Jetwing Air",
                "Jetwing Adventures","Jet Leisure Maldives"].map(l => (
                <li key={l} style={{ marginBottom: "10px" }}>
                  <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                                       textDecoration: "none" }}
                     onMouseEnter={e => e.target.style.color = "#fff"}
                     onMouseLeave={e => e.target.style.color = "#aab8c2"}>{l}</a>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "32px" }}>
              <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                           marginBottom: "14px", marginTop: 0 }}>Quick Links</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {["Privacy Policy","Terms & Conditions","E – Brochure","FAQ"].map(l => (
                  <li key={l} style={{ marginBottom: "10px" }}>
                    <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                                         textDecoration: "none" }}
                       onMouseEnter={e => e.target.style.color = "#fff"}
                       onMouseLeave={e => e.target.style.color = "#aab8c2"}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                         marginBottom: "18px", marginTop: 0 }}>Tour</h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {["Authentic Ceylon","Plan Your Trip","Adventurous Spirit",
                "Barefoot Luxury","Following the Wild","Romantic Serendipity",
                "Island of Wellness","Join a Group"].map(l => (
                <li key={l} style={{ marginBottom: "10px" }}>
                  <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                                       textDecoration: "none" }}
                     onMouseEnter={e => e.target.style.color = "#fff"}
                     onMouseLeave={e => e.target.style.color = "#aab8c2"}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Hotline */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                         marginBottom: "18px", marginTop: 0 }}>Hotline</h4>
            <div style={{ display: "flex", alignItems: "center", gap: "12px",
                          marginBottom: "8px" }}>
              <div style={{
                width: "38px", height: "38px", borderRadius: "50%",
                border: "2px solid #8a7c3f",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                     stroke="#8a7c3f" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 015.19 12a19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <span style={{ color: "#fff", fontSize: "22px", fontWeight: 600 }}>
                +94 77 726 5746
              </span>
            </div>
            <p style={{ color: "#aab8c2", fontSize: "12.5px", marginBottom: "28px", marginTop: "4px" }}>
              (24/7) Only for international inquiries
            </p>
            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600, marginBottom: "8px", marginTop: 0 }}>
              Jetwing Travels (Private) Ltd
            </p>
            <p style={{ color: "#aab8c2", fontSize: "13px", lineHeight: 1.7, marginBottom: "20px", marginTop: 0 }}>
              46/26, Navam Mawatha,<br />Colombo 02,<br />SRI LANKA.
            </p>
            <p style={{ color: "#fff", fontSize: "13.5px", fontWeight: 600, marginBottom: "4px", marginTop: 0 }}>General:</p>
            <p style={{ color: "#aab8c2", fontSize: "13px", marginBottom: "16px", marginTop: 0 }}>
              E-mail:{" "}
              <a href="mailto:inquiries@jetwingtravels.com"
                 style={{ color: "#aab8c2", textDecoration: "none" }}
                 onMouseEnter={e => e.target.style.color = "#fff"}
                 onMouseLeave={e => e.target.style.color = "#aab8c2"}>
                inquiries@jetwingtravels.com
              </a>
            </p>
            <p style={{ color: "#fff", fontSize: "13.5px", fontWeight: 600, marginBottom: "4px", marginTop: 0 }}>Opening Hours</p>
            <p style={{ color: "#aab8c2", fontSize: "13px", marginTop: 0 }}>Mon - Fri: 9 am to 5 pm</p>
          </div>
        </div>

        {/* ── Desktop: Stay Connected row ── */}
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap", gap: "24px",
          padding: "48px 40px 40px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }} className="footer-desktop-row">
          <div>
            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600,
                        marginBottom: "14px", marginTop: 0 }}>Stay Connected:</p>
            <div style={{ display: "flex", gap: "10px" }}>
              {socialLinks.map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                   style={{
                     width: "40px", height: "40px", borderRadius: "50%",
                     border: "1.5px solid #8a7c3f",
                     display: "flex", alignItems: "center", justifyContent: "center",
                     color: "#ccc", textDecoration: "none", fontSize: "15px",
                   }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
          <img src={logoImg} alt="Jetwing Travels"
               style={{ height: "52px", objectFit: "contain" }} />
        </div>

        {/* ── Desktop: Cert logos ── */}
        <div className="cert-desktop" style={{
          display: "none",
          maxWidth: "1200px", margin: "0 auto",
          alignItems: "center", justifyContent: "space-around",
          flexWrap: "wrap", gap: "24px",
          padding: "36px 40px 32px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          {certLogos.map(c => (
            <img key={c.alt} src={c.src} alt={c.alt}
                 style={{ height: c.h, objectFit: "contain", opacity: 0.85 }} />
          ))}
        </div>

        {/* ── Copyright ── */}
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          padding: "20px 24px",
        }}>
          <p style={{ color: "#aab8c2", fontSize: "13px", margin: 0 }}>
            © 2026 Jetwing Travels.&nbsp; All Rights Reserved
          </p>
        </div>

        {/* Desktop-only row visibility fix */}
        <style>{`
          .footer-desktop-row { display: none !important; }
          @media (min-width: 768px) {
            .footer-desktop-row { display: flex !important; }
          }
        `}</style>
      </div>
    </footer>
  );
}