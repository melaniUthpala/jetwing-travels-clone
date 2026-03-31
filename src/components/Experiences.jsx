import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* ── JetwingDot — replaces plain pink ⬤ dots ─────────────────────────────── */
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

/*
  ════════════════════════════════════════════════════════════════════════════
  SAFE IMAGE LOADING — uses import.meta.glob so Vite only imports
  files that ACTUALLY EXIST in the folder. No more "does the file exist?"
  errors even if some images are missing.
  ════════════════════════════════════════════════════════════════════════════
*/
const allImgs = import.meta.glob(
  "../assets/images/experience/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}",
  { eager: true }
);

/* helper: get the resolved URL for a filename, or null if not found */
function getImg(filename) {
  for (const [path, mod] of Object.entries(allImgs)) {
    if (path.endsWith("/" + filename)) return mod.default;
  }
  return null;
}

/* fallback placeholder (inline SVG as data-url) */
const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='533'%3E%3Crect width='800' height='533' fill='%23d8d8d8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='28' fill='%23999'%3EImage%3C/text%3E%3C/svg%3E";

function img(filename) {
  return getImg(filename) || FALLBACK;
}

/* ─── Experience data ──────────────────────────────────────────────────────
   img() looks up each file by name from the actual folder contents.
   If a file doesn't exist it just shows the grey placeholder — no crash.
───────────────────────────────────────────────────────────────────────────*/
const allExperiences = [
  // PAGE 1
  { id:1,  title:"Gangaramaya Temple",                        img:img("Gangaramaya-Temple.jpg"),                        desc:"A mix of modern architecture and cultural significance, the complex comprises the main temple, a museum, a library and a vocational training centre." },
  { id:2,  title:"Colombo National Museum",                   img:img("Colombo-National-Museum.jpg"),                   desc:"A beautiful colonial building surrounded by vast grounds, a collection of relics, artefacts and historical paraphernalia from Sri Lanka's antiquity are housed here." },
  { id:3,  title:"Independence Square",                       img:img("Independence-Square-800-x-500.jpg"),             desc:"A national monument of Kandyan style architecture, this landmark and the surrounding square was built in 1948 to commemorate Independence from British rule." },
  { id:4,  title:"Waterfalls Trek",                           img:img("experinceWaterfal-.jpg"),                        desc:"Sinharaja reserve is home to 19 waterfalls. This trek will take you through the forest to admire the magnificence of some of them." },
  { id:5,  title:"Rope Swings at Dalawella and Wijeya Beach", img:img("feathured-experinces-03.jpg"),                   desc:"Become insta-famous with your own photos at these popular spots. The views will grab you even if rope swinging is not your thing." },
  { id:6,  title:"Japanese Peace Pagoda Rumassala",           img:img("feathured-experinces-02.jpg"),                   desc:"Built in 2005 as a symbol of peace, this unique shrine on Rumassala hill also offers incredible views of the coastline and Galle." },
  { id:7,  title:"Relax at Jungle Beach",                     img:img("feathured-experinces-01.jpg"),                   desc:"One of the most famous and secluded beaches in Unawatuna, this pristine little cove flanked by jungle is an ideal place to chill." },
  { id:8,  title:"Cultural Dance Show",                       img:img("Cultural-dance-show.jpg"),                       desc:"Swirls of vibrant colour and pulsating rhythms; dances and drums that keep traditions of old alive. Witness an unforgettable display of Kandyan heritage." },
  { id:9,  title:"Peradeniya Botanical Garden",               img:img("botanical-hotspots-of-sri-lanka-800-x-500.jpg"), desc:"Sprawled across 147 acres, the garden includes more than 4000 species of plants and trees, including rare orchids, spices, medicinal herbs and palms." },
  // PAGE 2
  { id:10, title:"Temple of the Tooth Relic",                 img:img("Temple-of-the-tooth-relic-800-x-500-scaled.jpg"),  desc:"Revered by pilgrims from around the world, the 'Sri Dalada Maligawa' is a sacred Buddhist shrine housing a tooth relic of Lord Buddha." },
  { id:11, title:"Sithulpawwa Buddhist Monastery",            img:img("pina-experince-.jpg"),                           desc:"On a rock rising above the wilderness, this ancient Buddhist monastery and cave – dating back to 2nd century BC – offers serenity and views." },
  { id:12, title:"Bundala Game Drive",                        img:img("experinceBIrd-.jpg"),                            desc:"A must for birdwatchers – over 150 species of birds are found here at any time of the year, as well as other wildlife." },
  { id:13, title:"Yala Game Drive",                           img:img("feathured-experinces-01 (1).jpg"),               desc:"Take a morning or evening game drive to meet Sri Lanka's big five: leopard, sloth bear, elephant, buffalo, crocodiles, and many others too." },
  { id:14, title:"Safari Camping",                            img:img("feathured-experinces-1.jpg"),                    desc:"Want to experience the jungle more intimately? There's perhaps nothing more thrilling than camping, even if you choose to do so in luxury." },
  { id:15, title:"Ellawala Waterfall",                        img:img("feathured-experinces-02-2.jpg"),                 desc:"Trek or cycle through jungle and fields to this gentle cascade where you can cool off and just feel at one with nature." },
  { id:16, title:"Waterfall Trek",                            img:img("feathured-experinces-02-3.jpg"),                 desc:"At 220 metres high, Diyaluma is Sri Lanka's 2nd highest waterfall, and Uda Diyaluma is its upper segment with the insta-famous bathing pool." },
  { id:17, title:"Archaeology Experience",                    img:img("experince-ruins.jpg"),                           desc:"Visit the historical sites of Buduruwagala, Yudaganawa and Maligawila where giant Buddha statues and rock carvings from centuries ago have survived relatively unscathed." },
  { id:18, title:"Snorkelling and Diving",                    img:img("doliphinki-01.jpg"),                             desc:"Slip into the shallow reefs teeming with marine life, or explore popular dive sites including Prince Heinrich Patch, Bridge Rock and Yala Rock." },
  // PAGE 3
  { id:19, title:"Stilt Fisherman",                           img:img("feathured-experinces-02-5.jpg"),                 desc:"Watch how these expert fishermen set up their stilts and cast their rods, and perhaps try your fishing skills on the crossbar too." },
  { id:20, title:"Surfing Time",                              img:img("Aerial-view-of-surfers.jpg"),                    desc:"With its protected bays and gentle waves, Weligama is great for beginners, however there are bigger and tougher swells for the more experienced surfers too." },
  { id:21, title:"Mahupelessa Hot Springs",                   img:img("feathured-experinces-02-6.jpg"),                 desc:"An unusual occurrence, these hot springs are situated close to the Madunagala Hermitage. Belief in its healing properties draws visitors from all over." },
  { id:22, title:"Elephant Transit Centre",                   img:img("feathured-experinces-02-7.jpg"),                 desc:"This ethical facility is dedicated to the care of vulnerable elephants. Here, abandoned calves are taken in, nurtured and nursed back to health." },
  { id:23, title:"Game Drives",                               img:img("feathured-experinces-02-8.jpg"),                 desc:"Explore Udawalawe on a morning or evening game drive to see the elephant herds and a host of other less famous residents." },
  { id:24, title:"Koneswaram Temple",                         img:img("Temple-of-the-tooth-relic-800-x-500-scaled.jpg"), desc:"A significant site in the Ramayana legend, this Temple of a thousand pillars sits on the sheer Swami Rock – also called Lover's Leap." },
  { id:25, title:"Snorkelling at Pigeon Island",              img:img("Trincomalee-feathured-experinces-01-1.jpg"),      desc:"This snorkelling heaven. Explore a 22-acre, shore-wide reef with over 300 species of fish, sea turtles and Blacktip reef sharks." },
  { id:26, title:"Mulkirigala Temple",                        img:img("Mulkirigala-Temple.jpg"),                        desc:"High on a rock 205 metres tall, this monastery complex is over 2000 years old and is of great cultural and religious significance." },
  { id:27, title:"Hummanaya Blowhole",                        img:img("Hummanaya-Blow-Hole.jpg"),                       desc:"The second largest in the world, and the only one in Sri Lanka, this natural blowhole sprays jets of water when waves hit." },
  // PAGE 4
  { id:28, title:"Rekawa Turtle Conservation Project",        img:img("Rekawa-Turtle.jpg"),                             desc:"Endangered giant turtles nest on the Rekawa shoreline. Here, you can learn about their habits, monitor, and help release hatchlings to sea." },
  { id:29, title:"Birdwatching Trek",                         img:img("experinceBIrd-.jpg"),                            desc:"With more than 247 species and over 35% of Sri Lanka's endemic birds recorded here, this trek will be heaven for bird lovers." },
  { id:30, title:"Forest Trek",                               img:img("Kanneliya-Forest.jpg"),                          desc:"Walk through this ethereal forest and be transported back to a paradise unchanged from the beginning of time, perhaps even before man existed." },
  { id:31, title:"Sigiriya Archaeological Museum",            img:img("Sigiriya-Archaeological-Museum-01-scaled.jpg"),  desc:"Home to artefacts and exhibits dating back to pre-civilisation, the remnants of the rich heritage of the area is displayed over three floors." },
  { id:32, title:"Pidurangala Rock",                          img:img("Pidurangala-rock-01-scaled.jpg"),                desc:"The lean-up to this unique rock opposite Sigiriya is well worth it for the incredible views of the central plains – especially at sunrise." },
  { id:33, title:"Sigiriya Rock",                             img:img("sigiriya-01-1-scaled.jpg"),                      desc:"Climb up to admire the frescoes on the rock face. Then reach the summit where 360-degree views, and timeless ruins await you." },
  { id:34, title:"Monkey Kingdom",                            img:img("experinceMonkey.jpg"),                           desc:"The stars of the 2015 Disney nature documentary 'Monkey Kingdom' still rule the ruins. Meet them off-screen and learn more about their lives." },
  { id:35, title:"Minneriya National Park",                   img:img("feathured-experinces-01-5.jpg"),                 desc:"Where the elephants gather in their hundreds to drink, feed and play. Enjoy an exciting game drive to see them and their habitat." },
  { id:36, title:"Ruins and Temples",                         img:img("experince1.jpg"),                                desc:"Ancient stupas, moonstone, landscaped gardens, imposing shrines and statues that have stood for hundreds of years – what stories they may tell, if asked." },
  // PAGE 5
  { id:37, title:"Singing Fish and Kallady Bridge",           img:img("feathured-experinces-03 (1).jpg"),               desc:"Kallady is Sri Lanka's oldest and longest iron bridge. Popular legend states that sounds of singing fish can be heard from beneath it." },
  { id:38, title:"Batticaloa Lighthouse",                     img:img("Fort-Lighthouse-1.jpg"),                         desc:"Built in 1913 by the British, it guided many ships to safety and still stands guard. The views from the top are breathtaking." },
  { id:39, title:"Water Sports",                              img:img("feathured-experinces-02-10.jpg"),                desc:"One of the safest beaches in the country, Passikudah is ideal for surfing, snorkelling, diving, windsurfing, water skiing, kite surfing and other watersports." },
  { id:40, title:"Strawberry Fields",                         img:img("Nuwaraellya-feathured-experinces-03.jpg"),       desc:"Yes, strawberries in the tropics! Take a stroll around the gardens, enjoy picking your own fruit as well as savouring some delicious treats." },
  { id:41, title:"Hakgala Gardens",                           img:img("feathured-experinces-03.jpg"),                   desc:"Over 98 acres of sprawling estate, home to around 10,000 temperate and subtropical plant species. Hakgala is popular for its rose gardens." },
  { id:42, title:"Horton Plains",                             img:img("feathured-experinces-03-1.jpg"),                 desc:"An ethereal World Heritage Site of montane grassland and cloud forest over 2100m above sea level. It's the highest plateau in Sri Lanka." },
  { id:43, title:"Hamilton Canal",                            img:img("Hamilton-Canal.jpg"),                            desc:"Built in 1804, this busy waterway is in use to date. A boat ride along its Negombo stretch is a very scenic one." },
  { id:44, title:"Negombo Fish Market",                       img:img("fish-market.jpg"),                               desc:"The 'Lellama' as it's known, is the heart of any fishing town. The catch of the day is witnessed here with much gusto." },
  { id:45, title:"Secret Beach",                              img:img("feathured-experinces-02-11.jpg"),                desc:"A small, relatively private cove, the Secret Beach may no longer be quite a secret, but its secluded charm is still incredibly perfect." },
  // PAGE 6
  { id:46, title:"Coconut Tree Hill",                         img:img("feathured-experinces-03-2.jpg"),                 desc:"Walk to this much sought after location, made famous by Instagram, to understand why this protruding grove of coconut is so very special." },
  { id:47, title:"Makandawa Rain Forest",                     img:img("Makandawa-rain-fores.jpg"),                      desc:"Comprising 1065 hectares of rich biodiversity, including the only aquatic orchid species in the country, Makandawa is the oldest rainforest in Sri Lanka." },
  { id:48, title:"Belilena Cave",                             img:img("Belilena-Cave-in-Sri-Lanka.jpg"),                desc:"The largest cave in Sri Lanka. The skeletal remains of the prehistoric 'Balangoda man' more than 32,000 years old were found here." },
  { id:49, title:"Whitewater Rafting",                        img:img("feathured-experinces-03-3.jpg"),                 desc:"Get your adrenaline rush rafting on the raging rapids. The bends and turns of the river offer challenges for beginners and experts alike." },
  { id:50, title:"Kalpitiya Dutch Fort",                      img:img("kalpitiya-dutch-fort.jpg"),                      desc:"Built in 1667, the ancient Dutch Fort is now in ruins, but still holds on to a shadow of its past grandeur." },
  { id:51, title:"Whale and Dolphin Watching",                img:img("doliphinki-01.jpg"),                             desc:"Take a boat ride to watch pods of dolphins and whales in their natural habitat. Many varieties thrive in the waters off Kalpitiya." },
  { id:52, title:"Kite / Windsurfing",                        img:img("KALPITIYAkitsurf-01-01.jpg"),                   desc:"Get your kiteboard, catch the waves, or just watch the fun. Kalpitiya is popular with enthusiasts and tourists from all around the world." },
  { id:53, title:"Delft Island",                              img:img("Jaffna-feathured-experinces-02.jpg"),            desc:"Home to herds of feral Delft ponies, odd ruins and legends of unknown use. It's like the remnants of Sri Lanka's invaded guards." },
  { id:54, title:"Nagadeepa Temple",                          img:img("Jaffna-feathured-experinces-03.jpg"),            desc:"One of Sri Lanka's six holiest Buddhist shrines, this ancient temple sits on the island of Nainativu, off the coast of Jaffna peninsula." },
  // PAGE 7
  { id:55, title:"Nallur Temple",                             img:img("jaffna.jpg"),                                    desc:"The 13th century Nallur Kandaswamy Kovil – one of the most significant Hindu temples in Sri Lanka – showcases the colourful grandeur of Dravidian architecture." },
  { id:56, title:"Hikkaduwa Turtle Hatchery",                 img:img("feathured-experinces-03-4.jpg"),                 desc:"Spend some quality time with baby turtles and support a project that's dedicated to study, care for and protect Sri Lanka's turtle species." },
  { id:57, title:"Glass Bottom Boat Ride",                    img:img("Glass-Bottom-Boat-Ride-2.jpg"),                  desc:"If you don't fancy getting in the water, a glass bottom boat is the best way to witness the wonders of underwater life." },
  { id:58, title:"Snorkelling and Coral Reefs",               img:img("Benthota-Feathured-Experinces-03-1.jpg"),        desc:"Dive down to a calm undersea world where over 50 species of corals, 170 species of reef fish and other marine life thrive." },
  { id:59, title:"Warleigh Church",                           img:img("Kithulgala-800x550-1.jpg"),                      desc:"Step into this old British church and step back in time to 1859. The painted interior remains readily unchanged, even the vines outside." },
  { id:60, title:"Kayaking on Castlereagh",                   img:img("Kandalama-Lake.jpg"),                            desc:"Take a kayak out on the tranquil Castlereagh Reservoir surrounded by high mountains, and enjoy the breathtaking scenery and a sense of serenity." },
  { id:61, title:"Adam's Peak Sunrise",                       img:img("s-1.jpg"),                                       desc:"Climb the holy mountain of Adams Peak to watch the sunrise and the incredible sight of its triangular shadow falling across the sky." },
  { id:62, title:"Catamaran Ride",                            img:img("Kandalama-Lake.jpg"),                            desc:"Enjoy a leisurely ride on a traditional catamaran on the tranquil Koggala lake and watch the local fishermen and the kingfishers at work." },
  { id:63, title:"Hurulu Eco Park",                           img:img("Hurulu-Eco-Park.jpg"),                           desc:"Explore the 25,000 hectares of land home to elephants and other wildlife on an exciting game drive, early morning or late evening." },
  // PAGE 8
  { id:64, title:"Hiriwadunna Village Walk",                  img:img("Hiriwadunna-Village-Walk.jpg"),                  desc:"Take a walk through paddy fields and chena cultivations to a rural village home for a typical Sri Lankan lunch – rice and curry." },
  { id:65, title:"Kanneliya Forest",                          img:img("Kanneliya-Forest.jpg"),                          desc:"The second remaining rainforest in Sri Lanka, this UNESCO biosphere is a paradise containing a high level of endemism in fauna and flora." },
  { id:66, title:"Fort Lighthouse",                           img:img("Fort-Lighthouse-1.jpg"),                         desc:"Within the Fort, overlooking the harbour, this is the first offshore lighthouse in the area and dates back to the mid 19th century." },
  { id:67, title:"Dutch Fort",                                img:img("Negombo-fort.jpg"),                              desc:"Built by the Portuguese in 1588, fortified by the Dutch from 1663, this world heritage site has truly withstood many tests of time." },
  { id:68, title:"Ravana Ella Falls",                         img:img("Ravana-Ella-falls.jpg"),                         desc:"This impressive cascade is the widest in Sri Lanka, and legend states that King Ravana held his Indian princess Sita captive in there." },
  { id:69, title:"Demodara Bridge",                           img:img("Demodara-Bridge.jpg"),                           desc:"A colonial engineering marvel, the insta-famous Nine-Arch Bridge sits on the Demodara loop – a must visit." },
  { id:70, title:"Mini Adam's Peak",                          img:img("Mini-Adams-peak-800x550-1.jpg"),                 desc:"Hiking up Mini Adam's Peak is an easy and very rewarding one. At 1141m above sea level, the panoramic views are truly breathtaking." },
  { id:71, title:"Rose Quartz Mountain",                      img:img("Rose-quartz-mountain.jpg"),                      desc:"Around 260 and 310 metres above sea level, this unique pink quartz mountain range is believed to be over 500 million years old." },
  { id:72, title:"Hot Air Balloon Ride",                      img:img("Hot-Air-Balloon-Ride.jpg"),                      desc:"There is perhaps no better way to get a bird's eye view of Dambulla and take in the beauty of the surrounding landscape." },
  // PAGE 9
  { id:73, title:"Dambulla Cave Temple",                      img:img("Dambulla-Cave-Temple-800-x-500.jpg"),            desc:"The largest and best preserved cave monastery on the island, its five sanctuaries contain 157 statues and intricate frescoes covering the walls." },
  { id:74, title:"Kosgoda Turtle Hatchery",                   img:img("feathured-experinces-03 (1).jpg"),               desc:"Here, five turtle species – Olive Ridleys, Leatherbacks, Green Turtles, Loggerheads and Hawksbills make their nests. Your visit will help the project's conservation efforts." },
  { id:75, title:"Bentota Lagoon",                            img:img("Benthota-Feathured-Experinces-03-1.jpg"),        desc:"Jet skiing, windsurfing, boat rides, tube rides, waterskiing and much more. There are many thrills and spills to enjoy on the Bentota lagoon." },
  { id:76, title:"Lunuganga Gardens",                         img:img("feathured-experinces-01-7.jpg"),                 desc:"Acres of lush, beautifully landscaped gardens on the banks of the Dedduwa lake, this was the renowned architect Geoffrey Bawa's personal hideaway." },
  { id:77, title:"Mihintale",                                 img:img("Mihintale-Anuradhapura-sri-lanka-800-x-500.jpg"), desc:"Deemed the birthplace of Buddhism in Sri Lanka, this 1500 feet tall outcrop features around 1840 steps, a stone-hewn stairway, and 58 cave dwellings." },
  { id:78, title:"Ruwanweli Maha Seya",                       img:img("Ruwanwelisaya-Stupa-Anuradhapura-golden-triangle-sri-lanka-800-x-500.jpg"), desc:"Built by King Dutugemunu around 140 BC, this giant stupa contains the largest collection of relics of Lord Buddha, and is highly venerated." },
  { id:79, title:"Sri Maha Bodhiya",                          img:img("jaya-sri-maha-bodhi-800-x-500.jpg"),             desc:"Considered to be the oldest planted tree in the world with a recorded history, this sacred Bo tree dates back to 245 BC." },
  { id:80, title:"Kumana National Park",                      img:img("Kumana-National-Park_800x500.jpg"),              desc:"Located at the eastern edge of Yala, Kumana is renowned for large flocks of migratory waterfowl and wading birds – a paradise for birdwatchers." },
  { id:81, title:"Kudumbigala Sanctuary",                     img:img("kudumbigala.jpg"),                               desc:"This isolated monastic complex built in 246 BC offers scenic caves; the area alongside the jungle is rather enchanting too." },
  // PAGE 10
  { id:82, title:"Learn Surfing",                             img:img("Aerial-view-of-surfers.jpg"),                    desc:"If you fancy your turn on the board, there are many surf schools and qualified instructors to help you hit the waves safely." },
];

/* hero image — also loaded via glob */
const heroImgSrc = getImg("Transfers-1920x1080-1.jpg") || "";

const PER_PAGE    = 9;
const TOTAL_PAGES = Math.ceil(allExperiences.length / PER_PAGE);

function buildPages(page) {
  const total = TOTAL_PAGES;
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const near   = new Set([1, total, page - 1, page, page + 1].filter(n => n >= 1 && n <= total));
  const sorted = [...near].sort((a, b) => a - b);
  const out    = [];
  let prev     = 0;
  for (const n of sorted) {
    if (n - prev > 1) out.push("…");
    out.push(n);
    prev = n;
  }
  return out;
}

/* ── Card ─────────────────────────────────────────────────────────────────── */
function ExpCard({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="exp-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ boxShadow: hov ? "0 8px 32px rgba(0,0,0,.12)" : "none" }}
    >
      <div className="exp-card__img-box">
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
          className="exp-card__img"
          style={{ transform: hov ? "scale(1.06)" : "scale(1)" }}
        />
      </div>
      <div className="exp-card__body">
        <h2 className="exp-card__title">{item.title}</h2>
        <p  className="exp-card__desc">{item.desc}</p>
      </div>
    </div>
  );
}

/* ── Pagination button ────────────────────────────────────────────────────── */
function PagBtn({ children, active, onClick }) {
  const [hov, setHov] = useState(false);
  const on = active || hov;
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="exp-pag-btn"
      style={{
        background: on ? "#adab3f" : "transparent",
        color:      on ? "#fff"    : "#adab3f",
      }}
    >
      {children}
    </button>
  );
}

/* ── Main ─────────────────────────────────────────────────────────────────── */
export default function Experiences() {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);

  const items = allExperiences.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pages = buildPages(page);

  return (
    <div className="exp-page">

      {/* ══ HERO ════════════════════════════════════════════════════════════ */}
      <div
        className="exp-hero"
        style={{ backgroundImage: heroImgSrc ? `url(${heroImgSrc})` : "none" }}
      >
        <div className="exp-hero__overlay" />
        <div className="exp-hero__text">
          <h1 className="exp-hero__title">Where Stories Come Alive</h1>
          <p  className="exp-hero__sub">Crafting Journeys, Forging Memories</p>
          <span className="exp-hero__line" />
        </div>
        {/* scroll indicator — hidden on mobile */}
        <div className="exp-hero__scroll">
          <div className="exp-hero__scroll-bar">
            <span className="exp-hero__scroll-fill" />
          </div>
          <span className="exp-hero__scroll-label">SCROLL</span>
        </div>
      </div>

      {/* ══ BREADCRUMB ══════════════════════════════════════════════════════ */}
      <div className="exp-bc">
        <div className="exp-ctr">
          <nav className="exp-bc__nav">
            <JetwingDot />
            <a href="/" className="exp-bc__link">Home</a>
            <JetwingDot />
            <span className="exp-bc__cur">Experiences</span>
          </nav>
        </div>
      </div>

      {/* ══ HEADING ═════════════════════════════════════════════════════════ */}
      <div className="exp-head">
        <div className="exp-ctr">
          <p className="exp-head__tag"><JetwingDot /> Things to do in Sri Lanka</p>
          <h2 className="exp-head__title">Experiences</h2>
          <h3 className="exp-head__sub">Journey Beyond Boundaries</h3>
        </div>
      </div>

      {/* ══ GRID ════════════════════════════════════════════════════════════ */}
      <div className="exp-grid-wrap">
        <div className="exp-ctr">
          <div className="exp-grid">
            {items.map(item => <ExpCard key={item.id} item={item} />)}
          </div>
          {/* pagination */}
          <div className="exp-pag">
            {page > 1 && <PagBtn onClick={() => setPage(p => p - 1)}>←</PagBtn>}
            {pages.map((pg, i) =>
              pg === "…"
                ? <span key={`d${i}`} className="exp-pag-dots">…</span>
                : <PagBtn key={pg} active={pg === page} onClick={() => setPage(pg)}>{pg}</PagBtn>
            )}
            {page < TOTAL_PAGES && <PagBtn onClick={() => setPage(p => p + 1)}>→</PagBtn>}
          </div>
        </div>
      </div>

      {/* ══ CTA ═════════════════════════════════════════════════════════════ */}
      <div className="exp-cta">
        <button className="exp-cta__btn" onClick={() => navigate("/tours")}>
          View All Holiday Packages from Sri Lanka
          <span className="exp-cta__arrow">→</span>
        </button>
      </div>

      {/* ══ STYLES (mobile-first, fully responsive) ══════════════════════════ */}
      <style>{`
        .exp-page { font-family:'Raleway',sans-serif; color:#000; background:#fff; overflow-x:hidden; }
        .exp-ctr  { max-width:1200px; margin:0 auto; padding:0 16px; }

        /* ── HERO ── */
        .exp-hero {
          position:relative; width:100%;
          height:55vw; min-height:260px; max-height:100vh;
          overflow:hidden;
          background-size:cover; background-position:center;
          background-color:#1a2e1a;
          display:flex; align-items:center; justify-content:center;
        }
        @media(min-width:768px)  { .exp-hero { height:70vw; } }
        @media(min-width:1024px) { .exp-hero { height:100vh; } }

        .exp-hero__overlay {
          position:absolute; inset:0;
          background:linear-gradient(to bottom,rgba(24,20,26,.65) 0%,rgba(0,0,0,.18) 52%,rgba(0,0,0,.68) 100%);
        }
        .exp-hero__text {
          position:relative; z-index:2; text-align:center;
          padding:0 20px; display:flex; flex-direction:column; align-items:center;
        }
        .exp-hero__title {
          font-family:'Playfair Display',serif;
          font-size:clamp(1.3rem,5vw,4.5rem);
          color:#fff; font-weight:500; margin:0 0 10px; line-height:1.15;
        }
        .exp-hero__sub {
          font-family:'Raleway',sans-serif;
          font-size:clamp(.75rem,2.2vw,1.35rem);
          color:#fff; font-weight:400; margin:0 0 16px; opacity:.92;
        }
        .exp-hero__line { display:block; width:38%; height:1px; background:rgba(255,255,255,.5); }

        /* scroll indicator — mobile hidden */
        .exp-hero__scroll { display:none; }
        @media(min-width:768px) {
          .exp-hero__scroll {
            display:flex; position:absolute;
            right:22px; top:50%; transform:translateY(-50%);
            z-index:3; flex-direction:column; align-items:center; gap:10px;
          }
        }
        .exp-hero__scroll-bar {
          width:2px; height:65px;
          background:rgba(255,255,255,.22);
          position:relative; overflow:hidden; border-radius:2px;
        }
        .exp-hero__scroll-fill {
          display:block; position:absolute;
          width:100%; height:50%; background:#fff;
          animation:expScrollBar 1.6s infinite ease-in-out;
        }
        @keyframes expScrollBar { 0%{top:-60%} 100%{top:120%} }
        .exp-hero__scroll-label {
          writing-mode:vertical-rl; transform:rotate(180deg);
          font-family:'Raleway',sans-serif; font-size:.56rem;
          letter-spacing:.33em; font-weight:700;
          color:#fff; text-transform:uppercase; opacity:.8; user-select:none;
        }

        /* ── BREADCRUMB ── */
        .exp-bc { padding:12px 0 10px; border-bottom:1px solid #eaeaea; }
        .exp-bc__nav { display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
        .exp-bc__link { font-family:'Playfair Display',serif; font-size:.78rem; color:#000; text-decoration:none; font-weight:600; }
        .exp-bc__link:hover { color:#adab3f; }
        .exp-bc__cur { font-family:'Playfair Display',serif; font-size:.78rem; color:#000; }

        /* ── HEADING ── */
        .exp-head { text-align:center; padding:28px 16px 20px; }
        @media(min-width:768px) { .exp-head { padding:44px 0 30px; } }
        .exp-head__tag {
          font-family:'Raleway',sans-serif; font-size:.87rem; color:#333;
          margin:0 0 12px; display:inline-flex; align-items:center; gap:6px;
        }
        .exp-head__title {
          font-family:'Playfair Display',serif;
          font-size:clamp(1.5rem,3.5vw,2.8rem);
          font-weight:600; margin:0 0 8px; color:#000;
        }
        .exp-head__sub {
          font-family:'Playfair Display',serif;
          font-size:clamp(.88rem,2vw,1.45rem);
          font-weight:400; color:#444; margin:0;
        }

        /* ── GRID — mobile:1col → tablet:2col → desktop:3col ── */
        .exp-grid-wrap { padding:6px 0 36px; }
        .exp-grid {
          display:grid;
          grid-template-columns:1fr;
          border:1px solid #efefef;
        }
        @media(min-width:600px)  { .exp-grid { grid-template-columns:repeat(2,1fr); } }
        @media(min-width:1024px) { .exp-grid { grid-template-columns:repeat(3,1fr); } }

        .exp-card {
          border:1px solid #efefef; background:#fff;
          overflow:hidden; display:flex; flex-direction:column;
          transition:box-shadow .3s;
        }
        .exp-card__img-box {
          width:100%; padding-top:66.67%;
          position:relative; overflow:hidden; background:#d8d8d8;
        }
        .exp-card__img {
          position:absolute; inset:0;
          width:100%; height:100%;
          object-fit:cover; transition:transform .65s ease;
        }
        .exp-card__body { padding:18px 18px 26px; }
        @media(min-width:768px) { .exp-card__body { padding:26px 28px 36px; } }
        .exp-card__title {
          font-family:'Playfair Display',serif;
          font-size:clamp(.92rem,1.35vw,1.2rem);
          font-weight:500; color:#000; margin:0 0 12px; line-height:1.4;
        }
        .exp-card__desc {
          font-family:'Raleway',sans-serif;
          font-size:.82rem; line-height:1.78; font-weight:300; color:#333; margin:0;
        }

        /* ── PAGINATION ── */
        .exp-pag {
          display:flex; align-items:center; justify-content:center;
          gap:6px; padding:32px 0 20px; flex-wrap:wrap;
        }
        @media(min-width:768px) { .exp-pag { gap:8px; padding:44px 0 24px; } }
        .exp-pag-btn {
          width:36px; height:36px; border-radius:50%;
          border:2px solid #adab3f;
          font-family:'Raleway',sans-serif; font-size:.82rem; font-weight:700;
          cursor:pointer; display:inline-flex; align-items:center; justify-content:center;
          transition:background .2s, color .2s; flex-shrink:0;
        }
        @media(min-width:768px) { .exp-pag-btn { width:44px; height:44px; font-size:.9rem; } }
        .exp-pag-dots { color:#adab3f; font-size:1rem; padding:0 2px; letter-spacing:2px; user-select:none; }

        /* ── CTA ── */
        .exp-cta { text-align:center; padding:6px 16px 52px; }
        .exp-cta__btn {
          background:none; border:none; border-bottom:1px solid transparent;
          cursor:pointer; font-family:'Raleway',sans-serif;
          font-size:.87rem; font-weight:700; color:#adab3f;
          display:inline-flex; align-items:center; gap:8px;
          padding:10px 0; transition:border-color .2s; white-space:nowrap;
        }
        .exp-cta__btn:hover { border-bottom-color:#adab3f; }
        .exp-cta__arrow { font-size:1.1rem; display:inline-block; transition:transform .2s; }
        .exp-cta__btn:hover .exp-cta__arrow { transform:translateX(5px); }
      `}</style>
    </div>
  );
}