import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import speakerImg from "../assets/images/tours/everlasting/Speaker-80x80-2.jpg";

/* ─── Local image imports ────────────────────────────────────────────────── */
import imgHero   from "../assets/images/tours/everlasting/botanical_garden-3.jpg";
import imgGal1   from "../assets/images/tours/everlasting/imagers-06-2.jpg";
import imgGal2   from "../assets/images/tours/everlasting/imagers-01-2.jpg";
import imgGal3   from "../assets/images/tours/everlasting/imagers-02-2.jpg";
import imgGal4   from "../assets/images/tours/everlasting/imagers-03-2.jpg";
import imgGal5   from "../assets/images/tours/everlasting/imagers-04-2.jpg";
import imgGal6   from "../assets/images/tours/everlasting/imagers-05-2.jpg";
import imgTrinco from "../assets/images/tours/everlasting/Trincomalee.jpg";
import imgFeat1  from "../assets/images/tours/everlasting/Trincomalee-feathured-experinces-01.jpg";
import imgFeat2  from "../assets/images/tours/everlasting/Trincomalee-feathured-experinces-03.jpg";
import imgFeat3  from "../assets/images/tours/everlasting/Fort-Lighthouse-1.jpg";

/* ─── Icon URLs (same as CyclingTour) ───────────────────────────────────── */
const VEHICLE_ICON   = "https://jetwingtravels.com/wp-content/uploads/2023/05/Vehicle-60x60-2.png";
const BREAKFAST_ICON = "https://jetwingtravels.com/wp-content/uploads/2023/03/Breakfast-30x30-1.jpg";
const TRANSPORT_ICON = "https://jetwingtravels.com/wp-content/uploads/2023/05/vehicle-40x40-4.png";
const ROOM_ICON      = "https://jetwingtravels.com/wp-content/uploads/2023/03/Room-30x30-1.jpg";
const ACTIVITY_ICON  = "https://jetwingtravels.com/wp-content/uploads/2023/05/ACtivity-40x40-1.png";

/* ─── Phone countries (same as CyclingTour) ─────────────────────────────── */
const PHONE_COUNTRIES = [
  {code:"US",name:"United States",        dial:"+1",   flag:"🇺🇸"},
  {code:"GB",name:"United Kingdom",       dial:"+44",  flag:"🇬🇧"},
  {code:"LK",name:"Sri Lanka",            dial:"+94",  flag:"🇱🇰"},
  {code:"IN",name:"India",                dial:"+91",  flag:"🇮🇳"},
  {code:"AU",name:"Australia",            dial:"+61",  flag:"🇦🇺"},
  {code:"CA",name:"Canada",               dial:"+1",   flag:"🇨🇦"},
  {code:"DE",name:"Germany",              dial:"+49",  flag:"🇩🇪"},
  {code:"FR",name:"France",               dial:"+33",  flag:"🇫🇷"},
  {code:"JP",name:"Japan",                dial:"+81",  flag:"🇯🇵"},
  {code:"CN",name:"China",                dial:"+86",  flag:"🇨🇳"},
  {code:"AE",name:"United Arab Emirates", dial:"+971", flag:"🇦🇪"},
  {code:"SA",name:"Saudi Arabia",         dial:"+966", flag:"🇸🇦"},
  {code:"SG",name:"Singapore",            dial:"+65",  flag:"🇸🇬"},
  {code:"MV",name:"Maldives",             dial:"+960", flag:"🇲🇻"},
  {code:"NL",name:"Netherlands",          dial:"+31",  flag:"🇳🇱"},
  {code:"IT",name:"Italy",                dial:"+39",  flag:"🇮🇹"},
  {code:"ES",name:"Spain",                dial:"+34",  flag:"🇪🇸"},
  {code:"KR",name:"South Korea",          dial:"+82",  flag:"🇰🇷"},
  {code:"BR",name:"Brazil",               dial:"+55",  flag:"🇧🇷"},
  {code:"RU",name:"Russia",               dial:"+7",   flag:"🇷🇺"},
  {code:"ZA",name:"South Africa",         dial:"+27",  flag:"🇿🇦"},
  {code:"MY",name:"Malaysia",             dial:"+60",  flag:"🇲🇾"},
  {code:"TH",name:"Thailand",             dial:"+66",  flag:"🇹🇭"},
  {code:"QA",name:"Qatar",                dial:"+974", flag:"🇶🇦"},
  {code:"PK",name:"Pakistan",             dial:"+92",  flag:"🇵🇰"},
  {code:"BD",name:"Bangladesh",           dial:"+880", flag:"🇧🇩"},
];

/* ─── PhoneInput component (identical to CyclingTour) ───────────────────── */
function PhoneInput({ onChange }) {
  const [sel, setSel]     = useState(PHONE_COUNTRIES[0]);
  const [open, setOpen]   = useState(false);
  const [search, setSrch] = useState("");
  const [num, setNum]     = useState("");
  const ref = useRef(null);
  const filtered = PHONE_COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search)
  );
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setSrch(""); } };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const pick  = c => { setSel(c); setOpen(false); setSrch(""); onChange?.(c.dial + " " + num); };
  const onNum = e => { setNum(e.target.value); onChange?.(sel.dial + " " + e.target.value); };
  return (
    <div ref={ref} className="relative">
      <div className="flex items-center border-b-2 border-black/20">
        <button type="button" onClick={() => setOpen(v => !v)}
          className="flex items-center gap-1 py-2 pr-2 bg-transparent border-none cursor-pointer shrink-0">
          <span className="text-lg leading-none">{sel.flag}</span>
          <span className="text-xs text-gray-500">{sel.dial}</span>
          <span className="text-[8px] text-gray-400 ml-0.5">▼</span>
        </button>
        <div className="w-px h-4 bg-gray-200 mr-2 shrink-0" />
        <input type="tel" value={num} onChange={onNum} placeholder="Phone number"
          className="flex-1 border-none outline-none text-sm bg-transparent py-2" />
      </div>
      {open && (
        <div className="absolute top-full left-0 z-[200] bg-white border border-gray-200 shadow-xl w-60 rounded-sm overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <input autoFocus value={search} onChange={e => setSrch(e.target.value)}
              placeholder="Search country…"
              className="w-full border border-gray-200 outline-none px-2 py-1.5 text-xs rounded-sm" />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filtered.map(c => (
              <button key={c.code} type="button" onClick={() => pick(c)}
                className={`flex items-center gap-2 w-full px-3 py-2 border-b border-gray-50 cursor-pointer text-left text-xs hover:bg-gray-50 ${c.code === sel.code ? "bg-amber-50" : ""}`}>
                <span className="text-base shrink-0">{c.flag}</span>
                <span className="flex-1 truncate text-gray-700">{c.name}</span>
                <span className="text-gray-400 shrink-0">{c.dial}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Shared atoms ───────────────────────────────────────────────────────── */
const JetwingDot = () => (
  <svg width="14" height="12" viewBox="0 0 15 13" className="inline-block shrink-0">
    <path fillRule="evenodd" clipRule="evenodd"
      d="M13.0166 4.527C14.7258 7.267 14.463 10.399 12.491 11.312C10.519 12.226 7.626 10.79 6.048 8.05C4.339 5.31 4.602 2.178 6.574 1.265C8.415 0.351 11.439 1.787 13.017 4.527Z"
      fill="#FCB900"/>
    <path fillRule="evenodd" clipRule="evenodd"
      d="M6.837 5.44C10.65 5.832 13.674 7.659 13.674 9.616C13.674 11.573 10.518 13.009 6.837 12.748C3.024 12.356 0 10.529 0 8.572C0 6.615 3.024 5.179 6.837 5.44Z"
      fill="#E30079"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="9" height="9" viewBox="0 0 17.804 17.804" fill="white">
    <path d="M2.067.043C2.21-.028 2.372-.008 2.493.085l13.312 8.503c.094.078.154.191.154.313 0 .12-.061.237-.154.314L2.492 17.717c-.07.057-.162.087-.25.087l-.176-.04c-.136-.065-.222-.207-.222-.361V.402C1.844.25 1.93.107 2.067.043z"/>
  </svg>
);

const serif     = "'Playfair Display',Georgia,serif";
const inputCls  = "w-full border-0 border-b-2 border-black/20 bg-transparent outline-none py-2 text-sm focus:border-[#adab3f] transition-colors";
const labelCls  = "block text-xs text-gray-500 mb-1";
const selectCls = `${inputCls} cursor-pointer appearance-none`;

/* ─── DATA ───────────────────────────────────────────────────────────────── */
const ITINERARY = [
  {
    day: 1, route: ["Airport", "Colombo"], duration: "1 hour",
    img: imgGal1, overnightLabel: "Overnight stay at Colombo", overnightHotel: "Galle Face Hotel",
    desc: "Arrive in Sri Lanka in the style you deserve, greeted by your chauffeur guide and transfer directly to Galle Face Hotel; an iconic landmark situated in the heart of Colombo along the seafront and facing the infamous Galle Face Green!\n\nAlthough it's unlikely it will reclaim its 19th-century moniker 'the garden city of the East', Colombo has nevertheless emerged as a must-see stop in Sri Lanka. No longer just the sprawling city you have to endure on your way to the beaches, it has become a worthy destination in its own right and makes an excellent start – or finish – to your Sri Lankan adventures.",
    highlights: ["Galle Face Green"],
  },
  {
    day: 2, route: ["Colombo", "Anuradhapura"], duration: "4 and half hours",
    img: imgGal2, overnightLabel: "Overnight stay at Anuradhapura", overnightHotel: "Ulagalla Resort",
    desc: "Set off from coastal Negombo to experience the inland delights of Sri Lanka. Your journey will take you along a picturesque route passing rice paddy fields. En route pass the salt pans of Puttalam lagoon and the Anawilundawa bird sanctuary.\n\nUpon checking into your exclusive resort, have some lunch and then go ahead to explore the ruins of Anuradhapura which are one of South Asia's most evocative sights. The expansive complex contains an opulent collection of archaeological and architectural wonders: gigantic dagobas (brick stupas), ancient pools and crumbling temples, built during Anuradhapura's thousand years of rule over the island.",
    highlights: ["Puttalam lagoon", "Anawilundawa bird sanctuary", "Ancient City of Anuradhapura", "Mihintale"],
  },
  {
    day: 3, route: ["Anuradhapura", "Sigiriya", "Minneriya"], duration: "2 hours",
    img: imgGal3, overnightLabel: "Overnight stay at Anuradhapura", overnightHotel: "Ulagalla Resort",
    desc: "A hike to Pidurangala in the early morning can be a more memorable experience. A climb of 20 minutes will be well rewarded with the majestic view of Sigiriya Lion's rock, picturesque lakes, greenery and land vistas. You also have the option to climb Sigiriya rock fortress instead.\n\nEn-route, stop at a village home for \"Plain Tea\" with Treacle and \"Helapa\", a traditional Sri Lankan snack. Afterwards take an exhilarating jeep safari with the company of an expert naturalist guide to the Minneriya or neighboring Kaudulla National Park. In the dry season, more than 300 elephants converge on the retreating waters of the Minneriya Tank.",
    highlights: ["Pidurangala", "Sigiriya Rock Fortress", "Minneriya National Park"],
  },
  {
    day: 4, route: ["Anuradhapura", "Trincomalee"], duration: "2 and half hours",
    img: imgGal4, overnightLabel: "Overnight stay at Trincomalee", overnightHotel: "Jungle Beach by Uga Escapes",
    desc: "Before breakfast, we suggest that you take a quiet morning cycle ride around the resort area and visit the small village nearby. Then commence your beach escapade by heading to the historic town of Trincomalee (Trinco).\n\nRenowned for having one of the most picturesque natural harbors in the world, Trinco has some charm, plenty of history and an interesting blend of people. It's easy to spend a day or more exploring the ins and outs of the numerous waterfronts, the Fort, multitude of ancient Buddhist and Hindu temples and the off-shore Pigeon Island.",
    highlights: ["Pigeon Island", "Uppuveli and Nilaveli Beach"],
  },
  {
    day: 5, route: ["Trincomalee"], duration: "",
    img: imgTrinco, overnightLabel: "Overnight stay at Trincomalee", overnightHotel: "Jungle Beach by Uga Escapes",
    desc: "Want to float on blue waters and lose yourself in a dream world of fairy colored corals, hundreds of reef fish, turtles and fish? Take a 20–30 minute boat ride out of Nilaveli Beach to the Pigeon Island; a small island with super clear water ideal for a snorkeling adventure!\n\nAlternatively, set off on an early morning expedition to encounter the activity of Whales and Dolphin watching. If you can tear yourself away from the pristine shoreline, explore the Trinco town in the afternoon. Start your quest by exploring the 17th Century Dutch Fort; Fort Frederik. From Fort Frederik, you can follow the road until the viewpoint area and meet the Hindu temple Koneswaram; perched on atop of the famous Swami Rock.",
    highlights: ["Snorkelling", "Koneswaram Temple"],
  },
  {
    day: 6, route: ["Trincomalee"], duration: "",
    img: imgGal5, overnightLabel: "Overnight stay at Trincomalee", overnightHotel: "Jungle Beach by Uga Escapes",
    desc: "Continue your beach escapade to Pasikudah; a small undiscovered fishing village, offering its natural and cultural treasures, including the country's most wonderful beaches and its rich Tamil culture. Home to fragile coral reefs, the beaches are made up of soft translucent sand, lapped by crystal-clear shallow waters that are ideal for swimming and snorkeling!\n\nEnroute to your beach sojourn, we suggest you drop by the vibrant city of Batticaloa on a half-day tour and visit some Hindu temples, the Old Dutch fort, Kallady Bridge, the Lighthouse, and perhaps a local market.",
    highlights: ["Passikudah Beach"],
  },
  {
    day: 7, route: ["Passikudah"], duration: "2 and half hours",
    img: imgGal6, overnightLabel: "Overnight stay at Passikudah", overnightHotel: "Karpaha Sands",
    desc: "Enjoy long walks along the bay or simply laze on the beach and soak in the stupendous views! Alternatively channel your inner adventurer by partaking in some water sports from jet skis, kayaking/windsurfing, snorkeling in the beautiful corals or enjoy a hike to the top of the steep rocky outcrop of Kudumbimalai also referred to as 'Baron's Cap'.\n\nThere are plenty of options for scuba diving and sailing further away from shore! You could also explore the local area on a fun tuk-tuk excursion into neighboring villages and nearby Passikudha.",
    highlights: ["Kudumbimalai"],
  },
  {
    day: 8, route: ["Passikudah", "Colombo"], duration: "7 hours",
    img: imgGal1, overnightLabel: "Overnight stay at Colombo", overnightHotel: "Galle Face Hotel",
    desc: "Get back to the main city to be near the airport for the next day, perhaps part of it by the scenic train. Wind down your stay back at the lavish confines of the iconic Galle Face Hotel!\n\nAlternatively if time permits you could engage in an enthralling city tour which entails a short visit to interesting features such as the old city of Fort, the main markets of Pettah, the Hindu Temple at Sea Street, the Dutch Church at Wolfendal, the historic Davatagaha Mosque and the Seema Malaka Temple.",
    highlights: ["Colombo City Tour"],
  },
  {
    day: 9, route: ["Colombo", "Airport"], duration: "45 mins",
    img: null, overnightLabel: "", overnightHotel: "",
    desc: "Enriched in a beach sojourn escapade, we bid you farewell as your Chauffeur Guide transfers you to the Airport to meet your departure flight home.",
    highlights: [],
  },
];

const COUNTRIES = ["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Belgium","Bhutan","Bolivia","Brazil","Canada","Chile","China","Colombia","Croatia","Czech Republic","Denmark","Egypt","Estonia","Finland","France","Germany","Ghana","Greece","Hungary","Iceland","India","Indonesia","Iran","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kenya","Kuwait","Latvia","Lebanon","Lithuania","Malaysia","Maldives","Malta","Mauritius","Mexico","Morocco","Myanmar","Nepal","Netherlands","New Zealand","Nigeria","Norway","Oman","Pakistan","Philippines","Poland","Portugal","Qatar","Romania","Russia","Saudi Arabia","Serbia","Singapore","Slovakia","Slovenia","South Africa","Spain","Sri Lanka","Sweden","Switzerland","Taiwan","Thailand","Tunisia","Turkey","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

const MAP_URL = "https://www.google.com/maps/embed?pb=!1m64!1m12!1m3!1d1012045.5359972075!2d80.71395000000001!3d7.757667400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m49!3e0!4m5!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!3m2!1d6.9270786!2d79.861243!4m5!1s0x3afcf4f99360e159%3A0xc111fe9ebc6dcf0e!2sAnuradhapura!3m2!1d8.311351799999999!2d80.4036508!4m5!1s0x3afca0dfa73179d1%3A0x1e04c1150cff0edf!2sSigiriya!3m2!1d7.954108499999999!2d80.75469799999999!4m5!1s0x3afb67512c3b4527%3A0xa6ead88b262eedfb!2sMinneriya!3m2!1d8.0386709!2d80.9063922!4m5!1s0x3afbbcb6902dbe27%3A0x7de76a7a331b0fbb!2sTrincomalee!3m2!1d8.5873638!2d81.2152121!4m5!1s0x3afad903403b27d9%3A0xceee87334703322b!2sPassikudah!3m2!1d7.922822999999999!2d81.56512699999999!4m5!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!3m2!1d6.9270786!2d79.861243!4m5!1s0x3ae2efb735f22d5d%3A0x6ebd702103828b37!2sBandaranaike%20International%20Airport!3m2!1d7.1801552!2d79.8842521!5e0!3m2!1sen!2slk!4v1703129746557!5m2!1sen!2slk";

/* ════════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════════════════════════════════════ */
export default function EverlastingSummerPage() {
  const navigate = useNavigate();
  const [openDays, setOpenDays] = useState({});
  const [form, setForm] = useState({
    startDate:"", endDate:"", title:"", firstName:"", lastName:"",
    accommodationType:"", kids:"", infants:"", adults:"", budget:"",
    additionalInfo:"", email:"", contactNo:"", country:"",
    videoChat: false, privacy: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const toggle    = d => setOpenDays(p => ({ ...p, [d]: !p[d] }));
  const inp       = e => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };
  const submit    = e => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); };
  const goContact = () => navigate("/contact-us");

  return (
    <div className="bg-white text-gray-900">

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <div className="relative h-screen min-h-[500px] overflow-hidden">
        <img src={imgHero} alt="Everlasting Summer in Lanka"
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 flex-col items-center gap-2 text-white opacity-60 z-10">
          <div className="w-px h-16 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 w-full h-1/3 bg-white"
              style={{ animation: "scrollLine 2s ease-in-out infinite" }} />
          </div>
          <span className="text-[9px] font-bold tracking-[4px]" style={{ writingMode: "vertical-lr" }}>SCROLL</span>
        </div>
      </div>

      {/* ══ BREADCRUMB ════════════════════════════════════════════════════ */}
      <div className="border-b border-gray-100 px-4 md:px-10 py-3">
        <nav className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
          <Link to="/" className="flex items-center gap-1 text-gray-500 hover:text-[#e30079] no-underline transition-colors">
            <JetwingDot /> Home
          </Link>
          <span className="w-1 h-1 rounded-full bg-[#e30079]" />
          <Link to="/tours" className="text-gray-500 hover:text-[#e30079] no-underline transition-colors">Tours</Link>
          <span className="w-1 h-1 rounded-full bg-[#e30079]" />
          <span className="hidden sm:inline">Everlasting Summer in Lanka</span>
          <span className="sm:hidden">Everlasting Summer</span>
        </nav>
      </div>

      <div className="h-8 md:h-12" />

      {/* ══ MAIN: CONTENT + SIDEBAR ═══════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 flex flex-col lg:flex-row gap-10 lg:gap-12">

        {/* ── LEFT ── */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <JetwingDot />
          </div>

          <h1 style={{ fontFamily: serif }}
            className="text-2xl sm:text-3xl md:text-4xl font-normal text-gray-900 leading-snug mb-5">
            Everlasting Summer in Lanka
          </h1>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 font-light">
            Uncover hidden gems and vibrant landscapes as you explore pristine beaches, ancient ruins and lush tea plantations. Indulge in authentic local flavors and immerse yourself in the rich cultural tapestry of Sri Lanka.
          </p>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-7 font-light">
            Let this adventure be your passport to a sun-kissed escape that lingers in your memories like an eternal summer breeze. Discover the allure of our exclusive itinerary for an unforgettable experience.
          </p>

          <h3 style={{ fontFamily: serif }} className="text-lg md:text-xl font-normal mb-3">
            Why You'll Love this Trip
          </h3>
          <ul className="space-y-2 mb-7 list-none p-0 m-0">
            {[
              "From pristine beaches to mist-covered mountains, this journey showcases the kaleidoscope of Sri Lanka's landscapes. Whether you're a nature enthusiast or a beach lover, each day unfolds a new picturesque setting.",
              "Immerse yourself in the rich tapestry of Sri Lankan culture. Engage with locals, explore ancient temples and witness traditional performances. Every encounter offers a deeper understanding of the island's vibrant heritage.",
              "Indulge in unparalleled comfort with carefully selected accommodations. From boutique beach resorts to charming mountain retreats, our lodgings provide a perfect blend of luxury and local charm.",
              "Experience the explosion of flavors in Sri Lankan cuisine. From aromatic spices to fresh seafood, each meal is a gastronomic journey, reflecting the island's diverse culinary heritage.",
            ].map((t, i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base text-gray-600 font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1.5 shrink-0" />{t}
              </li>
            ))}
          </ul>

          <h3 style={{ fontFamily: serif }} className="text-lg md:text-xl font-normal mb-3">
            Is This Trip Right For You?
          </h3>
          <ul className="space-y-2 mb-8 list-none p-0 m-0">
            {[
              "While the itinerary offers various activities, it is designed for a moderate level of physical activity. Whether strolling through markets or exploring historical sites, participants with a basic fitness level can enjoy the experience.",
              "If you have a passion for cultural exploration and a curiosity about local traditions, this trip is tailored to provide immersive experiences, ensuring you connect deeply with the heart of Sri Lanka.",
              "This trip caters to individual preferences, allowing for personal downtime and spontaneous discoveries. Whether you prefer lounging by the pool or venturing off the beaten path, the itinerary provides flexibility.",
              "With meticulously planned logistics, including transfers and accommodations, this trip minimizes logistical concerns. Ideal for those seeking a seamless travel experience where every detail is taken care of.",
            ].map((t, i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base text-gray-600 font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1.5 shrink-0" />{t}
              </li>
            ))}
          </ul>

          {/* ── INCLUSIONS ── */}
          <h2 style={{ fontFamily: serif }} className="text-xl md:text-2xl font-normal mb-4">Inclusions</h2>
          <div className="divide-y divide-gray-100">
            {[
              { icon: BREAKFAST_ICON, title: "Meals",         desc: "Tailored to Your Preference" },
              { icon: TRANSPORT_ICON, title: "Transport",     desc: "Private Air-Conditioned Vehicle for Transfers and Sightseeing" },
              { icon: ROOM_ICON,      title: "Accommodation", desc: "Hotel (8 nights)" },
            ].map(inc => (
              <div key={inc.title} className="flex gap-3 items-start py-4">
                <img src={inc.icon} alt={inc.title} className="w-9 h-9 object-contain opacity-70 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-gray-800 mb-0.5">{inc.title}</p>
                  <p className="text-xs text-gray-500 font-light">{inc.desc}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-3 items-start py-4">
              <img src={ACTIVITY_ICON} alt="Activities" className="w-9 h-9 object-contain opacity-70 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-sm text-gray-800 mb-2">Included Activities</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 list-none p-0 m-0">
                  {[
                    "Ancient City of Anuradhapura",
                    "Sigiriya Rock Fortress",
                    "Minneriya National Park Safari",
                    "Pigeon Island",
                    "Fort Frederik",
                    "Koneswaram Temple",
                  ].map(a => (
                    <li key={a} className="flex gap-2 text-xs text-gray-600 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1 shrink-0" />{a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="w-full lg:w-[340px] shrink-0">
          <div className="lg:sticky lg:top-36 space-y-4">
            <div className="border border-gray-200 overflow-hidden">
              <iframe src={MAP_URL}
                width="100%" height="260" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Tour Route Map" />
            </div>
            <div className="flex justify-between text-xs font-medium text-gray-600 px-1">
              <span>Distance: 356.6km</span>
              <span>Duration: 8h 49min</span>
            </div>
            <button onClick={goContact}
              className="w-full bg-[#8c8a01] hover:bg-[#737101] text-white py-4 flex items-center justify-center gap-3 transition-colors cursor-pointer border-none">
              <span className="text-xs font-bold tracking-[3px] uppercase">ENQUIRE NOW</span>
              <ArrowIcon />
            </button>
            <div className="border border-gray-200 p-5">
              <h3 style={{ fontFamily: serif }} className="text-lg font-normal text-gray-900 mb-4 leading-snug">
                Speak to a <span>Travel Specialist</span>
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <img src={speakerImg} alt="Advisor"
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shrink-0" />
                <div>
                  <p className="font-bold text-sm text-gray-800">Let's Talk</p>
                  <p className="text-xs text-gray-500">Jetwing Travels Tour Advisor</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-[#e30079] flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 13 13" fill="#e30079">
                      <path d="M5.385 3.194L2.191 0 .585 1.6C.133 2.052-.059 2.668.016 3.432.326 6.62 5.737 12.324 9.128 12.324c.645 0 1.19-.204 1.602-.617L12.33 10.131 9.136 6.936l-1.626 1.606c-.124.124-.318.146-.452.052-.533-.378-1.114-.832-1.63-1.349-.669-.668-1.304-1.429-1.7-1.954-.112-.149-.1-.35.029-.478L5.385 3.194z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Contact Number</p>
                    <a href="tel:+94777265746" className="text-sm font-semibold text-[#e30079] no-underline">+94 77 726 5746</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-[#e30079] flex items-center justify-center shrink-0">
                    <svg width="12" height="9" viewBox="0 0 24 18" fill="none" stroke="#e30079" strokeWidth="2">
                      <rect x="1" y="1" width="22" height="16" rx="2"/><polyline points="1,1 12,10 23,1"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Email</p>
                    <a href="mailto:inquiries@jetwingtravels.com" className="text-xs font-semibold text-[#e30079] no-underline">inquiries@jetwingtravels.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ ITINERARY ════════════════════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 mt-12 mb-8">
        <h2 style={{ fontFamily: serif }} className="text-3xl md:text-4xl font-normal text-gray-900 mb-5">Itinerary</h2>
        <div>
          {ITINERARY.map(item => (
            <div key={item.day} className="border-b border-[#e8dfc0]">
              <div className="flex items-center justify-between py-4 md:py-5 cursor-pointer select-none"
                onClick={() => toggle(item.day)}>
                <div className="flex items-center gap-3 md:gap-4 flex-wrap flex-1 min-w-0">
                  <span style={{ fontFamily: serif }} className="text-3xl md:text-4xl font-normal text-gray-900 shrink-0">
                    Day {item.day}
                  </span>
                  <div className="w-px h-6 bg-[#e30079] shrink-0" />
                  <div className="flex items-center gap-1.5 flex-wrap text-xs md:text-sm font-semibold text-gray-700 min-w-0">
                    {item.route.map((r, i) => (
                      <span key={r} className="flex items-center gap-1.5">
                        {i > 0 && <span className="text-gray-300 font-normal">›</span>}
                        {r}
                      </span>
                    ))}
                    {item.duration && (
                      <span className="flex items-center gap-1 text-gray-400 font-normal text-xs ml-1">
                        <img src={VEHICLE_ICON} alt="" className="h-4 w-auto opacity-50" />
                        {item.duration}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-2xl text-gray-300 font-light ml-3 shrink-0">
                  {openDays[item.day] ? "−" : "+"}
                </span>
              </div>
              {openDays[item.day] && (
                <div className="pb-8">
                  <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed mb-5 whitespace-pre-line">
                    {item.desc}
                  </p>
                  {item.img && (
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="relative w-full md:w-[400px] lg:w-[470px] shrink-0">
                        <img src={item.img} alt={`Day ${item.day}`} className="w-full h-auto object-cover" />
                        {item.overnightLabel && (
                          <div className="absolute bottom-0 left-0 right-0 bg-white/95 px-4 py-3 mx-2 mb-2">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <JetwingDot />
                              <span className="text-xs text-gray-500">{item.overnightLabel}</span>
                            </div>
                            <p style={{ fontFamily: serif }} className="font-semibold text-gray-900 text-sm md:text-base">
                              {item.overnightHotel}
                            </p>
                          </div>
                        )}
                      </div>
                      {item.highlights.length > 0 && (
                        <div className="flex-1">
                          <h4 style={{ fontFamily: serif }} className="text-xl md:text-2xl font-normal text-gray-900 mb-4">Highlights</h4>
                          <div className="divide-y divide-gray-100">
                            {item.highlights.map(h => (
                              <div key={h} className="py-2.5 text-sm md:text-base text-gray-600 font-light">{h}</div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ══ FEATURED EXPERIENCE ══════════════════════════════════════════ */}
      <div className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <JetwingDot />
            <span className="text-xs tracking-[3px] text-[#e30079] font-bold uppercase">Unveiling Unparalleled Journeys</span>
          </div>
          <h2 style={{ fontFamily: serif }} className="text-3xl md:text-4xl font-normal text-gray-900 mb-1">Featured Experience</h2>
          <p style={{ fontFamily: serif }} className="text-lg md:text-xl text-gray-500 italic mb-8">Embrace Extraordinary Adventures</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 text-left">
            {[
              { img: imgFeat1, title: "Snorkelling at Pigeon Island",  desc: "This is snorkelling heaven. Explore a 200m long, 100m wide reef with over 300 species of fish, sea turtles and Blacktip Reef sharks." },
              { img: imgFeat2, title: "Koneswaram Temple",             desc: "A significant site in the Ramayana legend, this 'temple of a thousand pillars' sits on the sheer Swami Rock - also called Lovers Leap." },
              { img: imgFeat3, title: "Fort Lighthouse",               desc: "Within the Fort, overlooking the harbour, this is the first onshore lighthouse in the area and dates back to the mid 19th century." },
            ].map(f => (
              <div key={f.title} className="bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <img src={f.img} alt={f.title} className="w-full h-44 md:h-52 object-cover" />
                <div className="p-5">
                  <h4 style={{ fontFamily: serif }} className="text-lg md:text-xl font-normal text-gray-900 mb-2">{f.title}</h4>
                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-light">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ GALLERY ══════════════════════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 my-10">
        <div className="hidden md:grid gap-1" style={{ gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "215px 215px" }}>
          <div className="row-span-2 relative overflow-hidden group cursor-pointer">
            <img src={imgGal1} alt="Gallery"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1.5 text-xs flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
              See all photos
            </div>
          </div>
          {[imgGal2, imgGal3, imgGal4, imgGal5].map((img, i) => (
            <div key={i} className="overflow-hidden cursor-pointer group">
              <img src={img} alt={`Gallery ${i + 2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
        <div className="md:hidden grid grid-cols-2 gap-1">
          {[imgGal1, imgGal2, imgGal3, imgGal4].map((img, i) => (
            <div key={i} className={`overflow-hidden cursor-pointer ${i === 0 ? "col-span-2" : ""}`}>
              <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-40 object-cover" />
            </div>
          ))}
          <div className="col-span-2 text-center py-2">
            <span className="text-xs text-gray-400 cursor-pointer hover:text-[#e30079]">📷 See all photos</span>
          </div>
        </div>
      </div>

      {/* ══ TAILOR TITLE ════════════════════════════════════════════════ */}
      <div className="text-center py-8 md:py-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <JetwingDot />
          <span className="text-xs tracking-[3px] text-[#e30079] font-bold uppercase">Your Journey Starts Here</span>
        </div>
        <h2 style={{ fontFamily: serif }} className="text-2xl md:text-4xl font-normal text-gray-900 mb-1 px-4">
          Tailor Your Dream Sri Lankan Adventure
        </h2>
        <p style={{ fontFamily: serif }} className="text-lg md:text-xl text-gray-500 italic">Fill out your details</p>
      </div>

      {/* ══ ENQUIRE FORM ════════════════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 pb-20 flex flex-col lg:flex-row gap-8 lg:gap-10">
        <div className="flex-1 min-w-0">
          {submitted ? (
            <div className="text-center py-12">
              <p style={{ fontFamily: serif }} className="text-xl md:text-2xl text-[#8c8a01] mb-3">Enquiry Sent Successfully!</p>
              <p className="text-gray-500 text-sm">Thank you. Our travel specialist will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="bg-white border border-gray-200 p-4 md:p-6 mb-4">
                <h3 className="text-xs font-bold tracking-[2px] uppercase text-gray-600 border-b border-gray-100 pb-3 mb-4">Your Travel Plans</h3>
                <div className="mb-4">
                  <label className={labelCls}>Itinerary</label>
                  <input className={inputCls} readOnly value="Everlasting Summer in Lanka" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Start Date*</label>
                    <input className={inputCls} type="text" name="startDate" value={form.startDate} onChange={inp} placeholder="dd/mm/yyyy" />
                  </div>
                  <div>
                    <label className={labelCls}>End Date</label>
                    <input className={inputCls} type="text" name="endDate" value={form.endDate} onChange={inp} placeholder="dd/mm/yyyy" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 p-4 md:p-6">
                <h3 className="text-xs font-bold tracking-[2px] uppercase text-gray-600 border-b border-gray-100 pb-3 mb-4">Your Details</h3>
                <div className="bg-[#fefde8] border border-[#e8dfa0] rounded px-4 py-3 flex gap-3 mb-5 text-xs text-gray-600 leading-relaxed">
                  <span className="shrink-0">ℹ️</span>
                  You are just a step away from being connected with a local expert. Just fill in your contact details.
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className={labelCls}>Title*</label>
                    <select className={selectCls} name="title" value={form.title} onChange={inp} required>
                      <option value="">Select</option>
                      <option>Mr</option><option>Mrs</option><option>Miss</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>First Name</label>
                    <input className={inputCls} name="firstName" value={form.firstName} onChange={inp} />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name</label>
                    <input className={inputCls} name="lastName" value={form.lastName} onChange={inp} />
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className={labelCls}>Accommodation Type</label>
                    <select className={selectCls} name="accommodationType" value={form.accommodationType} onChange={inp}>
                      <option value="">Select</option>
                      <option>Luxury / High End</option>
                      <option>Five Star</option>
                      <option>Four to Five Star</option>
                      <option>Four Star &amp; Lower</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>No. Kids</label>
                    <input className={inputCls} type="number" min="0" name="kids" value={form.kids} onChange={inp} />
                  </div>
                  <div>
                    <label className={labelCls}>No. Infants</label>
                    <input className={inputCls} type="number" min="0" name="infants" value={form.infants} onChange={inp} />
                  </div>
                  <div>
                    <label className={labelCls}>No. Adults</label>
                    <input className={inputCls} type="number" min="0" name="adults" value={form.adults} onChange={inp} />
                  </div>
                </div>
                <div className="mb-4">
                  <label className={labelCls}>Budget?</label>
                  <select className={selectCls} name="budget" value={form.budget} onChange={inp}>
                    <option value="">Select</option>
                    <option>USD 300 - 800</option>
                    <option>USD 1000 - 2500</option>
                    <option>Above USD 5000</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className={labelCls}>Additional Info (Optional)</label>
                  <input className={inputCls} name="additionalInfo" value={form.additionalInfo} onChange={inp} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className={labelCls}>Email*</label>
                    <input className={inputCls} type="email" name="email" value={form.email} onChange={inp} required />
                  </div>
                  <div>
                    <label className={labelCls}>Contact No*</label>
                    <PhoneInput onChange={val => setForm(p => ({ ...p, contactNo: val }))} />
                  </div>
                  <div>
                    <label className={labelCls}>Country</label>
                    <select className={selectCls} name="country" value={form.country} onChange={inp}>
                      <option value="">Select</option>
                      {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  What else is important for the local Destination Expert to know? The more information you give, the better they can tailor the itinerary to your needs.
                </p>
                <div className="bg-[#fefde8] border border-[#e8dfa0] p-4 flex items-start gap-3 mb-5">
                  <button type="button"
                    className="bg-[#e30079] text-white px-3 py-2 text-xs font-bold flex items-center gap-1.5 shrink-0 border-none cursor-pointer whitespace-nowrap">
                    📹 Video chat
                  </button>
                  <label className="flex items-start gap-2 cursor-pointer text-xs text-gray-600 leading-relaxed">
                    <input type="checkbox" name="videoChat" checked={form.videoChat} onChange={inp} className="mt-0.5 accent-[#8c8a01] shrink-0" />
                    Arrange A Video Appointment. Talk To A Specialist About Your Travel Plans On A Video Call. With No Software To Download.
                  </label>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-500">
                    <input type="checkbox" name="privacy" checked={form.privacy} onChange={inp} className="accent-[#8c8a01]" />
                    <span>
                      <a href="/privacy-policy" className="text-[#e30079] no-underline">Privacy Policy</a>
                      {" / "}
                      <a href="/terms-conditions" className="text-[#e30079] no-underline">Terms And Conditions.</a>
                    </span>
                  </label>
                  <button type="button" onClick={goContact}
                    className="w-full sm:w-auto bg-[#8c8a01] hover:bg-[#737101] text-white px-6 md:px-8 py-3.5 text-xs font-bold tracking-[2px] uppercase flex items-center justify-center gap-3 transition-colors border-none cursor-pointer">
                    Send Enquiry <ArrowIcon />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Speak sidebar */}
        <div className="w-full lg:w-[300px] shrink-0">
          <div className="border border-gray-200 p-5">
            <h3 style={{ fontFamily: serif }} className="text-lg font-normal text-gray-900 mb-4 leading-snug">
              Speak to a <span>Travel Specialist</span>
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <img src={speakerImg} alt="Advisor" className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shrink-0" />
              <div>
                <p className="font-bold text-sm text-gray-800">Let's Talk</p>
                <p className="text-xs text-gray-500">Jetwing Travels Tour Advisor</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-[#e30079] flex items-center justify-center shrink-0">
                  <svg width="12" height="12" viewBox="0 0 13 13" fill="#e30079">
                    <path d="M5.385 3.194L2.191 0 .585 1.6C.133 2.052-.059 2.668.016 3.432.326 6.62 5.737 12.324 9.128 12.324c.645 0 1.19-.204 1.602-.617L12.33 10.131 9.136 6.936l-1.626 1.606c-.124.124-.318.146-.452.052-.533-.378-1.114-.832-1.63-1.349-.669-.668-1.304-1.429-1.7-1.954-.112-.149-.1-.35.029-.478L5.385 3.194z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Contact Number</p>
                  <a href="tel:+94777265746" className="text-sm font-semibold text-[#e30079] no-underline">+94 77 726 5746</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-[#e30079] flex items-center justify-center shrink-0">
                  <svg width="12" height="9" viewBox="0 0 24 18" fill="none" stroke="#e30079" strokeWidth="2">
                    <rect x="1" y="1" width="22" height="16" rx="2"/><polyline points="1,1 12,10 23,1"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Email</p>
                  <a href="mailto:inquiries@jetwingtravels.com" className="text-xs font-semibold text-[#e30079] no-underline">inquiries@jetwingtravels.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ WHATSAPP FAB ════════════════════════════════════════════════ */}
      <a href="https://wa.me/94777265746" target="_blank" rel="noreferrer"
        className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#1ebe5d] shadow-xl flex items-center justify-center transition-all hover:scale-110"
        aria-label="WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      <style>{`
        @keyframes scrollLine {
          0%   { top: -33%; opacity: 1; }
          100% { top: 120%; opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}