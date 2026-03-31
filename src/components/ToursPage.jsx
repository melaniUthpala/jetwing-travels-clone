import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────
//  Only imports files CONFIRMED in your src/assets/images/tours/
//  folder (from VS Code explorer screenshot).
//
//  Confirmed files:
//    Beach-34.jpg
//    beach-couple-Featured-Image.jpg
//    botanical_garden.jpg
//    Cover-Photo.jpg
//    Featured-Image.jpg
//    golf-sri-lanka-4.jpg
//    headBanner-04 (1).jpg   ← NOTE: has space + (1) — renamed below
//    headBanner-04-1.jpg
//    headBanner-04.jpg
//    headBannerfff.jpg
//    Meditation-Feature-image.jpg
//    Ramayana-Featured-Image.jpg
//    Scenic-Sri-Lanka-Featured-Image.jpg
//    Tour-1920x1080-1.jpg
//    Trails-Treks-4.jpg
//    Wrecks-Reefs-Featured-Image.jpg
//    Your-Winter-Escape-to-the-Tropics.jpg
//
//  ⚠️  "headBanner-04 (1).jpg" has a space & parentheses.
//      Rename it in VS Code to: headBanner-04-v2.jpg
//      Then update the import below.
// ─────────────────────────────────────────────────────────────────

import imgHero        from "../assets/images/tours/Tour-1920x1080-1.jpg";
import imgCourtyards  from "../assets/images/tours/headBannerfff.jpg";
import imgCycling     from "../assets/images/tours/Featured-Image.jpg";
import imgEverlast    from "../assets/images/tours/botanical_garden.jpg";
import imgEast        from "../assets/images/tours/Beach-34.jpg";
import imgLoveSongs   from "../assets/images/tours/beach-couple-Featured-Image.jpg";
import imgMeditation  from "../assets/images/tours/Meditation-Feature-image.jpg";
import imgScenic      from "../assets/images/tours/Scenic-Sri-Lanka-Featured-Image.jpg";
import imgSouthern    from "../assets/images/tours/Your-Winter-Escape-to-the-Tropics.jpg";
import imgMaldives    from "../assets/images/tours/headBanner-04.jpg";
import imgRamayana    from "../assets/images/tours/Ramayana-Featured-Image.jpg";
import imgBigFive     from "../assets/images/tours/Cover-Photo.jpg";
import imgRendezvous  from "../assets/images/tours/headBanner-04-1.jpg";
import imgGolf        from "../assets/images/tours/golf-sri-lanka-4.jpg";
import imgTrails      from "../assets/images/tours/Trails-Treks-4.jpg";
import imgWrecks      from "../assets/images/tours/Wrecks-Reefs-Featured-Image.jpg";

// Tours that don't have unique images reuse a similar one
const imgSustain    = imgSouthern;   // reuse Southern Riviera image
const imgTravelLocal = imgScenic;    // reuse Scenic Sri Lanka image

// ─────────────────────────────────────────────────────────────────
const ALL_TOURS = [
  { id:1,  title:"Courtyards & Verandahs",           slug:"courtyards-verandahs",        experience:"Authentic Ceylon",     duration:"11 days", img:imgCourtyards,   desc:"Sri Lanka's most renowned architect Geoffrey Bawa redefined and influenced South-East Asian..." },
  { id:2,  title:"Cycling in Sri Lanka Tour",         slug:"cycling-in-sri-lanka",        experience:"Adventurous Spirit",   duration:"7 days",  img:imgCycling,      desc:"How you journey in search of Sri Lanka's hidden treasures is just..." },
  { id:3,  title:"Everlasting Summer in Lanka",       slug:"everlasting-summer-in-lanka", experience:null,                   duration:"5 days",  img:imgEverlast,     desc:"Embark on a journey with our itinerary, meticulously curated to capture the..." },
  { id:4,  title:"Experiential East",                 slug:"experiential-east",           experience:null,                   duration:"6 days",  img:imgEast,         desc:"Embark on a captivating journey through the heart of Sri Lanka's cultural..." },
  { id:5,  title:"Love Songs of Ceylon",              slug:"love-songs-of-ceylon",        experience:"Romantic Serendipity", duration:"7 days",  img:imgLoveSongs,    desc:"There may be no better place on earth for love than the..." },
  { id:6,  title:"Meditation & Yoga",                 slug:"meditation-yoga",             experience:"Island of Wellness",   duration:"6 days",  img:imgMeditation,   desc:"Devote yourself to healing your mind and soul from within at a..." },
  { id:7,  title:"Scenic Sri Lanka",                  slug:"scenic-sri-lanka",            experience:"Authentic Ceylon",     duration:"5 days",  img:imgScenic,       desc:"Enjoy a quick snapshot of Sri Lanka from wildlife to holy temples..." },
  { id:8,  title:"Southern Riviera",                  slug:"southern-riviera",            experience:"Barefoot Luxury",      duration:"10 days", img:imgSouthern,     desc:"A comprehensive luxury experience of Sri Lanka over 10 nights where you..." },
  { id:9,  title:"Sri Lanka & The Maldives Tour",     slug:"sri-lanka-the-maldives-tour", experience:"Barefoot Luxury",      duration:"11 days", img:imgMaldives,     desc:"Two exotic islands in one - each, so unique. This is a..." },
  { id:10, title:"Sri Lanka Ramayana Tour",           slug:"sri-lanka-ramayana-tour",     experience:"Authentic Ceylon",     duration:"13 days", img:imgRamayana,     desc:"The legend of Rama and Sita is a classic Indian tale and..." },
  { id:11, title:"Sri Lanka's Big Five Game",         slug:"big-five-game",               experience:"Following the Wild",   duration:"8 days",  img:imgBigFive,      desc:"Outside Africa, Sri Lanka has an exceptional strike rate for sighting big..." },
  { id:12, title:"Sri Lankan Rendezvous",             slug:"sri-lankan-rendezvous",       experience:"Romantic Serendipity", duration:"9 days",  img:imgRendezvous,   desc:"Destination paradise with the one you love. Sounds like a dream? It..." },
  { id:13, title:"Sustainable Luxury",                slug:"sustainable-luxury",          experience:null,                   duration:"8 days",  img:imgSustain,      desc:"Embark on a journey that transcends ordinary travel with our itinerary." },
  { id:14, title:"The Colonial Golf Clubs of Ceylon", slug:"colonial-golf-clubs",         experience:"Barefoot Luxury",      duration:"12 days", img:imgGolf,         desc:"Our tropical paradise is also an Eden for golf enthusiasts with some..." },
  { id:15, title:"Trails & Treks Tour Sri Lanka",     slug:"trails-treks",                experience:"Adventurous Spirit",   duration:"9 days",  img:imgTrails,       desc:"Discover our island paradise by the roads less travelled. Explore the true..." },
  { id:16, title:"Travel like a local",               slug:"travel-like-a-local",         experience:"Authentic Ceylon",     duration:"12 days", img:imgTravelLocal,  desc:"A complete, all-round experience of Sri Lanka over 12 exciting nights where..." },
  { id:17, title:"Wrecks & Reefs",                    slug:"wrecks-reefs",                experience:"Adventurous Spirit",   duration:"7 days",  img:imgWrecks,       desc:"Hiding incredible treasures in its depths, the ocean around Sri Lanka offers..." },
];

const EXPERIENCES = ["All","Authentic Ceylon","Barefoot Luxury","Following the Wild","Adventurous Spirit","Island of Wellness","Romantic Serendipity","Join a Group"];
const DURATIONS   = ["All","5 days","6 days","7 days","8 days","9 days","10 days","11 days","12 days","13 days"];
const PER_PAGE    = 9;

/* ── SVG icons ─────────────────────────────────────────────────── */
const JIcon = () => (
  <svg viewBox="0 0 15 13" style={{width:13,height:11,flexShrink:0}}>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.0166 4.52697C14.7258 7.26714 14.4629 10.3988 12.4907 11.3122C10.5185 12.2255 7.62593 10.7902 6.04818 8.05005C4.33894 5.30988 4.60191 2.17825 6.5741 1.26486C8.41481 0.351469 11.4388 1.7868 13.0166 4.52697Z" fill="#FCB900"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M6.83692 5.44041C10.6498 5.83187 13.6739 7.65865 13.6739 9.61591C13.6739 11.5732 10.5183 13.0085 6.83692 12.7475C3.02402 12.3561 0 10.5293 0 8.57204C0 6.61477 3.02402 5.17944 6.83692 5.44041Z" fill="#E30079"/>
  </svg>
);
const ChevDown = () => (
  <svg viewBox="0 0 10 6" style={{width:10,height:6,fill:"#555",flexShrink:0}}>
    <path d="M0 0L5 6L10 0z"/>
  </svg>
);
const ArrowR = () => (
  <svg viewBox="0 0 17.804 17.804" style={{width:9,height:9,fill:"#adab3f",flexShrink:0}}>
    <path d="M2.067.043C2.21-.028 2.372-.008 2.493.085l13.312 8.503c.094.078.154.191.154.313 0 .12-.061.237-.154.314L2.492 17.717c-.07.057-.162.087-.25.087l-.176-.04c-.136-.065-.222-.207-.222-.361V.402C1.844.25 1.93.107 2.067.043z"/>
  </svg>
);
const PagPrev = () => (
  <svg viewBox="0 0 14 12" style={{width:11,height:10,fill:"#fff",flexShrink:0}}>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.713 6a.857.857 0 0 0-.252-.607L8.523.25A.857.857 0 1 0 7.308 1.457l3.56 3.686H1.143a.857.857 0 1 0 0 1.714h9.726L7.308 10.543a.857.857 0 1 0 1.215 1.207l4.938-5.143A.857.857 0 0 0 13.713 6z"/>
  </svg>
);
const PagNext = () => (
  <svg viewBox="0 0 14 12" style={{width:11,height:10,fill:"#fff",flexShrink:0}}>
    <path fillRule="evenodd" clipRule="evenodd" d="M.287 6c0 .226.09.443.251.607l4.938 5.143a.857.857 0 1 0 1.215-1.207L3.13 6.857h9.727a.857.857 0 1 0 0-1.714H3.13L6.692 1.457A.857.857 0 1 0 5.476.25L.538 5.393A.857.857 0 0 0 .287 6z"/>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function ToursPage() {
  const [expF, setExpF]       = useState("All");
  const [durF, setDurF]       = useState("All");
  const [page, setPage]       = useState(1);
  const [expOpen, setExpOpen] = useState(false);
  const [durOpen, setDurOpen] = useState(false);

  useEffect(() => {
    const fn = () => { setExpOpen(false); setDurOpen(false); };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  useEffect(() => { setPage(1); }, [expF, durF]);

  const filtered   = ALL_TOURS.filter(t =>
    (expF === "All" || t.experience === expF) &&
    (durF === "All" || t.duration   === durF)
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible    = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');

        .tp, .tp *, .tp *::before, .tp *::after { box-sizing:border-box; margin:0; padding:0; }
        .tp { font-family:'Raleway',sans-serif; color:#000; background:#fff; }

        /* ── HERO ── */
        .tp-hero { position:relative; width:100%; height:100vh; min-height:560px; overflow:hidden; }
        .tp-hero-img {
          position:absolute; inset:0; width:100%; height:100%;
          object-fit:cover; object-position:center; display:block;
        }
        .tp-hero-grad {
          position:absolute; inset:0; pointer-events:none;
          background:linear-gradient(to bottom,rgba(24,20,26,.45) 0%,rgba(0,0,0,.05) 55%,rgba(0,0,0,.62) 100%);
        }
        .tp-hero-txt {
          position:absolute; inset:0; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center;
          z-index:2; padding:80px 20px 0;
        }
        .tp-h1h {
          font-family:'Playfair Display',serif;
          font-size:clamp(38px,5.5vw,80px); font-weight:400; color:#fff;
          line-height:1.1; margin-bottom:16px; text-shadow:0 2px 20px rgba(0,0,0,.3);
        }
        .tp-subh {
          font-size:clamp(13px,1.6vw,20px); font-weight:500; color:#fff;
          letter-spacing:.5px; text-shadow:0 1px 10px rgba(0,0,0,.3);
        }

        /* SCROLL — right side, label ABOVE bar */
        .tp-scroll {
          position:absolute; right:26px; bottom:60px;
          display:flex; flex-direction:column; align-items:center; gap:10px; z-index:3;
        }
        .tp-scroll-txt {
          font-size:10px; font-weight:700; letter-spacing:4px;
          text-transform:uppercase; color:#fff;
          writing-mode:vertical-rl; transform:rotate(180deg); opacity:.8;
        }
        .tp-scroll-bar {
          width:2px; height:65px; background:rgba(255,255,255,.2);
          position:relative; overflow:hidden;
        }
        .tp-scroll-bar::after {
          content:''; position:absolute; top:0; left:0;
          width:2px; height:35px; background:#fff;
          animation:tpScroll 1.6s ease-in-out infinite;
        }
        @keyframes tpScroll {
          0%   { transform:translateY(-35px); opacity:0; }
          20%  { opacity:1; }
          80%  { opacity:1; }
          100% { transform:translateY(65px); opacity:0; }
        }

        /* ── BREADCRUMB ── */
        .tp-bc { padding:16px 0; border-bottom:1px solid rgba(234,234,234,.9); }
        .tp-bc-in {
          max-width:calc(100% - 160px); margin:0 auto; padding:0 15px;
          display:flex; align-items:center; gap:6px;
          font-family:'Playfair Display',serif; font-size:13px;
        }
        .tp-bc-in a { color:#000; text-decoration:none; display:flex; align-items:center; gap:6px; }
        .tp-bc-in a:hover { color:#adab3f; }
        .tp-bc-dot { width:5px; height:5px; background:#e30079; border-radius:50%; flex-shrink:0; }

        /* ── INTRO ── */
        .tp-intro { padding:52px 0 14px; text-align:center; }
        .tp-con { max-width:calc(100% - 160px); margin:0 auto; padding:0 15px; }
        .tp-tag { display:inline-flex; align-items:center; gap:8px; font-size:13px; font-weight:500; color:#000; margin-bottom:20px; }
        .tp-h1  { font-family:'Playfair Display',serif; font-size:clamp(26px,3.2vw,46px); font-weight:700; color:#000; margin-bottom:10px; line-height:1.15; }
        .tp-h2  { font-size:clamp(16px,1.8vw,24px); font-weight:400; color:#000; margin-bottom:24px; }
        .tp-dsc { font-size:14.5px; font-weight:300; line-height:1.85; color:#000; max-width:780px; margin:0 auto 38px; }
        .tp-dsc a { color:#a5cd36; text-decoration:none; }
        .tp-dsc strong { font-weight:700; }

        /* ── FILTERS ── */
        .tp-flt { max-width:calc(100% - 160px); margin:0 auto 44px; padding:0 15px; display:flex; flex-wrap:wrap; gap:32px; align-items:flex-end; }
        .tp-fg  { display:flex; flex-direction:column; gap:7px; position:relative; }
        .tp-fg label { font-size:12px; font-weight:400; color:#a5a5a5; }
        .tp-fbtn {
          display:flex; align-items:center; justify-content:space-between; gap:40px;
          min-width:210px; padding:9px 0; background:transparent; border:none;
          border-bottom:1px solid #a4a4a4; font-family:'Raleway',sans-serif;
          font-size:14px; font-weight:400; color:#000; cursor:pointer; text-align:left;
        }
        .tp-fdrop {
          position:absolute; top:100%; left:0; min-width:210px; background:#fff;
          border:1px solid #e8e8e8; box-shadow:0 6px 24px rgba(0,0,0,.11);
          z-index:300; max-height:300px; overflow-y:auto;
        }
        .tp-fi { padding:9px 16px; font-size:13.5px; cursor:pointer; color:#000; transition:background .15s; }
        .tp-fi:hover { background:#f5f5f2; }
        .tp-fi.on { background:#adab3f; color:#fff; }

        /* ── GRID ── */
        .tp-gw { max-width:calc(100% - 160px); margin:0 auto; padding:0 15px; }
        .tp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-bottom:56px; }

        .tp-card { background:#fff; box-shadow:0 5px 18px rgba(224,171,148,.18); overflow:hidden; display:flex; flex-direction:column; transition:box-shadow .3s; }
        .tp-card:hover { box-shadow:0 10px 38px rgba(0,0,0,.12); }

        .tp-cimg { position:relative; overflow:hidden; padding-top:65%; }
        .tp-cimg img {
          position:absolute; inset:0; width:100%; height:100%;
          object-fit:cover; display:block; transition:transform .65s ease;
        }
        .tp-card:hover .tp-cimg img { transform:scale(1.07); }

        .tp-badge {
          position:absolute; bottom:0; left:0; z-index:2;
          display:flex; align-items:center; gap:6px;
          background:rgba(255,255,255,.93); padding:6px 13px;
          font-size:11.5px; font-weight:500; color:#000;
        }

        .tp-body { padding:26px 28px 22px; flex:1; display:flex; flex-direction:column; }
        .tp-ttl  {
          font-family:'Playfair Display',serif;
          font-size:clamp(17px,1.4vw,21px); font-weight:400; color:#000;
          margin-bottom:11px; line-height:1.3; text-decoration:none; display:block;
          transition:color .2s;
        }
        .tp-ttl:hover { color:#adab3f; }
        .tp-dsc2 { font-size:13px; font-weight:300; line-height:1.8; color:#000; margin-bottom:18px; flex:1; }
        .tp-lm {
          display:inline-flex; align-items:center; gap:8px;
          font-size:12.5px; font-weight:700; color:#adab3f;
          text-decoration:none; margin-top:auto; transition:gap .2s;
        }
        .tp-lm:hover { gap:13px; }
        .tp-empty { text-align:center; padding:70px 0; color:#999; font-size:15px; grid-column:1/-1; }

        /* ── PAGINATION ── */
        .tp-pag { display:flex; justify-content:center; align-items:center; gap:10px; padding-bottom:80px; }
        .tp-pg  {
          width:44px; height:44px; border-radius:50%; border:none;
          font-family:'Raleway',sans-serif; font-size:14px; font-weight:500;
          cursor:pointer; display:flex; align-items:center; justify-content:center;
          transition:background .2s; background:#d4d27a; color:#fff;
        }
        .tp-pg.cur, .tp-pg:hover, .tp-pg.arr { background:#adab3f; }

        /* ── RESPONSIVE ── */
        @media(max-width:1199px){ .tp-con,.tp-flt,.tp-gw,.tp-bc-in { max-width:100%; } }
        @media(max-width:991px){
          .tp-grid { grid-template-columns:repeat(2,1fr); gap:20px; }
          .tp-fbtn { min-width:170px; gap:24px; }
        }
        @media(max-width:767px){
          .tp-hero { min-height:480px; }
          .tp-scroll { display:none; }
          .tp-h1h { font-size:34px; }
          .tp-bc-in,.tp-con,.tp-flt,.tp-gw { max-width:100%; padding:0 16px; }
          .tp-grid { grid-template-columns:1fr; gap:18px; }
          .tp-flt { flex-direction:column; gap:16px; }
          .tp-fbtn { min-width:100%; width:100%; }
          .tp-fdrop { min-width:100%; width:100%; }
          .tp-intro { padding:30px 0 8px; }
          .tp-pg { width:38px; height:38px; font-size:13px; }
          .tp-body { padding:20px 18px 18px; }
        }
        @media(max-width:480px){ .tp-h1h { font-size:27px; } }
      `}</style>

      <div className="tp">

        {/* ══ HERO ══════════════════════════════════════════ */}
        <section className="tp-hero">
          <img src={imgHero} alt="Sri Lanka Tours" className="tp-hero-img" />
          <div className="tp-hero-grad" />
          <div className="tp-hero-txt">
            <h1 className="tp-h1h">Crafting Your Travel Tale</h1>
            <p className="tp-subh">Embark on Tailored Adventures</p>
          </div>
          <div className="tp-scroll">
            <span className="tp-scroll-txt">SCROLL</span>
            <div className="tp-scroll-bar" />
          </div>
        </section>

        {/* ══ BREADCRUMB ════════════════════════════════════ */}
        <div className="tp-bc">
          <div className="tp-bc-in">
            <a href="/"><JIcon /> Home</a>
            <span className="tp-bc-dot" />
            <span>Tours</span>
          </div>
        </div>

        {/* ══ INTRO ═════════════════════════════════════════ */}
        <section className="tp-intro">
          <div className="tp-con">
            <div className="tp-tag"><JIcon /> Go where your passion takes you</div>
            <h1 className="tp-h1">Find your journey</h1>
            <h2 className="tp-h2">Adventure Meets Luxury in Every Destination</h2>
            <p className="tp-dsc">
              Exotic locations, wild adventures, romantic escapes, or off the beaten track:
              which path will you choose to explore our paradise isle?<br />
              We offer you many to pick from. And, as there is much to see and do in{" "}
              <a href="/destinations"><strong>Sri Lanka, tours</strong></a>{" "}
              to suit your specific interests and duration of stay can be tailor-made too.
            </p>
          </div>

          {/* ── FILTERS ── */}
          <div className="tp-flt">
            <div className="tp-fg" onClick={e => e.stopPropagation()}>
              <label>Select a Tour Experience</label>
              <button className="tp-fbtn" onClick={() => { setExpOpen(o => !o); setDurOpen(false); }}>
                <span>{expF}</span><ChevDown />
              </button>
              {expOpen && (
                <div className="tp-fdrop">
                  {EXPERIENCES.map(e => (
                    <div key={e} className={`tp-fi${expF === e ? " on" : ""}`}
                      onClick={() => { setExpF(e); setExpOpen(false); }}>
                      {e}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="tp-fg" onClick={e => e.stopPropagation()}>
              <label>Duration</label>
              <button className="tp-fbtn" onClick={() => { setDurOpen(o => !o); setExpOpen(false); }}>
                <span>{durF}</span><ChevDown />
              </button>
              {durOpen && (
                <div className="tp-fdrop">
                  {DURATIONS.map(d => (
                    <div key={d} className={`tp-fi${durF === d ? " on" : ""}`}
                      onClick={() => { setDurF(d); setDurOpen(false); }}>
                      {d}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══ TOUR GRID ═════════════════════════════════════ */}
        <section className="tp-gw">
          <div className="tp-grid">
            {visible.length === 0
              ? <p className="tp-empty">No tours found for the selected filters.</p>
              : visible.map(t => (
                <div key={t.id} className="tp-card">
                  <div className="tp-cimg">
                    <img src={t.img} alt={t.title} />
                    {t.experience && (
                      <div className="tp-badge"><JIcon /> {t.experience}</div>
                    )}
                  </div>
                  <div className="tp-body">
                    <a href={`/tour/${t.slug}`} className="tp-ttl">{t.title}</a>
                    <p className="tp-dsc2">{t.desc}</p>
                    <a href={`/tour/${t.slug}`} className="tp-lm">Learn more <ArrowR /></a>
                  </div>
                </div>
              ))
            }
          </div>

          {totalPages > 1 && (
            <div className="tp-pag">
              {page > 1 && (
                <button className="tp-pg arr" onClick={() => setPage(p => p - 1)} aria-label="Prev">
                  <PagPrev />
                </button>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} className={`tp-pg${n === page ? " cur" : ""}`} onClick={() => setPage(n)}>
                  {n}
                </button>
              ))}
              {page < totalPages && (
                <button className="tp-pg arr" onClick={() => setPage(p => p + 1)} aria-label="Next">
                  <PagNext />
                </button>
              )}
            </div>
          )}
        </section>

      </div>
    </>
  );
}