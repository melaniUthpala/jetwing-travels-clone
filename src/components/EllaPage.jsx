import { useState } from "react";
import { Link } from "react-router-dom";

// ── Local image imports ─────────────────────────────────────────
import hero1Img    from "../assets/images/destination/Ella/Mini-Adams-peak-main.jpg";

import mapImg      from "../assets/images/destination/Ella/Ella-1100x1380-1.jpg";
import exp1Img     from "../assets/images/destination/Ella/Mini-Adams-peak-800x550-1.jpg";
import exp2Img     from "../assets/images/destination/Ella/Demodara-Bridge.jpg";
import exp3Img     from "../assets/images/destination/Ella/Ravana-Ella-falls.jpg";
import gallery1Img from "../assets/images/destination/Ella/ella.jpg";
import gallery2Img from "../assets/images/destination/Ella/ella-2.jpg";
import blog1Img    from "../assets/images/destination/Ella/man-go-to-the-waterfall-in-the-forest.jpg";
import blog2Img    from "../assets/images/destination/Ella/ECWxJW_Vil011-scaled.jpg";
import blogBgImg   from "../assets/images/destination/Ella/wild.jpg";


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

// ── Data ──────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    img: exp1Img,
    title: "Mini Adam's Peak",
    desc: "Hiking up Mini Adam's Peak is an easy and very rewarding one. At 1141m above sea level, the panoramic views are truly breathtaking.",
  },
  {
    img: exp2Img,
    title: "Demodara Bridge",
    desc: "A colonial engineering marvel that's 24m tall and spans 91m, the insta-famous Nine Arch Bridge sits on the Demodara loop - a must visit.",
  },
  {
    img: exp3Img,
    title: "Ravana Ella Falls",
    desc: "This impressive cascade is the widest in Sri Lanka, and legend states that King Ravana held the Indian princess Sita captive in them.",
  },
];

const GALLERY = [gallery1Img, gallery2Img];

const BLOGS = [
  {
    img: blog1Img,
    category: "Sri Lanka Travel",
    title: "Unravelling the Secrets of Unexplored Destinations",
    date: "Published on 28 Feb 2023",
    excerpt: "Explore the alluring allure of Sri Lanka's hidden gems on a journey...",
  },
  {
    img: blog2Img,
    category: "Sri Lanka Travel",
    title: "Exploring Sri Lanka's Flavourful Tapestry",
    date: "Published on 16 Sep 2023",
    excerpt: "Set out on a culinary tour through Sri Lanka's diverse landscapes, where...",
  },
];

// ── Main Component ────────────────────────────────────────────────
export default function EllaPage() {
  const [gallerySlide, setGallerySlide] = useState(0);

  return (
    <>
      <style>{`
        /* ── Hero ── */
        .el-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 500px;
          overflow: hidden;
        }
        .el-hero-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }


        /* ── Breadcrumb ── */
        .el-breadcrumb {
          padding: 18px 48px;
          display: flex; align-items: center; gap: 8px;
          font-size: 13px; color: #555;
          border-bottom: 1px solid #eee;
        }
        .el-breadcrumb a { color: #555; text-decoration: none; }
        .el-breadcrumb a:hover { color: #adab3f; }
        .el-breadcrumb span { color: #999; }

        /* ── Intro Section ── */
        .el-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          min-height: 560px;
        }
        .el-intro-text {
          padding: 72px 64px 72px 64px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .el-intro-tagline {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; color: #adab3f;
          font-weight: 600; letter-spacing: 0.04em;
          margin-bottom: 16px;
        }
        .el-intro-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 5vw, 72px);
          font-weight: 700;
          color: #1a1a1a;
          line-height: 1.1;
          letter-spacing: 0.04em;
          margin-bottom: 28px;
        }
        .el-intro-desc {
          font-size: 15px;
          line-height: 1.85;
          color: #555;
          max-width: 480px;
        }
        .el-intro-map {
          position: relative;
          overflow: hidden;
        }
        .el-intro-map img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* ── Featured Experiences ── */
        .el-exp-section {
          padding: 80px 48px;
          background: #fff;
        }
        .el-section-label {
          display: flex; align-items: center; justify-content: center;
          gap: 10px;
          font-size: 14px; color: #adab3f;
          font-weight: 600; letter-spacing: 0.04em;
          margin-bottom: 16px;
        }
        .el-section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 700;
          color: #1a1a1a;
          text-align: center;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }
        .el-section-sub {
          text-align: center;
          font-size: 16px;
          color: #555;
          margin-bottom: 56px;
        }
        .el-exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .el-exp-card {
          background: #fff;
          box-shadow: 0 2px 20px rgba(0,0,0,0.08);
          overflow: hidden;
          border-radius: 2px;
        }
        .el-exp-card img {
          width: 100%; height: 240px;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .el-exp-card:hover img { transform: scale(1.04); }
        .el-exp-card-body {
          padding: 28px 24px 32px;
        }
        .el-exp-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 16px;
        }
        .el-exp-card-desc {
          font-size: 14px;
          line-height: 1.8;
          color: #666;
        }

        /* ── Gallery Slider ── */
        .el-gallery {
          position: relative;
          width: 100%;
          height: 500px;
          overflow: hidden;
          background: #000;
        }
        .el-gallery img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          transition: opacity 0.6s ease;
        }
        .el-gallery-arrows {
          position: absolute;
          right: 32px; top: 50%;
          transform: translateY(-50%);
          display: flex; flex-direction: column; gap: 12px;
          z-index: 10;
        }
        .el-arrow-btn {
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
        .el-arrow-btn.active {
          background: #adab3f;
          color: #fff;
        }
        .el-arrow-btn:hover { background: rgba(255,255,255,0.75); }
        .el-arrow-btn.active:hover { background: #9fce32; }

        /* ── Blog Section ── */
        .el-blog {
          position: relative;
          padding: 80px 48px 100px;
          overflow: hidden;
        }
        .el-blog-bg {
          position: absolute; inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0.12;
        }
        .el-blog-content { position: relative; z-index: 2; }
        .el-blog-header {
          text-align: center;
          margin-bottom: 56px;
        }
        .el-blog-header-label {
          display: flex; align-items: center; justify-content: center;
          gap: 10px;
          font-size: 14px; color: #adab3f;
          font-weight: 600; letter-spacing: 0.04em;
          margin-bottom: 16px;
        }
        .el-blog-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 8px;
        }
        .el-blog-subtitle {
          font-size: 16px; color: #555;
          margin-bottom: 20px;
        }
        .el-read-more {
          display: inline-flex; align-items: center; gap: 6px;
          color: #adab3f;
          font-size: 14px; font-weight: 600;
          text-decoration: none;
          letter-spacing: 0.04em;
        }
        .el-read-more:hover { color: #9fce32; }
        .el-blog-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .el-blog-card {
          background: #fff;
          box-shadow: 0 2px 20px rgba(0,0,0,0.08);
          overflow: hidden;
        }
        .el-blog-card img {
          width: 100%; height: 220px;
          object-fit: cover;
          display: block;
        }
        .el-blog-card-body { padding: 24px; }
        .el-blog-cat {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; color: #adab3f;
          font-weight: 600; letter-spacing: 0.06em;
          margin-bottom: 12px;
        }
        .el-blog-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .el-blog-date { font-size: 12px; color: #adab3f; font-weight: 600; margin-bottom: 12px; }
        .el-blog-excerpt { font-size: 14px; color: #666; line-height: 1.7; margin-bottom: 16px; }
        .el-blog-readmore {
          display: inline-flex; align-items: center; gap: 6px;
          color: #adab3f; font-size: 13px;
          font-weight: 600; text-decoration: none;
        }
        .el-blog-readmore:hover { color: #9fce32; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .el-exp-grid { grid-template-columns: repeat(2, 1fr); }
          .el-intro-text { padding: 56px 40px; }
        }
        @media (max-width: 768px) {
          .el-intro { grid-template-columns: 1fr; }
          .el-intro-map { height: 360px; }
          .el-intro-text { padding: 48px 24px; }
          .el-exp-section { padding: 56px 24px; }
          .el-exp-grid { grid-template-columns: 1fr; }
          .el-gallery { height: 320px; }
          .el-blog { padding: 56px 24px 72px; }
          .el-blog-grid { grid-template-columns: 1fr; }
          .el-breadcrumb { padding: 14px 24px; }
        }
        @media (max-width: 480px) {
          .el-intro-title { font-size: 40px; }
          .el-intro-text { padding: 36px 16px; }
          .el-exp-section { padding: 40px 16px; }
          .el-blog { padding: 40px 16px 56px; }
        }
      `}</style>

      {/* ── Hero ── */}
      <section className="el-hero">
        <img src={hero1Img} alt="Ella" className="el-hero-img" />

      </section>

      {/* ── Breadcrumb ── */}
      <nav className="el-breadcrumb">
        <JetwingDot />
        <Link to="/">Home</Link>
        <span>•</span>
        <Link to="/destinations">Destinations</Link>
        <span>•</span>
        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>Ella</span>
      </nav>

      {/* ── Intro: Text LEFT, Map RIGHT ── */}
      <section className="el-intro">
        <div className="el-intro-text">
          <div className="el-intro-tagline">
            <JetwingDot />
            Best destination for views, and Instagram views
          </div>
          <p style={{ fontSize: 15, color: "#555", marginBottom: 12 }}>Where everything seems more beautiful</p>
          <h1 className="el-intro-title">ELLA</h1>
          <p className="el-intro-desc">
            Majestic waterfalls, hidden caves, breathtaking vistas across the mountains: Ella is a little town
            with big attractions. One of the hill country's most loved destinations, it is the hub of cool in
            the hills. The main attraction of Ella is the breathtaking view from the 'Ella Gap' – looking out
            between the majestic bulk of Ella Rock on the right and through a gap in the hills to the plains
            miles down below.
          </p>
          <p className="el-intro-desc" style={{ marginTop: 16 }}>
            Climbing up Ella Rock is a tough but rewarding hike – and the views from the top are well worth
            the effort.
          </p>
        </div>
        <div className="el-intro-map">
          <img src={mapImg} alt="Ella map" loading="lazy" />
        </div>
      </section>

      {/* ── Featured Experiences ── */}
      <section className="el-exp-section">
        <div className="el-section-label">
          <JetwingDot />
          Things to do
        </div>
        <h2 className="el-section-title">FEATURED EXPERIENCES</h2>
        <p className="el-section-sub">in Ella</p>
        <div className="el-exp-grid">
          {EXPERIENCES.map((exp, i) => (
            <div className="el-exp-card" key={i}>
              <div style={{ overflow: "hidden" }}>
                <img src={exp.img} alt={exp.title} loading="lazy" />
              </div>
              <div className="el-exp-card-body">
                <h3 className="el-exp-card-title">{exp.title}</h3>
                <p className="el-exp-card-desc">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Gallery Slider ── */}
      <section className="el-gallery">
        {GALLERY.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Ella gallery ${i + 1}`}
            style={{ opacity: i === gallerySlide ? 1 : 0 }}
            loading="lazy"
          />
        ))}
        <div className="el-gallery-arrows">
          <button
            className="el-arrow-btn"
            onClick={() => setGallerySlide((s) => (s - 1 + GALLERY.length) % GALLERY.length)}
          >&#8592;</button>
          <button
            className="el-arrow-btn active"
            onClick={() => setGallerySlide((s) => (s + 1) % GALLERY.length)}
          >&#8594;</button>
        </div>
      </section>

      {/* ── Blog Section ── */}
      <section className="el-blog">
        <div className="el-blog-bg" style={{ backgroundImage: `url(${blogBgImg})` }} />
        <div className="el-blog-content">
          <div className="el-blog-header">
            <div className="el-blog-header-label">
              <JetwingDot />
              Journey Beyond the Guidebooks
            </div>
            <h2 className="el-blog-title">Our Blog</h2>
            <p className="el-blog-subtitle">Local Insights, Hidden Gems and Travel Tales</p>
            <a href="#" className="el-read-more">Read More &#9658;</a>
          </div>
          <div className="el-blog-grid">
            {BLOGS.map((b, i) => (
              <div className="el-blog-card" key={i}>
                <img src={b.img} alt={b.title} loading="lazy" />
                <div className="el-blog-card-body">
                  <div className="el-blog-cat">
                    <JetwingDot />
                    {b.category}
                  </div>
                  <h3 className="el-blog-card-title">{b.title}</h3>
                  <p className="el-blog-date">{b.date}</p>
                  <p className="el-blog-excerpt">{b.excerpt}</p>
                  <a href="#" className="el-blog-readmore">Read More &#9658;</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}