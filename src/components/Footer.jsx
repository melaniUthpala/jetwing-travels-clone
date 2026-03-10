import { useState } from "react";

import logoImg      from "../assets/images/main-logo.png";
import safeTravels  from "../assets/images/safe-travel.png";
import aftaImg      from "../assets/images/afta.png";
import lataImg      from "../assets/images/lata.png";
import pataImg      from "../assets/images/pata.png";
import sriLankaImg  from "../assets/images/sri-lanka.png";

/* ─── small helpers ─────────────────────────────── */
const Col = ({ title, links }) => (
  <div style={{ minWidth: "160px" }}>
    <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                 marginBottom: "18px", marginTop: 0 }}>{title}</h4>
    <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {links.map((l) => (
        <li key={l} style={{ marginBottom: "10px" }}>
          <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                               textDecoration: "none", lineHeight: 1.5 }}
             onMouseEnter={e => e.target.style.color = "#fff"}
             onMouseLeave={e => e.target.style.color = "#aab8c2"}>
            {l}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialBtn = ({ href, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noreferrer"
       onMouseEnter={() => setHov(true)}
       onMouseLeave={() => setHov(false)}
       style={{
         width: "40px", height: "40px", borderRadius: "50%",
         border: "1.5px solid #8a7c3f",
         display: "flex", alignItems: "center", justifyContent: "center",
         color: hov ? "#fff" : "#ccc",
         backgroundColor: hov ? "#8a7c3f" : "transparent",
         transition: "all 0.2s ease",
         textDecoration: "none", fontSize: "15px", flexShrink: 0,
       }}>
      {children}
    </a>
  );
};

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

/* ─── Newsletter ─────────────────────────────────── */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  return (
    <div style={{
      background: "linear-gradient(135deg, #0d1b2a 0%, #1a2f45 50%, #0d1b2a 100%)",
      padding: "80px 40px",
      textAlign: "center",
    }}>
      <h2 style={{ color: "#fff", fontSize: "clamp(22px, 3vw, 32px)",
                   fontFamily: "'Georgia', serif", fontWeight: 600,
                   margin: "0 0 12px" }}>
        Subscribe to our Newsletter
      </h2>
      <p style={{ color: "#aab8c2", fontSize: "14px", margin: "0 0 36px" }}>
        For the latest updates and special offers.
      </p>

      <div style={{
        display: "flex", maxWidth: "1060px", margin: "0 auto",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}>
        {/* input box */}
        <div style={{
          flex: 1, background: "#fff", padding: "0 24px",
          display: "flex", flexDirection: "column", justifyContent: "center",
          minHeight: "80px",
        }}>
          <label style={{ color: "#444", fontSize: "12px", marginBottom: "4px",
                          textAlign: "left", display: "block" }}>
            Enter your email here.
          </label>
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              border: "none", outline: "none", fontSize: "15px",
              color: "#222", background: "transparent",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              width: "100%",
            }}
          />
        </div>
        {/* submit btn */}
        <button
          style={{
            background: "#8a7c3f", color: "#fff", border: "none",
            padding: "0 48px", fontSize: "15px", fontWeight: 600,
            letterSpacing: "0.08em", cursor: "pointer",
            display: "flex", alignItems: "center", gap: "10px",
            minHeight: "80px", transition: "background 0.2s",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#6b5f2e"}
          onMouseLeave={e => e.currentTarget.style.background = "#8a7c3f"}
        >
          SUBMIT
          <span style={{ fontSize: "18px", lineHeight: 1 }}>›</span>
        </button>
      </div>
    </div>
  );
};

/* ─── Main Footer ────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      {/* Newsletter */}
      <Newsletter />

      {/* Dark footer body */}
      <div style={{
        background: "linear-gradient(180deg, #0d1b2a 0%, #091422 100%)",
        padding: "60px 40px 0",
        color: "#aab8c2",
      }}>
        {/* ── 4-column links grid ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto 48px",
        }}>
          {/* Col 1 – Navigation */}
          <Col title="Navigation" links={[
            "Home","About Us","Destinations","Experiences",
            "Tours","Events Calendar","Blog","Contact Us",
          ]} />

          {/* Col 2 – Jetwing Family */}
          <div>
            <Col title="Jetwing Family" links={[
              "Jetwing Hotels","Sri Lanka Tailor-Made","Jetwing Journeys",
              "Jetwing Eco Holidays","Jetwing Events","Jetwing Air",
              "Jetwing Adventures","Jet Leisure Maldives",
            ]} />
            <div style={{ marginTop: "32px" }}>
              <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                           marginBottom: "14px", marginTop: 0 }}>Quick Links</h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {["Privacy Policy","Terms & Conditions","E – Brochure","FAQ"].map(l => (
                  <li key={l} style={{ marginBottom: "10px" }}>
                    <a href="#" style={{ color: "#aab8c2", fontSize: "13.5px",
                                        textDecoration: "none" }}
                       onMouseEnter={e => e.target.style.color = "#fff"}
                       onMouseLeave={e => e.target.style.color = "#aab8c2"}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3 – Tour */}
          <Col title="Tour" links={[
            "Authentic Ceylon","Plan Your Trip","Adventurous Spirit",
            "Barefoot Luxury","Following the Wild","Romantic Serendipity",
            "Island of Wellness","Join a Group",
          ]} />

          {/* Col 4 – Hotline */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "15px", fontWeight: 600,
                         marginBottom: "18px", marginTop: 0 }}>Hotline</h4>

            <div style={{ display: "flex", alignItems: "center", gap: "12px",
                          marginBottom: "8px" }}>
              {/* phone icon circle */}
              <div style={{
                width: "38px", height: "38px", borderRadius: "50%",
                border: "2px solid #8a7c3f",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                     stroke="#8a7c3f" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <span style={{ color: "#fff", fontSize: "22px", fontWeight: 600,
                             letterSpacing: "0.02em" }}>
                +94 77 726 5746
              </span>
            </div>

            <p style={{ color: "#aab8c2", fontSize: "12.5px",
                        marginBottom: "28px", marginTop: "4px" }}>
              (24/7) Only for international inquiries
            </p>

            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600,
                        marginBottom: "8px", marginTop: 0 }}>
              Jetwing Travels (Private) Ltd
            </p>
            <p style={{ color: "#aab8c2", fontSize: "13px", lineHeight: 1.7,
                        marginBottom: "20px", marginTop: 0 }}>
              46/26, Navam Mawatha,<br />
              Colombo 02,<br />
              SRI LANKA.
            </p>

            <p style={{ color: "#fff", fontSize: "13.5px", fontWeight: 600,
                        marginBottom: "4px", marginTop: 0 }}>General:</p>
            <p style={{ color: "#aab8c2", fontSize: "13px",
                        marginBottom: "16px", marginTop: 0 }}>
              E-mail:{" "}
              <a href="mailto:inquiries@jetwingtravels.com"
                 style={{ color: "#aab8c2", textDecoration: "none" }}
                 onMouseEnter={e => e.target.style.color = "#fff"}
                 onMouseLeave={e => e.target.style.color = "#aab8c2"}>
                inquiries@jetwingtravels.com
              </a>
            </p>

            <p style={{ color: "#fff", fontSize: "13.5px", fontWeight: 600,
                        marginBottom: "4px", marginTop: 0 }}>Opening Hours</p>
            <p style={{ color: "#aab8c2", fontSize: "13px", marginTop: 0 }}>
              Mon - Fri: 9 am to 5 pm
            </p>
          </div>
        </div>

        {/* ── Stay Connected row ── */}
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap", gap: "24px",
          paddingBottom: "40px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          {/* Social icons */}
          <div>
            <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600,
                        marginBottom: "14px", marginTop: 0 }}>Stay Connected:</p>
            <div style={{ display: "flex", gap: "10px" }}>
              <SocialBtn href="#"><FbIcon /></SocialBtn>
              <SocialBtn href="#"><XIcon /></SocialBtn>
              <SocialBtn href="#"><YtIcon /></SocialBtn>
              <SocialBtn href="#"><LiIcon /></SocialBtn>
              <SocialBtn href="#"><IgIcon /></SocialBtn>
              <SocialBtn href="#"><TkIcon /></SocialBtn>
            </div>
          </div>

          {/* Logo */}
          <img src={logoImg} alt="Jetwing Travels"
               style={{ height: "52px", objectFit: "contain" }} />
        </div>

        {/* ── Certification logos row ── */}
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-around",
          flexWrap: "wrap", gap: "24px",
          padding: "36px 0 32px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <img src={safeTravels} alt="Safe Travels"
               style={{ height: "56px", objectFit: "contain", opacity: 0.85 }} />
          <img src={aftaImg} alt="AFTA"
               style={{ height: "46px", objectFit: "contain", opacity: 0.85 }} />
          <img src={lataImg} alt="IATA"
               style={{ height: "40px", objectFit: "contain", opacity: 0.85 }} />
          <img src={pataImg} alt="PATA"
               style={{ height: "46px", objectFit: "contain", opacity: 0.85 }} />
          <img src={sriLankaImg} alt="Sri Lanka Tourism"
               style={{ height: "36px", objectFit: "contain", opacity: 0.85 }} />
        </div>

        {/* ── Copyright ── */}
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          padding: "20px 0",
          textAlign: "left",
        }}>
          <p style={{ color: "#aab8c2", fontSize: "13px", margin: 0 }}>
            © 2026 Jetwing Travels.&nbsp; All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}