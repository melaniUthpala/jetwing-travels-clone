import { useState } from "react";
import { Link } from "react-router-dom";

// ── Images ────────────────────────────────────────────────────────
import heroImg    from "../assets/images/destination/Galle/Fort-Lighthouse-1.jpg";
import mapImg     from "../assets/images/destination/Galle/Galle-1100x1380-1.jpg";
import exp1Img    from "../assets/images/destination/Galle/Kanneliya-Forest.jpg";
import exp2Img    from "../assets/images/destination/Galle/Fort-Lighthouse-1.jpg";
import exp3Img    from "../assets/images/destination/Galle/Negombo-fort.jpg";
import gallery1Img from "../assets/images/destination/Galle/Galle-Fort.jpg";
import gallery2Img from "../assets/images/destination/Galle/ECWxJW_Vil011-scaled.jpg";
import blog1Img   from "../assets/images/destination/Galle/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img   from "../assets/images/destination/Galle/ECWxJW_Vil011-scaled.jpg";
import blogBgImg  from "../assets/images/destination/Galle/wild.jpg";

// ── Jetwing Brand Dot ─────────────────────────────────────────────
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

const GALLERY = [gallery1Img, gallery2Img];

const EXPERIENCES = [
  {
    img: exp1Img,
    title: "Kanneliya Forest",
    desc: "The second most biodiverse destination in Sri Lanka, this UNESCO biosphere is a paradise containing a high level of biodiversity in their species.",
  },
  {
    img: exp2Img,
    title: "Fort Lighthouse",
    desc: "While the first lighthouse in Sri Lanka, this is the most notable lighthouse on the island and dates back to the mid 19th century.",
  },
  {
    img: exp3Img,
    title: "Dutch Fort",
    desc: "Built by the Portuguese in 1589, but taken over by the Dutch forces, the rich Dutch heritage has not truly withstood many tests of time.",
  },
];

// ── Component ────────────────────────────────────────────────────
export default function GallePage() {
  const [gallerySlide, setGallerySlide] = useState(0);

  return (
    <div style={{ fontFamily: "'Raleway', sans-serif", color: "#333", overflowX: "hidden" }}>
      <style>{`
        /* ── Hero ── */
        .gl-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 520px;
          overflow: hidden;
          background: #000;
        }
        .gl-hero-img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ── Breadcrumb ── */
        .gl-breadcrumb {
          padding: 18px 48px;
          display: flex; align-items: center; gap: 8px;
          font-size: 13px; color: #888;
          border-bottom: 1px solid #f0f0f0;
        }
        .gl-breadcrumb a { color: #888; text-decoration: none; }
        .gl-breadcrumb a:hover { color: #adab3f; }

        /* ── Intro ── */
        .gl-intro {
          display: flex;
          align-items: flex-start;
          gap: 48px;
          padding: 64px 48px 72px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .gl-intro-text { flex: 1; }
        .gl-intro-tagline {
          display: flex; align-items: center; gap: 10px;
          font-size: 13px; color: #adab3f;
          font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase; margin-bottom: 10px;
        }
        .gl-intro-subtitle {
          font-size: 15px; color: #666;
          margin-bottom: 20px; font-style: italic;
        }
        .gl-intro-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 700; color: #1a1a1a;
          line-height: 1.1; margin-bottom: 24px;
          letter-spacing: 0.01em;
        }
        .gl-intro-body {
          font-size: 15px; line-height: 1.85; color: #555;
        }
        .gl-intro-body p { margin-bottom: 16px; }
        .gl-intro-map {
          flex: 0 0 340px;
          max-width: 340px;
        }
        .gl-intro-map img {
          width: 100%; height: auto;
          display: block;
        }

        /* ── Featured Experiences ── */
        .gl-exp-section {
          padding: 72px 48px 80px;
          background: #fff;
        }
        .gl-exp-header {
          text-align: center;
          margin-bottom: 52px;
        }
        .gl-exp-label {
          display: flex; align-items: center; justify-content: center;
          gap: 10px;
          font-size: 13px; color: #adab3f;
          font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase; margin-bottom: 14px;
        }
        .gl-exp-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 700; color: #1a1a1a;
          margin-bottom: 4px;
        }
        .gl-exp-subtitle {
          font-size: 16px; color: #888;
        }
        .gl-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .gl-exp-card { background: #fff; }
        .gl-exp-card-img {
          width: 100%; height: 220px;
          object-fit: cover;
          display: block;
          margin-bottom: 20px;
        }
        .gl-exp-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
          color: #1a1a1a; margin-bottom: 10px;
        }
        .gl-exp-card-desc {
          font-size: 14px; line-height: 1.7; color: #666;
        }

        /* ── Gallery Slider ── */
        .gl-gallery {
          position: relative;
          width: 100%;
          height: 500px;
          overflow: hidden;
          background: #000;
        }
        .gl-gallery img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          transition: opacity 0.6s ease;
        }
        .gl-gallery-arrows {
          position: absolute;
          right: 32px; top: 50%;
          transform: translateY(-50%);
          display: flex; flex-direction: column; gap: 12px;
          z-index: 10;
        }
        .gl-arrow-btn {
          width: 46px; height: 46px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
          transition: background 0.2s;
          background: rgba(255,255,255,0.45);
          color: #444;
          backdrop-filter: blur(2px);
        }
        .gl-arrow-btn.active {
          background: #adab3f;
          color: #fff;
        }
        .gl-arrow-btn:hover { background: rgba(255,255,255,0.75); }
        .gl-arrow-btn.active:hover { background: #9fce32; }

        /* ── Blog Section ── */
        .gl-blog {
          position: relative;
          padding: 80px 48px 100px;
          overflow: hidden;
        }
        .gl-blog-bg {
          position: absolute; inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0.12;
        }
        .gl-blog-content { position: relative; z-index: 2; }
        .gl-blog-header {
          text-align: center;
          margin-bottom: 56px;
        }
        .gl-blog-header-label {
          display: flex; align-items: center; justify-content: center;
          gap: 10px;
          font-size: 14px; color: #adab3f;
          font-weight: 600; letter-spacing: 0.04em;
          margin-bottom: 16px;
        }
        .gl-blog-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 8px;
        }
        .gl-blog-subtitle {
          font-size: 16px; color: #555;
          margin-bottom: 20px;
        }
        .gl-read-more {
          display: inline-flex; align-items: center; gap: 6px;
          color: #adab3f;
          font-size: 14px; font-weight: 600;
          text-decoration: none;
          letter-spacing: 0.04em;
        }
        .gl-read-more:hover { color: #9fce32; }
        .gl-blog-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .gl-blog-card { background: #fff; }
        .gl-blog-card-img {
          width: 100%; height: 200px;
          object-fit: cover; display: block;
          margin-bottom: 20px;
        }
        .gl-blog-card-tag {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; color: #adab3f;
          font-weight: 700; letter-spacing: 0.05em;
          text-transform: uppercase; margin-bottom: 8px;
        }
        .gl-blog-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 18px; font-weight: 700;
          color: #1a1a1a; margin-bottom: 8px;
          line-height: 1.3;
        }
        .gl-blog-card-date {
          font-size: 12px; color: #aaa; margin-bottom: 10px;
        }
        .gl-blog-card-desc {
          font-size: 13px; line-height: 1.65; color: #777;
          margin-bottom: 16px;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .gl-intro { gap: 32px; padding: 48px 32px 56px; }
          .gl-intro-map { flex: 0 0 280px; max-width: 280px; }
          .gl-exp-section { padding: 56px 32px 64px; }
          .gl-blog { padding: 56px 32px 72px; }
        }
        @media (max-width: 768px) {
          .gl-hero { height: 60vh; min-height: 340px; }
          .gl-breadcrumb { padding: 14px 20px; }
          .gl-intro {
            flex-direction: column;
            padding: 40px 20px 48px;
            gap: 28px;
          }
          .gl-intro-map { flex: unset; max-width: 100%; }
          .gl-exp-section { padding: 40px 20px 48px; }
          .gl-exp-grid { grid-template-columns: 1fr; gap: 24px; }
          .gl-gallery { height: 320px; }
          .gl-gallery-arrows { right: 16px; }
          .gl-blog { padding: 40px 20px 56px; }
          .gl-blog-grid { grid-template-columns: 1fr; gap: 24px; }
        }
        @media (max-width: 600px) {
          .gl-intro-title { font-size: 32px; }
        }
      `}</style>

      {/* ── Hero ── */}
      <section className="gl-hero">
        <img src={heroImg} alt="Galle" className="gl-hero-img" />
      </section>

      {/* ── Breadcrumb ── */}
      <nav className="gl-breadcrumb">
        <JetwingDot />
        <Link to="/">Home</Link>
        <span>•</span>
        <Link to="/destinations">Destinations</Link>
        <span>•</span>
        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>Galle</span>
      </nav>

      {/* ── Intro: Text LEFT, Map RIGHT ── */}
      <section className="gl-intro">
        <div className="gl-intro-text">
          <div className="gl-intro-tagline">
            <JetwingDot />
            Historic landmark and true hub of South
          </div>
          <p className="gl-intro-subtitle">Where history and modernity merge</p>
          <h1 className="gl-intro-title">GALLE</h1>
          <div className="gl-intro-body">
            <p>
              This Southern capital boasts ethnic and cultural diversity, flavors, and history. More so, Galle has experienced many events over the centuries – from thrilling confrontations to an outstanding tsunami. Yet, an extraordinary spirit seems to surge this city undeterred. Historically, Galle has an international story to tell — Portuguese, Dutch and British as part of many of those who came, united in changing the course of the island's history.
            </p>
            <p>
              They were ousted by the Dutch of course, who took the city in 1640. Their legacies shaped the city, and are seen to date.
            </p>
          </div>
        </div>
        <div className="gl-intro-map">
          <img src={mapImg} alt="Sri Lanka map — Galle" />
        </div>
      </section>

      {/* ── Featured Experiences ── */}
      <section className="gl-exp-section">
        <div className="gl-exp-header">
          <div className="gl-exp-label">
            <JetwingDot />
            Places to visit
          </div>
          <h2 className="gl-exp-title">FEATURED EXPERIENCES</h2>
          <p className="gl-exp-subtitle">in Galle</p>
        </div>
        <div className="gl-exp-grid">
          {EXPERIENCES.map((exp) => (
            <div key={exp.title} className="gl-exp-card">
              <img src={exp.img} alt={exp.title} className="gl-exp-card-img" loading="lazy" />
              <h3 className="gl-exp-card-title">{exp.title}</h3>
              <p className="gl-exp-card-desc">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Gallery Slider ── */}
      <section className="gl-gallery">
        {GALLERY.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Galle gallery ${i + 1}`}
            style={{ opacity: i === gallerySlide ? 1 : 0 }}
            loading="lazy"
          />
        ))}
        <div className="gl-gallery-arrows">
          <button
            className="gl-arrow-btn"
            onClick={() => setGallerySlide((s) => (s - 1 + GALLERY.length) % GALLERY.length)}
            aria-label="Previous"
          >&#8592;</button>
          <button
            className="gl-arrow-btn active"
            onClick={() => setGallerySlide((s) => (s + 1) % GALLERY.length)}
            aria-label="Next"
          >&#8594;</button>
        </div>
      </section>

      {/* ── Blog Section ── */}
      <section className="gl-blog">
        <div
          className="gl-blog-bg"
          style={{ backgroundImage: `url(${blogBgImg})` }}
        />
        <div className="gl-blog-content">
          <div className="gl-blog-header">
            <div className="gl-blog-header-label">
              <JetwingDot />
              Journey Beyond the Guidebooks
            </div>
            <h2 className="gl-blog-title">Our Blog</h2>
            <p className="gl-blog-subtitle">Local Insights, Hidden Gems and Travel Tales</p>
            <a href="#" className="gl-read-more">Read More →</a>
          </div>
          <div className="gl-blog-grid">
            <div className="gl-blog-card">
              <img src={blog1Img} alt="Blog 1" className="gl-blog-card-img" loading="lazy" />
              <div className="gl-blog-card-tag"><JetwingDot /> Sri Lanka Travel</div>
              <p className="gl-blog-card-date">Published on Sri Lanka</p>
              <h3 className="gl-blog-card-title">Unravelling the Secrets of Unexplored Destinations</h3>
              <p className="gl-blog-card-desc">Explore the alluring allure of Sri Lanka's hidden gems on a journey.</p>
              <a href="#" className="gl-read-more">Read More →</a>
            </div>
            <div className="gl-blog-card">
              <img src={blog2Img} alt="Blog 2" className="gl-blog-card-img" loading="lazy" />
              <div className="gl-blog-card-tag"><JetwingDot /> Sri Lanka Travel</div>
              <p className="gl-blog-card-date">Published on Sri Lanka</p>
              <h3 className="gl-blog-card-title">Exploring Sri Lanka's Flavourful Tapestry</h3>
              <p className="gl-blog-card-desc">Set off on a culinary tour through Sri Lanka's diverse landscapes and cuisines.</p>
              <a href="#" className="gl-read-more">Read More →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}