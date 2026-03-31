import { useState } from "react";
import heroBg from "../assets/images/Leadership/Leadership1.jpg";
import shiromalImg from "../assets/images/Leadership/shiromal-large-img.jpg";

// ── WhatsApp icon ──
const WA_NUMBER = "94777265746";
const WA_MESSAGE = "How may I help you today ?";
const WaIcon = ({ size = 28, color = "#25d366" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="24" fill={color} />
    <path d="M24 10C16.268 10 10 16.268 10 24c0 2.96.87 5.72 2.37 8.04L10 38l6.18-1.62A13.94 13.94 0 0024 38c7.732 0 14-6.268 14-14S31.732 10 24 10z" fill="#fff" />
    <path d="M31.5 27.9c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.19-.57-.34z" fill="#25d366" />
  </svg>
);

// ── JetwingDot icon ──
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

// ── Inline WhatsApp Float ──
function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const openWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(WA_MESSAGE)}`, "_blank");
  };
  return (
    <>
      {open && (
        <div className="wa-popup" style={{ position: "fixed", bottom: 96, right: 24, zIndex: 10000, borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.22)", fontFamily: "'Raleway', sans-serif", animation: "waFadeUp 0.2s ease forwards" }}>
          <div style={{ background: "#25d366", padding: "18px 18px 16px", display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <WaIcon size={26} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 17, lineHeight: 1.25 }}>Start a Conversation</div>
              <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 12.5, marginTop: 5, lineHeight: 1.5 }}>Hi! Click one of our member below to chat on WhatsApp</div>
            </div>
          </div>
          <div style={{ background: "#fff", padding: "14px 14px 12px" }}>
            <p style={{ fontSize: 12, color: "#aaa", margin: "0 0 12px", textAlign: "center" }}>The team typically replies in a few minutes.</p>
            <div
              onClick={openWhatsApp}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 13px", border: "1px solid #eee", borderRadius: 8, cursor: "pointer", marginBottom: 8, background: "#fff", transition: "background 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f4fdf6")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e6f9ed", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <WaIcon size={22} color="#25d366" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>Jetwing Travels</div>
                <div style={{ fontSize: 12, color: "#888" }}>Jetwing Travels</div>
              </div>
              <WaIcon size={22} color="#25d366" />
            </div>
          </div>
        </div>
      )}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 10001, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        {open && (
          <div onClick={() => setOpen(false)} style={{ width: 44, height: 44, borderRadius: "50%", background: "#555", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: 18, boxShadow: "0 2px 10px rgba(0,0,0,0.2)", userSelect: "none" }}>✕</div>
        )}
        <div
          onClick={() => setOpen((p) => !p)}
          style={{ width: 56, height: 56, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 20px rgba(37,211,102,0.5)", transition: "transform 0.2s ease, box-shadow 0.2s ease", userSelect: "none" }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(37,211,102,0.65)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.5)"; }}
        >
          <WaIcon size={30} color="#fff" />
        </div>
      </div>
    </>
  );
}

// ── Accordion Section ──
function AccordionSection({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #d4c97a" }}>
      <div
        onClick={() => setOpen((p) => !p)}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 0", cursor: "pointer", userSelect: "none" }}
      >
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 500, color: "#111" }}>
          {title}
        </span>
        <span style={{ fontSize: 26, color: "#888", fontWeight: 300, lineHeight: 1 }}>
          {open ? "−" : "+"}
        </span>
      </div>
      {open && (
        <div style={{ padding: "0 0 28px" }}>
          {children}
        </div>
      )}
    </div>
  );
}

// ── Team member card ──
function TeamCard({ img, name, title }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ width: 120, height: 120, borderRadius: "50%", overflow: "hidden", margin: "0 auto 12px", background: "#eee" }}>
        {img
          ? <img src={img} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div style={{ width: "100%", height: "100%", background: "#ddd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: "#999" }}>👤</div>
        }
      </div>
      <div style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>{name}</div>
      <div style={{ fontSize: 12, color: "#777", marginTop: 4 }}>{title}</div>
    </div>
  );
}

const directors = [
  { name: "Shiromal Cooray", title: "Chairman & Managing Director" },
  { name: "Niroshan Mendis", title: "Director" },
  { name: "Dilini Cooray", title: "Director" },
];

const seniorManagers = [
  { name: "Prasad Weerawardana", title: "General Manager - Operations" },
  { name: "Chatura Dias", title: "Head of Sales" },
  { name: "Chamari Silva", title: "Head of Marketing" },
  { name: "Ruwantha Perera", title: "Finance Manager" },
];

// ── All responsive styles ──
const globalStyles = `
  /* Animations */
  @keyframes scrollLineDown {
    0%   { top: -40%; opacity: 1; }
    100% { top: 110%; opacity: 0; }
  }
  @keyframes waFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Scroll indicator — visible by default */
  .ld-scroll-indicator {
    display: flex;
  }

  /* WhatsApp popup — desktop default */
  .wa-popup {
    width: 310px;
  }

  /* Breadcrumb — desktop default */
  .ld-breadcrumb {
    padding: 16px 60px;
  }

  /* Shiromal section — desktop default */
  .ld-shiromal-section {
    padding: 70px 60px;
  }
  .ld-shiromal-columns {
    flex-direction: row;
    gap: 50px;
  }
  .ld-shiromal-img-wrap {
    flex: 0 0 420px;
    max-width: 100%;
  }

  /* Team section — desktop default */
  .ld-team-section {
    padding: 60px 60px 80px;
  }

  /* ── TABLET (≤ 900px) ── */
  @media (max-width: 900px) {
    .ld-breadcrumb {
      padding: 14px 28px;
    }
    .ld-shiromal-section {
      padding: 50px 28px;
    }
    .ld-shiromal-img-wrap {
      flex: 0 0 100%;
    }
    .ld-team-section {
      padding: 50px 28px 60px;
    }
  }

  /* ── MOBILE (≤ 600px) ── */
  @media (max-width: 600px) {
    /* Hide scroll indicator */
    .ld-scroll-indicator {
      display: none;
    }

    /* Breadcrumb */
    .ld-breadcrumb {
      padding: 12px 18px;
    }

    /* Shiromal section */
    .ld-shiromal-section {
      padding: 36px 18px;
    }

    /* Stack columns vertically — image below text */
    .ld-shiromal-columns {
      flex-direction: column;
      gap: 32px;
    }

    /* Image block full width, decorative bg block hidden on small screens */
    .ld-shiromal-img-wrap {
      flex: 0 0 100%;
    }
    .ld-magenta-block {
      display: none;
    }
    .ld-shiromal-photo {
      width: 100% !important;
    }

    /* Team section */
    .ld-team-section {
      padding: 36px 18px 50px;
    }

    /* Team cards — center nicely on small screens */
    .ld-team-grid {
      gap: 28px;
      justify-content: center;
    }

    /* WhatsApp popup — fit screen */
    .wa-popup {
      width: calc(100vw - 32px);
      right: 16px;
      bottom: 90px;
    }
  }
`;

export default function Leadership() {
  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#111", background: "#fff" }}>

      <style>{globalStyles}</style>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 500,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={heroBg}
          alt="Leadership Hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.48) 100%)", zIndex: 1 }} />

        {/* Center text */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(38px, 6vw, 80px)", fontWeight: 400, color: "#fff", margin: 0, lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
            Hospitality Excellence
          </h1>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "clamp(15px, 2vw, 20px)", color: "#fff", marginTop: 16, letterSpacing: "0.03em", textShadow: "0 1px 6px rgba(0,0,0,0.2)" }}>
            Guiding with Passion, Leading with Heart
          </p>
        </div>

        {/* Animated SCROLL indicator */}
        <div
          className="ld-scroll-indicator"
          style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 50, zIndex: 3, flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}
        >
          <span style={{ writingMode: "vertical-rl", textOrientation: "mixed", color: "#fff", fontSize: 10, letterSpacing: "0.28em", fontWeight: 700, opacity: 0.85, textTransform: "uppercase", userSelect: "none" }}>
            SCROLL
          </span>
          <div style={{ position: "relative", width: 1, height: 72, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, width: "100%", height: "35%", background: "rgba(255,255,255,0.95)", animation: "scrollLineDown 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* ── BREADCRUMB ── */}
      <div className="ld-breadcrumb" style={{ borderBottom: "1px solid #eaeaea", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: "#666" }}>🏠 Home</span>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#666" }}>About Us</span>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e30079", display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "#333", fontWeight: 600 }}>Leadership</span>
      </div>

      {/* ── SHIROMAL COORAY SECTION ── */}
      <section className="ld-shiromal-section" style={{ maxWidth: 1300, margin: "0 auto" }}>

        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <JetwingDot />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>The Outstanding Leadership</span>
        </div>

        {/* Sub label */}
        <p style={{ fontSize: 14, color: "#666", margin: "0 0 12px" }}>Chairman &amp; Managing Director</p>

        {/* Name */}
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#111", margin: "0 0 36px", letterSpacing: "0.02em" }}>
          SHIROMAL COORAY
        </h1>

        {/* Two-column: text left, image right */}
        <div className="ld-shiromal-columns" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>

          {/* LEFT — text */}
          <div style={{ flex: "1 1 480px", minWidth: 280 }}>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333", marginBottom: 22 }}>
              The warmth of her wide smile and her utter unaffected nature distract all who meet Shiromal Cooray as to what she really is: a leading figure in the travel industry who is prominently placed amongst the 50 most powerful women of business in Sri Lanka and the highly efficient and effective Chairman &amp; Managing Director of Jetwing Travels: the main in-bound tour operator arm of Jetwing.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333", marginBottom: 22 }}>
              As the daughter of Herbert Cooray – the founder and late Chairman of Jetwing, Shiromal was in essence an heir to his legacy – but ever independent of spirit, she had no wish to be a part of the family business and veered away from the leisure industry altogether to gain qualifications in finance. Subsequently, she joined the vibrant world of advertising – as an accountant at JWT, one of the leading ad agencies in Sri Lanka. Thriving in the fast paced, exciting atmosphere, she handled both accounts and media, rising quickly to become the Finance Director. When the opportunity arose to take up a similar post at JWT Hong Kong, she was glad to broaden her career prospects in the region, gaining valuable experience.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333", marginBottom: 22 }}>
              Leaving advertising after 7 years, she returned to Sri Lanka and to the Jetwing family to reinvent the travel division. The sector was increasing in scope in the early 90s and she entered the challenge of growing the business with her usual resoluteness and foresight, inspired and guided by her mentor and father. Over the years, Shiromal has steered the company's progress to the success it enjoys today, but in her unassuming manner regards achievements as the norm, passing the credit on to the unstinted support of her team.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333", marginBottom: 22 }}>
              Deeply family oriented, Shiromal considers motherhood as possibly her greatest achievement. While travel is her line of business, it is also a pastime she enjoys – especially voyages of discovery to places that are off the everyday map. She loves to read – when time permits and has a passionate interest in nature and the great outdoors.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333", marginBottom: 22 }}>
              A Fellow Member of the Chartered Institute of Management Accountants (UK), Shiromal also has an MBA from (the University of Colombo). A dynamic presence in the corporate arena, she is the former Vice-President of the Travel Agents Association of Sri Lanka (TAASL) and the former President of the Sri Lanka Association of Inbound Tour Operators (SLAITO) – the foremost representative body for tour operators in Sri Lanka. She was also elected recently as the Chairperson of the Sri Lanka Institute of Directors (SLID).
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#333" }}>
              As a director on the Board of Jetwing, she lends her invaluable support and insight to the day to day operations of the group, but also extends her expertise to all Jetwing interests that fall under the wing of travel. Shiromal is also a director at the advertising agency Leo Burnett and the investment bank Capital Alliance and commodity broker Ceylon Tea Brokers.
            </p>
          </div>

          {/* RIGHT — image with magenta block */}
          <div className="ld-shiromal-img-wrap" style={{ position: "relative" }}>
            {/* Magenta background block */}
            <div className="ld-magenta-block" style={{ position: "absolute", top: 60, right: -20, width: "55%", height: "75%", background: "#e30079", zIndex: 0 }} />
            {/* Photo */}
            <img
              className="ld-shiromal-photo"
              src={shiromalImg}
              alt="Shiromal Cooray"
              style={{ position: "relative", zIndex: 1, width: "85%", height: "auto", objectFit: "cover", display: "block" }}
            />
          </div>

        </div>
      </section>

      {/* ── TEAM OF EXCELLENCE — accordion ── */}
      <section className="ld-team-section" style={{ maxWidth: 1300, margin: "0 auto" }}>

        {/* Label + heading */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14 }}>
            <JetwingDot />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>Our Personalities</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 700, color: "#111", margin: "0 0 10px" }}>
            Meet our Team of Excellence
          </h2>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 400, fontStyle: "italic", color: "#444", margin: 0 }}>
            Jetwing family
          </p>
        </div>

        {/* Accordion */}
        <div style={{ borderTop: "1px solid #d4c97a" }}>

          <AccordionSection title="Directors">
            <div className="ld-team-grid" style={{ display: "flex", flexWrap: "wrap", gap: 36, paddingTop: 20 }}>
              {directors.map((d, i) => (
                <TeamCard key={i} name={d.name} title={d.title} />
              ))}
            </div>
          </AccordionSection>

          <AccordionSection title="Senior Managers">
            <div className="ld-team-grid" style={{ display: "flex", flexWrap: "wrap", gap: 36, paddingTop: 20 }}>
              {seniorManagers.map((m, i) => (
                <TeamCard key={i} name={m.name} title={m.title} />
              ))}
            </div>
          </AccordionSection>

        </div>
      </section>

      {/* WhatsApp */}
      <WhatsAppFloat />
    </div>
  );
}