import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import headBanner     from "../assets/images/tours/courtyards-verandahs/headBanner-01-scaled-imh.jpg";
import imager02       from "../assets/images/tours/courtyards-verandahs/imagers-02.jpg";
import imager03       from "../assets/images/tours/courtyards-verandahs/imagers-03.jpg";
import imager04       from "../assets/images/tours/courtyards-verandahs/imagers-04.jpg";
import imager05       from "../assets/images/tours/courtyards-verandahs/imagers-05.jpg";
import imager07       from "../assets/images/tours/courtyards-verandahs/imagers-07.jpg";
import sigiriya       from "../assets/images/tours/courtyards-verandahs/sigiriya-01-1-scaled.jpg";
import colomboMuseum  from "../assets/images/tours/courtyards-verandahs/Colombo-National-Museum.jpg";
import demodaraBridge from "../assets/images/tours/courtyards-verandahs/Demodara-Bridge.jpg";
import speakerImg     from "../assets/images/tours/courtyards-verandahs/Speaker-80x80-2.jpg";
import day1Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-01.jpg";
import day2Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-02.jpg";
import day3Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-03.jpg";
import day4Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-04.jpg";
import day5Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-05.jpg";
import day6Img from "../assets/images/tours/courtyards-verandahs/Untitled-1-06.jpg";
import day7Img from "../assets/images/tours/courtyards-verandahs/Untitled-7.jpg";

const VEHICLE_ICON   = "https://jetwingtravels.com/wp-content/uploads/2023/05/Vehicle-60x60-2.png";
const BREAKFAST_ICON = "https://jetwingtravels.com/wp-content/uploads/2023/03/Breakfast-30x30-1.jpg";
const TRANSPORT_ICON = "https://jetwingtravels.com/wp-content/uploads/2023/05/vehicle-40x40-4.png";
const ROOM_ICON      = "https://jetwingtravels.com/wp-content/uploads/2023/03/Room-30x30-1.jpg";
const ACTIVITY_ICON  = "https://jetwingtravels.com/wp-content/uploads/2023/05/ACtivity-40x40-1.png";

// ── Phone countries ───────────────────────────────────────────────────────────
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
  {code:"AF",name:"Afghanistan",          dial:"+93",  flag:"🇦🇫"},
  {code:"AT",name:"Austria",              dial:"+43",  flag:"🇦🇹"},
  {code:"BH",name:"Bahrain",              dial:"+973", flag:"🇧🇭"},
  {code:"BD",name:"Bangladesh",           dial:"+880", flag:"🇧🇩"},
  {code:"BE",name:"Belgium",              dial:"+32",  flag:"🇧🇪"},
  {code:"BT",name:"Bhutan",               dial:"+975", flag:"🇧🇹"},
  {code:"BR",name:"Brazil",               dial:"+55",  flag:"🇧🇷"},
  {code:"CZ",name:"Czech Republic",       dial:"+420", flag:"🇨🇿"},
  {code:"DK",name:"Denmark",              dial:"+45",  flag:"🇩🇰"},
  {code:"EG",name:"Egypt",                dial:"+20",  flag:"🇪🇬"},
  {code:"FI",name:"Finland",              dial:"+358", flag:"🇫🇮"},
  {code:"GH",name:"Ghana",                dial:"+233", flag:"🇬🇭"},
  {code:"GR",name:"Greece",               dial:"+30",  flag:"🇬🇷"},
  {code:"HU",name:"Hungary",              dial:"+36",  flag:"🇭🇺"},
  {code:"ID",name:"Indonesia",            dial:"+62",  flag:"🇮🇩"},
  {code:"IR",name:"Iran",                 dial:"+98",  flag:"🇮🇷"},
  {code:"IE",name:"Ireland",              dial:"+353", flag:"🇮🇪"},
  {code:"IL",name:"Israel",               dial:"+972", flag:"🇮🇱"},
  {code:"IT",name:"Italy",                dial:"+39",  flag:"🇮🇹"},
  {code:"JO",name:"Jordan",               dial:"+962", flag:"🇯🇴"},
  {code:"KE",name:"Kenya",                dial:"+254", flag:"🇰🇪"},
  {code:"KW",name:"Kuwait",               dial:"+965", flag:"🇰🇼"},
  {code:"MY",name:"Malaysia",             dial:"+60",  flag:"🇲🇾"},
  {code:"MX",name:"Mexico",               dial:"+52",  flag:"🇲🇽"},
  {code:"NL",name:"Netherlands",          dial:"+31",  flag:"🇳🇱"},
  {code:"NZ",name:"New Zealand",          dial:"+64",  flag:"🇳🇿"},
  {code:"NG",name:"Nigeria",              dial:"+234", flag:"🇳🇬"},
  {code:"NO",name:"Norway",               dial:"+47",  flag:"🇳🇴"},
  {code:"OM",name:"Oman",                 dial:"+968", flag:"🇴🇲"},
  {code:"PK",name:"Pakistan",             dial:"+92",  flag:"🇵🇰"},
  {code:"PH",name:"Philippines",          dial:"+63",  flag:"🇵🇭"},
  {code:"PL",name:"Poland",               dial:"+48",  flag:"🇵🇱"},
  {code:"PT",name:"Portugal",             dial:"+351", flag:"🇵🇹"},
  {code:"QA",name:"Qatar",                dial:"+974", flag:"🇶🇦"},
  {code:"RU",name:"Russia",               dial:"+7",   flag:"🇷🇺"},
  {code:"ZA",name:"South Africa",         dial:"+27",  flag:"🇿🇦"},
  {code:"KR",name:"South Korea",          dial:"+82",  flag:"🇰🇷"},
  {code:"ES",name:"Spain",                dial:"+34",  flag:"🇪🇸"},
  {code:"SE",name:"Sweden",               dial:"+46",  flag:"🇸🇪"},
  {code:"CH",name:"Switzerland",          dial:"+41",  flag:"🇨🇭"},
  {code:"TW",name:"Taiwan",               dial:"+886", flag:"🇹🇼"},
  {code:"TH",name:"Thailand",             dial:"+66",  flag:"🇹🇭"},
  {code:"TR",name:"Turkey",               dial:"+90",  flag:"🇹🇷"},
  {code:"VN",name:"Vietnam",              dial:"+84",  flag:"🇻🇳"},
];

function PhoneInput({ onChange }) {
  const [sel, setSel]       = useState(PHONE_COUNTRIES[0]);
  const [open, setOpen]     = useState(false);
  const [search, setSearch] = useState("");
  const [num, setNum]       = useState("");
  const ref = useRef(null);
  const filtered = PHONE_COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search)
  );
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setSearch(""); } };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const pick  = c => { setSel(c); setOpen(false); setSearch(""); onChange?.(c.dial + " " + num); };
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
            <input autoFocus value={search} onChange={e => setSearch(e.target.value)}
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

const JetwingDot = () => (
  <svg width="14" height="12" viewBox="0 0 15 13" className="inline-block shrink-0">
    <path fillRule="evenodd" clipRule="evenodd" d="M13.0166 4.527C14.7258 7.267 14.463 10.399 12.491 11.312C10.519 12.226 7.626 10.79 6.048 8.05C4.339 5.31 4.602 2.178 6.574 1.265C8.415 0.351 11.439 1.787 13.017 4.527Z" fill="#FCB900"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M6.837 5.44C10.65 5.832 13.674 7.659 13.674 9.616C13.674 11.573 10.518 13.009 6.837 12.748C3.024 12.356 0 10.529 0 8.572C0 6.615 3.024 5.179 6.837 5.44Z" fill="#E30079"/>
  </svg>
);

const serif = "'Playfair Display',Georgia,serif";

const ITINERARY = [
  { day:1, route:["Airport","Negombo"], duration:"25 minutes", img:day1Img,
    overnightLabel:"Overnight stay at Negombo", overnightHotel:"Jetwing Beach",
    desc:"At the airport you will be greeted by our Jetwing Representative and your chauffeur guide who will take you to the beach resort town of Negombo. Rest and recoup from any jet lag.\n\nNegombo is a buzzing hub of contrasts and cultures. If you feel like exploring, your chauffeur guide will show you around some of the most interesting sights and landmarks and perhaps take a boat ride along the Dutch canal. Or, you can relax on the most famous golden sands of Negombo beach.",
    highlights:["Enjoy a city tour of Negombo"] },
  { day:2, route:["Negombo","Anuradhapura","Kandalama"], duration:"4 and half hours", img:day2Img,
    overnightLabel:"Overnight stay in Kandalama", overnightHotel:"Heritance Kandalama",
    desc:"Pay an early morning visit to a 'lellama' - Negombo's bustling fish market. Watch the fishermen bring in their night's catch for sale.\n\nLeave the coast and head inland. Break your journey at Anuradhapura - the first capital of ancient Ceylon, reigning for over a thousand years. Take a walking tour with your chauffeur guide visiting the Sacred Sri Maha Bodhi, Ruwanweli seya and Mihintale.\n\nLater, arrive at Bawa's iconic landmark, Heritance Kandalama. A tranquil haven built into the rockface and surrounded by jungle, blending in perfectly.",
    highlights:["'Lellama' Fish Market","Anuradhapura Sacred City"] },
  { day:3, route:["Kandalama","Sigiriya","Polonnaruwa","Kandalama"], duration:"3 and half hours", img:day3Img,
    overnightLabel:"Overnight stay in Kandalama", overnightHotel:"Heritance Kandalama",
    desc:"Early morning, climb the amazing Sigiriya rock fortress - a World Heritage Site. This 5th Century marvel is an architectural masterpiece carved from a massive rock.\n\nIn the afternoon, learn about the better kept ruins of ancient Ceylon at the UNESCO World Heritage City of Polonnaruwa - the medieval capital of ancient Lanka from the 11th to 13th century A.D. Take a walking tour of the ruins and be awed by their lasting grandeur.",
    highlights:["Sigiriya Rock Fortress","Polonnaruwa Heritage City"] },
  { day:4, route:["Dambulla","Matale","Kandy"], duration:"3 hours", img:day4Img,
    overnightLabel:"Overnight stay in Kandy", overnightHotel:"Jetwing Kandy Gallery",
    desc:"En route to Kandy, visit the Matale Heritage Centre to see the designs of Mrs. Ena de Silva - a close friend and collaborator of Geoffrey Bawa.\n\nArrive in Kandy - eminent centre of Buddhism and the last stronghold of the Sinhalese kingdom. Pay homage to the Temple of the Tooth Relic, which houses Sri Lanka's most sacred relic - a tooth of the Lord Buddha.",
    highlights:["Matale Heritage Centre","Temple of the Tooth"] },
  { day:5, route:["Kandy","Bandarawela","Ella"], duration:"4 and half hours", img:day5Img,
    overnightLabel:"Overnight stay in Ella", overnightHotel:"98 Acres Resort and Spa",
    desc:"Enjoy a scenic drive to the hills of Bandarawela through lush tea plantations. Drop by the Chapel of the Good Shepherd's Convent - designed by Geoffrey Bawa and Ulrik Plesner.\n\nContinue to Ella - a small but popular town nestled high in the mountains. Stop to admire the cascading Ravana Ella waterfall and the iconic Demodara Nine Arch Bridge.",
    highlights:["Demodara Nine Arch Bridge","Ravana Falls"] },
  { day:6, route:["Ella","Galle"], duration:"5 and half hours", img:day6Img,
    overnightLabel:"Overnight stay in Galle", overnightHotel:"Jetwing Lighthouse",
    desc:"On the way to Galle, visit two lesser known Bawa creations: the Ruhunu University Campus and the Matara Post Office.\n\nContinue to Galle - Sri Lanka's oldest living city dotted with historic sites. Overnight stay at Jetwing Lighthouse - Bawa's architectural masterpiece.",
    highlights:["Ruhuna University","Matara Post Office","Galle Fort"] },
  { day:7, route:["Galle","Colombo"], duration:"2 and half hours", img:day7Img,
    overnightLabel:"Overnight stay in Colombo", overnightHotel:"Galle Face Hotel",
    desc:"On your way to Colombo, take a break for an alfresco lunch at the Lunuganga Estate - Bawa's country home.\n\nExplore Colombo with your chauffeur guide. Visit Bawa's residence at No. 11 for a tour and continue the evening with dinner at his former office - the Gallery Cafe.",
    highlights:["Lunuganga","Bawa House","Paradise Road Gallery"] },
  { day:8, route:["Colombo","Airport"], duration:"1 hour", img:null,
    overnightLabel:"", overnightHotel:"",
    desc:"As all good things must come to an end, we bid you farewell as our chauffeur guide takes you to the Airport to meet your departure flight home.",
    highlights:[] },
];

const COUNTRIES = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Cambodia","Cameroon","Canada","Cape Verde","Chile","China","Colombia","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic","Denmark","Egypt","El Salvador","Estonia","Ethiopia","Fiji","Finland","France","Georgia","Germany","Ghana","Greece","Guatemala","Guinea","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Korea","Kuwait","Latvia","Lebanon","Libya","Lithuania","Luxembourg","Malaysia","Maldives","Mali","Malta","Mauritius","Mexico","Moldova","Monaco","Mongolia","Morocco","Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand","Nigeria","Norway","Oman","Pakistan","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russian Federation","Rwanda","Saudi Arabia","Senegal","Serbia","Singapore","Slovakia","Slovenia","South Africa","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Taiwan","Tanzania","Thailand","Trinidad and Tobago","Tunisia","Turkey","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

const inputCls  = "w-full border-0 border-b-2 border-black/20 bg-transparent outline-none py-2 text-sm focus:border-[#adab3f] transition-colors";
const labelCls  = "block text-xs text-gray-500 mb-1";
const selectCls = `${inputCls} cursor-pointer appearance-none`;

// ═════════════════════════════════════════════════════════════════════════════
export default function CourtyardsVerandahs() {
  const navigate = useNavigate();
  const [openDays, setOpenDays] = useState({});
  const [form, setForm] = useState({
    startDate:"", endDate:"", title:"", firstName:"", lastName:"",
    accommodationType:"", kids:"", infants:"", adults:"", budget:"",
    additionalInfo:"", email:"", contactNo:"", country:"",
    videoChat:false, privacy:false,
  });
  const [submitted, setSubmitted] = useState(false);

  const toggle = d => setOpenDays(p => ({...p, [d]: !p[d]}));
  const inp = e => {
    const {name, value, type, checked} = e.target;
    setForm(p => ({...p, [name]: type === "checkbox" ? checked : value}));
  };
  const submit = e => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); };
  const goContact = () => navigate("/contact-us");

  return (
    <div className="bg-white text-gray-900">

      {/* ══ HERO — full screen, Header floats on top ══════════════════════ */}
      <div className="relative h-screen min-h-[500px] overflow-hidden">
        <img src={headBanner} alt="Courtyards & Verandahs"
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
        {/* Scroll indicator */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 text-white opacity-60 z-10 hidden md:flex">
          <div className="w-px h-16 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 w-full h-1/3 bg-white"
              style={{animation:"scrollLine 2s ease-in-out infinite"}} />
          </div>
          <span className="text-[9px] font-bold tracking-[4px]"
            style={{writingMode:"vertical-lr"}}>SCROLL</span>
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
          <span className="hidden sm:inline">Courtyards &amp; Verandahs – Geoffrey Bawa Architecture Tour</span>
          <span className="sm:hidden">Courtyards &amp; Verandahs</span>
        </nav>
      </div>

      <div className="h-8 md:h-12" />

      {/* ══ MAIN: CONTENT + SIDEBAR ═══════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 flex flex-col lg:flex-row gap-10 lg:gap-12">

        {/* ── LEFT CONTENT ── */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <JetwingDot />
            <span className="text-xs text-[#e30079] font-bold tracking-widest uppercase">Authentic Ceylon</span>
          </div>

          <h1 style={{fontFamily:serif}}
            className="text-2xl sm:text-3xl md:text-4xl font-normal text-gray-900 leading-snug mb-5">
            Courtyards &amp; Verandahs – Geoffrey Bawa Architecture Tour in Sri Lanka
          </h1>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 font-light">
            Sri Lanka's most renowned architect Geoffrey Bawa redefined and influenced South-East Asian architecture. This tour is dedicated to his creative genius and you will visit and stay at places he conceptualised or inspired.
          </p>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-7 font-light">
            Begin your journey with two nights in the cultural triangle at one of Bawa's iconic hotels, then travel far south for a night up in the mountains of Ella before arriving for a night on the coast of Galle at one of the most iconic of Bawa's creations.
          </p>

          <h3 style={{fontFamily:serif}} className="text-lg md:text-xl font-normal mb-3">
            Why You'll Love this Geoffrey Bawa Tour Package
          </h3>
          <ul className="space-y-2 mb-7 list-none p-0 m-0">
            {["Embark on a journey through the heart of Sri Lanka, exploring charming courtyards and verandahs that resonate with the island's rich history.",
              "Indulge in breathtaking landscapes and serene retreats. From lush tea plantations to historic estates, each moment promises awe-inspiring beauty.",
              "Experience the warmth of personalized hospitality at every stop. Connect with Sri Lanka's people on a personal level.",
              "Delight your taste buds with a gastronomic journey of traditional Sri Lankan delicacies and gourmet experiences.",
            ].map((t,i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base text-gray-600 font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1.5 shrink-0" />{t}
              </li>
            ))}
          </ul>

          <h3 style={{fontFamily:serif}} className="text-lg md:text-xl font-normal mb-3">
            Is This Trip Right For You?
          </h3>
          <ul className="space-y-2 mb-8 list-none p-0 m-0">
            {["If you crave an authentic cultural experience, this trip is tailored for you.",
              "Ideal for those seeking a balance between exploration and relaxation.",
              "If capturing moments is your passion, this itinerary unfolds a photographer's dream.",
              "If your travel style involves staying in distinctive accommodations, from historic mansions to boutique hotels.",
            ].map((t,i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base text-gray-600 font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1.5 shrink-0" />{t}
              </li>
            ))}
          </ul>

          {/* INCLUSIONS */}
          <h2 style={{fontFamily:serif}} className="text-xl md:text-2xl font-normal mb-4">Inclusions</h2>
          <div className="divide-y divide-gray-100">
            {[
              {icon:BREAKFAST_ICON, title:"Meals",         desc:"Tailored to Your Preference"},
              {icon:TRANSPORT_ICON, title:"Transport",     desc:"Private Air-Conditioned Vehicle for Transfers and Sightseeing"},
              {icon:ROOM_ICON,      title:"Accommodation", desc:"Hotel (7 nights)"},
            ].map(inc => (
              <div key={inc.title} className="flex gap-3 items-start py-4">
                <img src={inc.icon} alt={inc.title} className="w-9 h-9 object-contain opacity-70 mt-0.5 shrink-0"/>
                <div>
                  <p className="font-semibold text-sm text-gray-800 mb-0.5">{inc.title}</p>
                  <p className="text-xs text-gray-500 font-light">{inc.desc}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-3 items-start py-4">
              <img src={ACTIVITY_ICON} alt="Activities" className="w-9 h-9 object-contain opacity-70 mt-0.5 shrink-0"/>
              <div>
                <p className="font-semibold text-sm text-gray-800 mb-2">Included Activities</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 list-none p-0 m-0">
                  {["Negombo City Tour","Visit to Fish Market","Sacred city of Anuradhapura","Heritance Kandalama","Sigiriya Rock Fortress","Ancient City of Polonnaruwa","Matale Heritage Centre","Temple of the Tooth Relic","Chapel of the Good Shepherds Convent","Demodara Nine Arch Bridge","Rawana Falls","Ruhuna University","Matara Post Office","Dutch Fort of Galle","Lunuganga Country House","City Tour of Colombo"].map(a => (
                    <li key={a} className="flex gap-2 text-xs text-gray-600 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#adab3f] mt-1 shrink-0"/>{a}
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
            {/* Map */}
            <div className="border border-gray-200 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m76!1m12!1m3!1d2026871.8462232894!2d79.20144231251012!3d7.156713010400686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m61!3e0!4m5!1s0x3ae2ee9c6bb2f73b%3A0xa51626e908186f3e!2sNegombo!3m2!1d7.2007968!2d79.8736754!4m5!1s0x3afcf4f99360e159%3A0xc111fe9ebc6dcf0e!2sAnuradhapura!3m2!1d8.311351799999999!2d80.4036508!4m5!1s0x3afca5c69de26831%3A0x11e9b8e7c0613825!2sKandalama!3m2!1d7.8884985!2d80.7103532!4m5!1s0x3afca0dfa73179d1%3A0x1e04c1150cff0edf!2sSigiriya!3m2!1d7.954108499999999!2d80.75469799999999!4m5!1s0x3afb44ba3b16ce27%3A0xc34997a2b3032b7c!2sPolonnaruwa!3m2!1d7.9403384!2d81.0187984!4m5!1s0x3ae344d7d465445d%3A0xd6f70562e8850dbc!2sMatale!3m2!1d7.467465!2d80.6234161!4m5!1s0x3ae366266498acd3%3A0x411a3818a1e03c35!2sKandy!3m2!1d7.2905714999999995!2d80.6337262!4m5!1s0x3ae465955bc09a25%3A0xbdfadcdadec487fb!2sElla!3m2!1d6.8666988!2d81.046553!4m5!1s0x3ae173bb6932fce3%3A0x4a35b903f9c64c03!2sGalle!3m2!1d6.032894799999999!2d80.2167912!4m5!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!3m2!1d6.9270786!2d79.861243!5e0!3m2!1sen!2slk!4v1702890200882!5m2!1sen!2slk"
                width="100%" height="260" style={{border:0}} allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Route Map"/>
            </div>

            {/* ENQUIRE NOW */}
            <button onClick={goContact}
              className="w-full bg-[#8c8a01] hover:bg-[#737101] text-white py-4 flex items-center justify-center gap-3 transition-colors cursor-pointer border-none">
              <span className="text-xs font-bold tracking-[3px] uppercase">ENQUIRE NOW</span>
              <svg width="9" height="9" viewBox="0 0 17.804 17.804" fill="white">
                <path d="M2.067.043C2.21-.028 2.372-.008 2.493.085l13.312 8.503c.094.078.154.191.154.313 0 .12-.061.237-.154.314L2.492 17.717c-.07.057-.162.087-.25.087l-.176-.04c-.136-.065-.222-.207-.222-.361V.402C1.844.25 1.93.107 2.067.043z"/>
              </svg>
            </button>

            {/* Speak to specialist */}
            <div className="border border-gray-200 p-5">
              <h3 style={{fontFamily:serif}} className="text-lg font-normal text-gray-900 mb-4 leading-snug">
                Speak to a <span>Travel Specialist</span>
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <img src={speakerImg} alt="Advisor"
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shrink-0"/>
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
        <h2 style={{fontFamily:serif}} className="text-3xl md:text-4xl font-normal text-gray-900 mb-5">Itinerary</h2>
        <div>
          {ITINERARY.map(item => (
            <div key={item.day} className="border-b border-[#e8dfc0]">
              {/* Header */}
              <div className="flex items-center justify-between py-4 md:py-5 cursor-pointer select-none"
                onClick={() => toggle(item.day)}>
                <div className="flex items-center gap-3 md:gap-4 flex-wrap flex-1 min-w-0">
                  <span style={{fontFamily:serif}}
                    className="text-3xl md:text-4xl font-normal text-gray-900 shrink-0">
                    Day {item.day}
                  </span>
                  <div className="w-px h-6 bg-[#e30079] shrink-0" />
                  <div className="flex items-center gap-1.5 flex-wrap text-xs md:text-sm font-semibold text-gray-700 min-w-0">
                    {item.route.map((r,i) => (
                      <span key={r} className="flex items-center gap-1.5">
                        {i > 0 && <span className="text-gray-300">›</span>}
                        {r}
                      </span>
                    ))}
                    <span className="flex items-center gap-1 text-gray-400 font-normal text-xs ml-1">
                      <img src={VEHICLE_ICON} alt="" className="h-4 w-auto opacity-50"/>
                      {item.duration}
                    </span>
                  </div>
                </div>
                <span className="text-2xl text-gray-300 font-light ml-3 shrink-0">
                  {openDays[item.day] ? "−" : "+"}
                </span>
              </div>

              {/* Expanded */}
              {openDays[item.day] && (
                <div className="pb-8">
                  <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed mb-5 whitespace-pre-line">
                    {item.desc}
                  </p>
                  {item.img && (
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="relative w-full md:w-[400px] lg:w-[470px] shrink-0">
                        <img src={item.img} alt={`Day ${item.day}`} className="w-full h-auto object-cover"/>
                        {item.overnightLabel && (
                          <div className="absolute bottom-0 left-0 right-0 bg-white/95 px-4 py-3 mx-2 mb-2">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <JetwingDot />
                              <span className="text-xs text-gray-500">{item.overnightLabel}</span>
                            </div>
                            <p style={{fontFamily:serif}} className="font-semibold text-gray-900 text-sm md:text-base">{item.overnightHotel}</p>
                          </div>
                        )}
                      </div>
                      {item.highlights.length > 0 && (
                        <div className="flex-1">
                          <h4 style={{fontFamily:serif}} className="text-xl md:text-2xl font-normal text-gray-900 mb-4">Highlights</h4>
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
          <h2 style={{fontFamily:serif}} className="text-3xl md:text-4xl font-normal text-gray-900 mb-1">Featured Experience</h2>
          <p style={{fontFamily:serif}} className="text-lg md:text-xl text-gray-500 italic mb-8">Embrace Extraordinary Adventures</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 text-left">
            {[
              {img:sigiriya,       title:"Sigiriya Rock",           desc:"Climb up to admire the frescoes on the rock face. Then reach the summit where 360 degree views, and timeless ruins await you."},
              {img:colomboMuseum,  title:"Colombo National Museum", desc:"A beautiful colonial building surrounded by vast grounds, a collection of relics, artefacts and historical paraphernalia are housed here."},
              {img:demodaraBridge, title:"Demodara Bridge",         desc:"A colonial engineering marvel that's 24m tall and spans 91 m, the insta-famous Nine Arch Bridge sits on the Demodara loop."},
            ].map(f => (
              <div key={f.title} className="bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <img src={f.img} alt={f.title} className="w-full h-44 md:h-52 object-cover"/>
                <div className="p-5">
                  <h4 style={{fontFamily:serif}} className="text-lg md:text-xl font-normal text-gray-900 mb-2">{f.title}</h4>
                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed font-light">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ GALLERY ══════════════════════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 my-10">
        {/* Desktop gallery grid */}
        <div className="hidden md:grid gap-1" style={{gridTemplateColumns:"2fr 1fr 1fr", gridTemplateRows:"215px 215px"}}>
          <div className="row-span-2 relative overflow-hidden group cursor-pointer">
            <img src={imager07} alt="Gallery"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
            <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1.5 text-xs flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
              See all photos
            </div>
          </div>
          {[imager02,imager03,imager04,imager05].map((img,i) => (
            <div key={i} className="overflow-hidden cursor-pointer group">
              <img src={img} alt={`Gallery ${i+2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
            </div>
          ))}
        </div>
        {/* Mobile gallery - simple grid */}
        <div className="md:hidden grid grid-cols-2 gap-1">
          {[imager07, imager02, imager03, imager04].map((img,i) => (
            <div key={i} className={`overflow-hidden cursor-pointer ${i===0 ? "col-span-2" : ""}`}>
              <img src={img} alt={`Gallery ${i+1}`} className="w-full h-40 object-cover"/>
            </div>
          ))}
          <div className="col-span-2 text-center py-2">
            <span className="text-xs text-gray-500 cursor-pointer hover:text-[#e30079]">📷 See all photos</span>
          </div>
        </div>
      </div>

      {/* ══ TAILOR TITLE ════════════════════════════════════════════════ */}
      <div className="text-center py-8 md:py-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <JetwingDot />
          <span className="text-xs tracking-[3px] text-[#e30079] font-bold uppercase">Your Journey Starts Here</span>
        </div>
        <h2 style={{fontFamily:serif}} className="text-2xl md:text-4xl font-normal text-gray-900 mb-1 px-4">
          Tailor Your Dream Sri Lankan Adventure
        </h2>
        <p style={{fontFamily:serif}} className="text-lg md:text-xl text-gray-500 italic">Fill out your details</p>
      </div>

      {/* ══ ENQUIRE FORM ════════════════════════════════════════════════ */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-10 pb-20 flex flex-col lg:flex-row gap-8 lg:gap-10">

        <div className="flex-1 min-w-0">
          {submitted ? (
            <div className="text-center py-12">
              <p style={{fontFamily:serif}} className="text-xl md:text-2xl text-[#8c8a01] mb-3">Enquiry Sent Successfully!</p>
              <p className="text-gray-500 text-sm">Thank you. Our travel specialist will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              {/* Travel Plans */}
              <div className="bg-white border border-gray-200 p-4 md:p-6 mb-4">
                <h3 className="text-xs font-bold tracking-[2px] uppercase text-gray-600 border-b border-gray-100 pb-3 mb-4">
                  Your Travel Plans
                </h3>
                <div className="mb-4">
                  <label className={labelCls}>Itinerary</label>
                  <input className={inputCls} readOnly
                    value="Courtyards & Verandahs – Geoffrey Bawa Architecture Tour in Sri Lanka"/>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Start Date*</label>
                    <input className={inputCls} type="text" name="startDate"
                      value={form.startDate} onChange={inp} placeholder="dd/mm/yyyy"/>
                  </div>
                  <div>
                    <label className={labelCls}>End Date</label>
                    <input className={inputCls} type="text" name="endDate"
                      value={form.endDate} onChange={inp} placeholder="dd/mm/yyyy"/>
                  </div>
                </div>
              </div>

              {/* Your Details */}
              <div className="bg-white border border-gray-200 p-4 md:p-6">
                <h3 className="text-xs font-bold tracking-[2px] uppercase text-gray-600 border-b border-gray-100 pb-3 mb-4">
                  Your Details
                </h3>
                <div className="bg-[#fefde8] border border-[#e8dfa0] rounded px-4 py-3 flex gap-3 mb-5 text-xs text-gray-600 leading-relaxed">
                  <span className="shrink-0">ℹ️</span>
                  You are just a step away from being connected with a local expert. Just fill in your contact details.
                </div>

                {/* Title / First / Last */}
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
                    <input className={inputCls} name="firstName" value={form.firstName} onChange={inp}/>
                  </div>
                  <div>
                    <label className={labelCls}>Last Name</label>
                    <input className={inputCls} name="lastName" value={form.lastName} onChange={inp}/>
                  </div>
                </div>

                {/* Acc / Kids / Infants / Adults */}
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
                    <input className={inputCls} type="number" min="0" name="kids" value={form.kids} onChange={inp}/>
                  </div>
                  <div>
                    <label className={labelCls}>No. Infants</label>
                    <input className={inputCls} type="number" min="0" name="infants" value={form.infants} onChange={inp}/>
                  </div>
                  <div>
                    <label className={labelCls}>No. Adults</label>
                    <input className={inputCls} type="number" min="0" name="adults" value={form.adults} onChange={inp}/>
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
                  <input className={inputCls} name="additionalInfo" value={form.additionalInfo} onChange={inp}/>
                </div>

                {/* Email / Phone / Country */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className={labelCls}>Email*</label>
                    <input className={inputCls} type="email" name="email" value={form.email} onChange={inp} required/>
                  </div>
                  <div>
                    <label className={labelCls}>Contact No*</label>
                    <PhoneInput onChange={val => setForm(p => ({...p, contactNo:val}))}/>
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

                {/* Video chat */}
                <div className="bg-[#fefde8] border border-[#e8dfa0] p-4 flex items-start gap-3 mb-5">
                  <button type="button"
                    className="bg-[#e30079] text-white px-3 py-2 text-xs font-bold flex items-center gap-1.5 shrink-0 border-none cursor-pointer whitespace-nowrap">
                    📹 Video chat
                  </button>
                  <label className="flex items-start gap-2 cursor-pointer text-xs text-gray-600 leading-relaxed">
                    <input type="checkbox" name="videoChat" checked={form.videoChat} onChange={inp}
                      className="mt-0.5 accent-[#8c8a01] shrink-0"/>
                    Arrange A Video Appointment. Talk To A Specialist About Your Travel Plans On A Video Call. With No Software To Download.
                  </label>
                </div>

                {/* Privacy + Send Enquiry */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-500">
                    <input type="checkbox" name="privacy" checked={form.privacy} onChange={inp}
                      className="accent-[#8c8a01]"/>
                    <span>
                      <a href="#" className="text-[#e30079] no-underline" onClick={e=>e.preventDefault()}>Privacy Policy</a>
                      {" / "}
                      <a href="#" className="text-[#e30079] no-underline" onClick={e=>e.preventDefault()}>Terms And Conditions.</a>
                    </span>
                  </label>
                  {/* ══ SEND ENQUIRY → navigate to /contact-us ══ */}
                  <button type="button" onClick={goContact}
                    className="w-full sm:w-auto bg-[#8c8a01] hover:bg-[#737101] text-white px-6 md:px-8 py-3.5 text-xs font-bold tracking-[2px] uppercase flex items-center justify-center gap-3 transition-colors border-none cursor-pointer">
                    Send Enquiry
                    <svg width="9" height="9" viewBox="0 0 17.804 17.804" fill="white">
                      <path d="M2.067.043C2.21-.028 2.372-.008 2.493.085l13.312 8.503c.094.078.154.191.154.313 0 .12-.061.237-.154.314L2.492 17.717c-.07.057-.162.087-.25.087l-.176-.04c-.136-.065-.222-.207-.222-.361V.402C1.844.25 1.93.107 2.067.043z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Speak sidebar */}
        <div className="w-full lg:w-[300px] shrink-0">
          <div className="border border-gray-200 p-5">
            <h3 style={{fontFamily:serif}} className="text-lg font-normal text-gray-900 mb-4 leading-snug">
              Speak to a <span>Travel Specialist</span>
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <img src={speakerImg} alt="Advisor"
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shrink-0"/>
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
          0%   { top:-33%; opacity:1; }
          100% { top:120%; opacity:0.3; }
        }
      `}</style>
    </div>
  );
}