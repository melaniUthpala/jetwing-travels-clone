import { useState, useRef, useEffect } from "react";
import heroImg from "../assets/images/contac/Contact-us-hero.jpg";

// ─── Phone countries data ─────────────────────────────────────────────────────
const PHONE_COUNTRIES = [
  { code: "US", name: "United States",        dial: "+1",    flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom",        dial: "+44",   flag: "🇬🇧" },
  { code: "AF", name: "Afghanistan",           dial: "+93",   flag: "🇦🇫" },
  { code: "AL", name: "Albania",               dial: "+355",  flag: "🇦🇱" },
  { code: "DZ", name: "Algeria",               dial: "+213",  flag: "🇩🇿" },
  { code: "AD", name: "Andorra",               dial: "+376",  flag: "🇦🇩" },
  { code: "AO", name: "Angola",                dial: "+244",  flag: "🇦🇴" },
  { code: "AG", name: "Antigua & Barbuda",     dial: "+1268", flag: "🇦🇬" },
  { code: "AR", name: "Argentina",             dial: "+54",   flag: "🇦🇷" },
  { code: "AM", name: "Armenia",               dial: "+374",  flag: "🇦🇲" },
  { code: "AU", name: "Australia",             dial: "+61",   flag: "🇦🇺" },
  { code: "AT", name: "Austria",               dial: "+43",   flag: "🇦🇹" },
  { code: "AZ", name: "Azerbaijan",            dial: "+994",  flag: "🇦🇿" },
  { code: "BS", name: "Bahamas",               dial: "+1242", flag: "🇧🇸" },
  { code: "BH", name: "Bahrain",               dial: "+973",  flag: "🇧🇭" },
  { code: "BD", name: "Bangladesh",            dial: "+880",  flag: "🇧🇩" },
  { code: "BB", name: "Barbados",              dial: "+1246", flag: "🇧🇧" },
  { code: "BY", name: "Belarus",               dial: "+375",  flag: "🇧🇾" },
  { code: "BE", name: "Belgium",               dial: "+32",   flag: "🇧🇪" },
  { code: "BZ", name: "Belize",                dial: "+501",  flag: "🇧🇿" },
  { code: "BJ", name: "Benin",                 dial: "+229",  flag: "🇧🇯" },
  { code: "BT", name: "Bhutan",                dial: "+975",  flag: "🇧🇹" },
  { code: "BO", name: "Bolivia",               dial: "+591",  flag: "🇧🇴" },
  { code: "BA", name: "Bosnia & Herzegovina",  dial: "+387",  flag: "🇧🇦" },
  { code: "BW", name: "Botswana",              dial: "+267",  flag: "🇧🇼" },
  { code: "BR", name: "Brazil",                dial: "+55",   flag: "🇧🇷" },
  { code: "BN", name: "Brunei",                dial: "+673",  flag: "🇧🇳" },
  { code: "BG", name: "Bulgaria",              dial: "+359",  flag: "🇧🇬" },
  { code: "BF", name: "Burkina Faso",          dial: "+226",  flag: "🇧🇫" },
  { code: "BI", name: "Burundi",               dial: "+257",  flag: "🇧🇮" },
  { code: "KH", name: "Cambodia",              dial: "+855",  flag: "🇰🇭" },
  { code: "CM", name: "Cameroon",              dial: "+237",  flag: "🇨🇲" },
  { code: "CA", name: "Canada",                dial: "+1",    flag: "🇨🇦" },
  { code: "CV", name: "Cape Verde",            dial: "+238",  flag: "🇨🇻" },
  { code: "CF", name: "Central African Rep.",  dial: "+236",  flag: "🇨🇫" },
  { code: "TD", name: "Chad",                  dial: "+235",  flag: "🇹🇩" },
  { code: "CL", name: "Chile",                 dial: "+56",   flag: "🇨🇱" },
  { code: "CN", name: "China",                 dial: "+86",   flag: "🇨🇳" },
  { code: "CO", name: "Colombia",              dial: "+57",   flag: "🇨🇴" },
  { code: "CD", name: "Congo (DRC)",           dial: "+243",  flag: "🇨🇩" },
  { code: "CR", name: "Costa Rica",            dial: "+506",  flag: "🇨🇷" },
  { code: "HR", name: "Croatia",               dial: "+385",  flag: "🇭🇷" },
  { code: "CU", name: "Cuba",                  dial: "+53",   flag: "🇨🇺" },
  { code: "CY", name: "Cyprus",                dial: "+357",  flag: "🇨🇾" },
  { code: "CZ", name: "Czech Republic",        dial: "+420",  flag: "🇨🇿" },
  { code: "DK", name: "Denmark",               dial: "+45",   flag: "🇩🇰" },
  { code: "DJ", name: "Djibouti",              dial: "+253",  flag: "🇩🇯" },
  { code: "DO", name: "Dominican Republic",    dial: "+1809", flag: "🇩🇴" },
  { code: "EC", name: "Ecuador",               dial: "+593",  flag: "🇪🇨" },
  { code: "EG", name: "Egypt",                 dial: "+20",   flag: "🇪🇬" },
  { code: "SV", name: "El Salvador",           dial: "+503",  flag: "🇸🇻" },
  { code: "EE", name: "Estonia",               dial: "+372",  flag: "🇪🇪" },
  { code: "ET", name: "Ethiopia",              dial: "+251",  flag: "🇪🇹" },
  { code: "FJ", name: "Fiji",                  dial: "+679",  flag: "🇫🇯" },
  { code: "FI", name: "Finland",               dial: "+358",  flag: "🇫🇮" },
  { code: "FR", name: "France",                dial: "+33",   flag: "🇫🇷" },
  { code: "GE", name: "Georgia",               dial: "+995",  flag: "🇬🇪" },
  { code: "DE", name: "Germany",               dial: "+49",   flag: "🇩🇪" },
  { code: "GH", name: "Ghana",                 dial: "+233",  flag: "🇬🇭" },
  { code: "GR", name: "Greece",                dial: "+30",   flag: "🇬🇷" },
  { code: "GT", name: "Guatemala",             dial: "+502",  flag: "🇬🇹" },
  { code: "GN", name: "Guinea",                dial: "+224",  flag: "🇬🇳" },
  { code: "HT", name: "Haiti",                 dial: "+509",  flag: "🇭🇹" },
  { code: "HN", name: "Honduras",              dial: "+504",  flag: "🇭🇳" },
  { code: "HK", name: "Hong Kong",             dial: "+852",  flag: "🇭🇰" },
  { code: "HU", name: "Hungary",               dial: "+36",   flag: "🇭🇺" },
  { code: "IS", name: "Iceland",               dial: "+354",  flag: "🇮🇸" },
  { code: "IN", name: "India",                 dial: "+91",   flag: "🇮🇳" },
  { code: "ID", name: "Indonesia",             dial: "+62",   flag: "🇮🇩" },
  { code: "IR", name: "Iran",                  dial: "+98",   flag: "🇮🇷" },
  { code: "IQ", name: "Iraq",                  dial: "+964",  flag: "🇮🇶" },
  { code: "IE", name: "Ireland",               dial: "+353",  flag: "🇮🇪" },
  { code: "IL", name: "Israel",                dial: "+972",  flag: "🇮🇱" },
  { code: "IT", name: "Italy",                 dial: "+39",   flag: "🇮🇹" },
  { code: "JM", name: "Jamaica",               dial: "+1876", flag: "🇯🇲" },
  { code: "JP", name: "Japan",                 dial: "+81",   flag: "🇯🇵" },
  { code: "JO", name: "Jordan",                dial: "+962",  flag: "🇯🇴" },
  { code: "KZ", name: "Kazakhstan",            dial: "+7",    flag: "🇰🇿" },
  { code: "KE", name: "Kenya",                 dial: "+254",  flag: "🇰🇪" },
  { code: "KW", name: "Kuwait",                dial: "+965",  flag: "🇰🇼" },
  { code: "KG", name: "Kyrgyzstan",            dial: "+996",  flag: "🇰🇬" },
  { code: "LA", name: "Laos",                  dial: "+856",  flag: "🇱🇦" },
  { code: "LV", name: "Latvia",                dial: "+371",  flag: "🇱🇻" },
  { code: "LB", name: "Lebanon",               dial: "+961",  flag: "🇱🇧" },
  { code: "LY", name: "Libya",                 dial: "+218",  flag: "🇱🇾" },
  { code: "LT", name: "Lithuania",             dial: "+370",  flag: "🇱🇹" },
  { code: "LU", name: "Luxembourg",            dial: "+352",  flag: "🇱🇺" },
  { code: "MO", name: "Macau",                 dial: "+853",  flag: "🇲🇴" },
  { code: "MG", name: "Madagascar",            dial: "+261",  flag: "🇲🇬" },
  { code: "MW", name: "Malawi",                dial: "+265",  flag: "🇲🇼" },
  { code: "MY", name: "Malaysia",              dial: "+60",   flag: "🇲🇾" },
  { code: "MV", name: "Maldives",              dial: "+960",  flag: "🇲🇻" },
  { code: "ML", name: "Mali",                  dial: "+223",  flag: "🇲🇱" },
  { code: "MT", name: "Malta",                 dial: "+356",  flag: "🇲🇹" },
  { code: "MU", name: "Mauritius",             dial: "+230",  flag: "🇲🇺" },
  { code: "MX", name: "Mexico",                dial: "+52",   flag: "🇲🇽" },
  { code: "MD", name: "Moldova",               dial: "+373",  flag: "🇲🇩" },
  { code: "MC", name: "Monaco",                dial: "+377",  flag: "🇲🇨" },
  { code: "MN", name: "Mongolia",              dial: "+976",  flag: "🇲🇳" },
  { code: "MA", name: "Morocco",               dial: "+212",  flag: "🇲🇦" },
  { code: "MZ", name: "Mozambique",            dial: "+258",  flag: "🇲🇿" },
  { code: "MM", name: "Myanmar",               dial: "+95",   flag: "🇲🇲" },
  { code: "NA", name: "Namibia",               dial: "+264",  flag: "🇳🇦" },
  { code: "NP", name: "Nepal",                 dial: "+977",  flag: "🇳🇵" },
  { code: "NL", name: "Netherlands",           dial: "+31",   flag: "🇳🇱" },
  { code: "NZ", name: "New Zealand",           dial: "+64",   flag: "🇳🇿" },
  { code: "NI", name: "Nicaragua",             dial: "+505",  flag: "🇳🇮" },
  { code: "NG", name: "Nigeria",               dial: "+234",  flag: "🇳🇬" },
  { code: "NO", name: "Norway",                dial: "+47",   flag: "🇳🇴" },
  { code: "OM", name: "Oman",                  dial: "+968",  flag: "🇴🇲" },
  { code: "PK", name: "Pakistan",              dial: "+92",   flag: "🇵🇰" },
  { code: "PA", name: "Panama",                dial: "+507",  flag: "🇵🇦" },
  { code: "PY", name: "Paraguay",              dial: "+595",  flag: "🇵🇾" },
  { code: "PE", name: "Peru",                  dial: "+51",   flag: "🇵🇪" },
  { code: "PH", name: "Philippines",           dial: "+63",   flag: "🇵🇭" },
  { code: "PL", name: "Poland",                dial: "+48",   flag: "🇵🇱" },
  { code: "PT", name: "Portugal",              dial: "+351",  flag: "🇵🇹" },
  { code: "QA", name: "Qatar",                 dial: "+974",  flag: "🇶🇦" },
  { code: "RO", name: "Romania",               dial: "+40",   flag: "🇷🇴" },
  { code: "RU", name: "Russia",                dial: "+7",    flag: "🇷🇺" },
  { code: "RW", name: "Rwanda",                dial: "+250",  flag: "🇷🇼" },
  { code: "SA", name: "Saudi Arabia",          dial: "+966",  flag: "🇸🇦" },
  { code: "SN", name: "Senegal",               dial: "+221",  flag: "🇸🇳" },
  { code: "RS", name: "Serbia",                dial: "+381",  flag: "🇷🇸" },
  { code: "SL", name: "Sierra Leone",          dial: "+232",  flag: "🇸🇱" },
  { code: "SG", name: "Singapore",             dial: "+65",   flag: "🇸🇬" },
  { code: "SK", name: "Slovakia",              dial: "+421",  flag: "🇸🇰" },
  { code: "SI", name: "Slovenia",              dial: "+386",  flag: "🇸🇮" },
  { code: "SO", name: "Somalia",               dial: "+252",  flag: "🇸🇴" },
  { code: "ZA", name: "South Africa",          dial: "+27",   flag: "🇿🇦" },
  { code: "KR", name: "South Korea",           dial: "+82",   flag: "🇰🇷" },
  { code: "ES", name: "Spain",                 dial: "+34",   flag: "🇪🇸" },
  { code: "LK", name: "Sri Lanka",             dial: "+94",   flag: "🇱🇰" },
  { code: "SD", name: "Sudan",                 dial: "+249",  flag: "🇸🇩" },
  { code: "SE", name: "Sweden",                dial: "+46",   flag: "🇸🇪" },
  { code: "CH", name: "Switzerland",           dial: "+41",   flag: "🇨🇭" },
  { code: "SY", name: "Syria",                 dial: "+963",  flag: "🇸🇾" },
  { code: "TW", name: "Taiwan",                dial: "+886",  flag: "🇹🇼" },
  { code: "TJ", name: "Tajikistan",            dial: "+992",  flag: "🇹🇯" },
  { code: "TZ", name: "Tanzania",              dial: "+255",  flag: "🇹🇿" },
  { code: "TH", name: "Thailand",              dial: "+66",   flag: "🇹🇭" },
  { code: "TT", name: "Trinidad & Tobago",     dial: "+1868", flag: "🇹🇹" },
  { code: "TN", name: "Tunisia",               dial: "+216",  flag: "🇹🇳" },
  { code: "TR", name: "Turkey",                dial: "+90",   flag: "🇹🇷" },
  { code: "UG", name: "Uganda",                dial: "+256",  flag: "🇺🇬" },
  { code: "UA", name: "Ukraine",               dial: "+380",  flag: "🇺🇦" },
  { code: "AE", name: "United Arab Emirates",  dial: "+971",  flag: "🇦🇪" },
  { code: "UY", name: "Uruguay",               dial: "+598",  flag: "🇺🇾" },
  { code: "UZ", name: "Uzbekistan",            dial: "+998",  flag: "🇺🇿" },
  { code: "VE", name: "Venezuela",             dial: "+58",   flag: "🇻🇪" },
  { code: "VN", name: "Vietnam",               dial: "+84",   flag: "🇻🇳" },
  { code: "YE", name: "Yemen",                 dial: "+967",  flag: "🇾🇪" },
  { code: "ZM", name: "Zambia",                dial: "+260",  flag: "🇿🇲" },
  { code: "ZW", name: "Zimbabwe",              dial: "+263",  flag: "🇿🇼" },
];

const COUNTRIES = [...new Set(PHONE_COUNTRIES.map(c => c.name))].sort();

const OVERSEAS_OFFICES = {
  "SRI LANKA":       { type: "Branch Office",         address: "Ethukala, Negombo, Sri Lanka", phone: "+94-31-227 9304",   email: "inquiries@jetwingtravels.com", website: "www.jetwingtravels.com", fax: "+94-31-227 9277" },
  "HUNGARY":         { type: "Representative Office",  address: "Budapest, Hungary",            phone: "+36 1 234 5678",    email: "hungary@jetwingtravels.com",   website: "www.jetwingtravels.com", fax: "" },
  "JAPAN":           { type: "Representative Office",  address: "Tokyo, Japan",                 phone: "+81 3 1234 5678",   email: "japan@jetwingtravels.com",     website: "www.jetwingtravels.com", fax: "" },
  "MALDIVES":        { type: "Representative Office",  address: "Malé, Maldives",               phone: "+960 123 4567",     email: "maldives@jetwingtravels.com",  website: "www.jetwingtravels.com", fax: "" },
  "GERMANY":         { type: "Representative Office",  address: "Frankfurt, Germany",           phone: "+49 69 1234 5678",  email: "germany@jetwingtravels.com",   website: "www.jetwingtravels.com", fax: "" },
  "ITALY":           { type: "Representative Office",  address: "Rome, Italy",                  phone: "+39 06 1234 5678",  email: "italy@jetwingtravels.com",     website: "www.jetwingtravels.com", fax: "" },
  "FRANCE":          { type: "Representative Office",  address: "Paris, France",                phone: "+33 1 23 45 67 89", email: "france@jetwingtravels.com",    website: "www.jetwingtravels.com", fax: "" },
  "INDIA - Northern":{ type: "Representative Office",  address: "New Delhi, India",             phone: "+91 11 1234 5678",  email: "india.north@jetwingtravels.com",website: "www.jetwingtravels.com", fax: "" },
  "INDIA - Southern":{ type: "Representative Office",  address: "Chennai, India",               phone: "+91 44 1234 5678",  email: "india.south@jetwingtravels.com",website: "www.jetwingtravels.com", fax: "" },
  "INDIA - Western": { type: "Representative Office",  address: "Mumbai, India",                phone: "+91 22 1234 5678",  email: "india.west@jetwingtravels.com", website: "www.jetwingtravels.com", fax: "" },
  "SWEDEN":          { type: "Representative Office",  address: "Stockholm, Sweden",            phone: "+46 8 1234 5678",   email: "sweden@jetwingtravels.com",    website: "www.jetwingtravels.com", fax: "" },
};

// ─── Phone Input with flag dropdown ──────────────────────────────────────────
function PhoneInput({ onChange }) {
  const [selected, setSelected] = useState(PHONE_COUNTRIES[0]);
  const [dropOpen, setDropOpen] = useState(false);
  const [search,   setSearch]   = useState("");
  const [number,   setNumber]   = useState("");
  const dropRef = useRef(null);

  const filtered = PHONE_COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search)
  );

  useEffect(() => {
    const handler = e => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false); setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const pick = (c) => { setSelected(c); setDropOpen(false); setSearch(""); onChange?.(c.dial + " " + number); };
  const onNum = (e) => { setNumber(e.target.value); onChange?.(selected.dial + " " + e.target.value); };

  return (
    <div ref={dropRef} style={{ position: "relative" }}>
      {/* trigger row */}
      <div style={{ display: "flex", alignItems: "center", borderBottom: "1.5px solid #ccc" }}>
        <button type="button" onClick={() => setDropOpen(v => !v)}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", padding: "8px 8px 8px 0", flexShrink: 0 }}>
          <span style={{ fontSize: "20px", lineHeight: 1 }}>{selected.flag}</span>
          <span style={{ fontSize: "13px", color: "#555", fontFamily: "Arial" }}>{selected.dial}</span>
          <span style={{ fontSize: "9px", color: "#aaa", marginLeft: "2px" }}>▼</span>
        </button>
        <span style={{ width: "1px", height: "18px", background: "#ddd", marginRight: "8px", flexShrink: 0 }}/>
        <input type="tel" value={number} onChange={onNum} placeholder="Phone number"
          style={{ flex: 1, border: "none", outline: "none", fontSize: "15px", fontFamily: "'Cormorant Garamond',serif", background: "transparent", padding: "8px 0" }} />
      </div>

      {/* dropdown */}
      {dropOpen && (
        <div style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 300,
          background: "#fff", border: "1px solid #e0d9ce",
          boxShadow: "0 8px 32px rgba(0,0,0,.14)", width: "264px", borderRadius: "2px"
        }}>
          {/* search */}
          <div style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
            <input autoFocus value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search country or code…"
              style={{ width: "100%", border: "1px solid #ddd", outline: "none", padding: "6px 10px", fontSize: "12px", fontFamily: "Arial", borderRadius: "2px", boxSizing: "border-box" }} />
          </div>
          {/* list */}
          <div style={{ maxHeight: "260px", overflowY: "auto" }}>
            {filtered.length === 0
              ? <div style={{ padding: "12px 16px", fontSize: "12px", color: "#aaa", fontFamily: "Arial" }}>No results</div>
              : filtered.map(c => (
                <button key={c.code} type="button" onClick={() => pick(c)}
                  style={{
                    display: "flex", alignItems: "center", gap: "9px",
                    width: "100%", padding: "8px 13px", border: "none",
                    background: c.code === selected.code ? "#f5f0e8" : "transparent",
                    cursor: "pointer", borderBottom: "1px solid #faf8f4"
                  }}
                  onMouseOver={e => { if (c.code !== selected.code) e.currentTarget.style.background = "#faf8f4"; }}
                  onMouseOut={e =>  { if (c.code !== selected.code) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: "18px", lineHeight: 1, flexShrink: 0 }}>{c.flag}</span>
                  <span style={{ fontSize: "12px", color: "#333", fontFamily: "Arial", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "left" }}>
                    {c.name}
                  </span>
                  <span style={{ fontSize: "11px", color: "#999", fontFamily: "Arial", flexShrink: 0 }}>{c.dial}</span>
                </button>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tiny icons ───────────────────────────────────────────────────────────────
const LocationIc = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const PhoneIc = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.37-1.37a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const EmailIc    = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
    <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/>
  </svg>
);
const WebIc = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const FaxIc = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
    <polyline points="22 17 13 17 13 11"/>
    <path d="M22 11V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8"/>
    <rect x="14" y="17" width="8" height="5"/>
  </svg>
);
const ChevR = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
);
const ChevD = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
);
// ─── Shared styles ────────────────────────────────────────────────────────────
const inputSt = {
  width: "100%", border: "none", borderBottom: "1.5px solid #ccc",
  padding: "8px 0", fontSize: "15px", outline: "none",
  fontFamily: "'Cormorant Garamond',serif", background: "transparent",
  boxSizing: "border-box", color: "#222",
};
const labelSt = {
  display: "block", fontSize: "13px", color: "#666",
  fontFamily: "Arial,sans-serif", marginBottom: "6px",
};

// ─── Main export ──────────────────────────────────────────────────────────────
export default function ContactUs() {
  const [form, setForm]   = useState({ name:"", email:"", country:"", phone:"", adults:"", kids:"", infants:"", arrivalDate:"", departureDate:"", message:"" });
  const [selOffice, setSelOffice]   = useState("SRI LANKA");
  const [offDrop, setOffDrop]       = useState(false);
  const [formErr, setFormErr]       = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  const chg = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email) { setFormErr(true); return; }
    setFormErr(false); setSubmitted(true);
  };

  const office = OVERSEAS_OFFICES[selOffice];

  return (
    <div style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", color: "#222", background: "#fff" }}>

      {/* ─ Hero ─ */}
      <div style={{ position: "relative", height: "100vh", minHeight: "560px", overflow: "hidden" }}>
        <img src="/src/assets/images/contac/Contact-us-hero.jpg" alt="hero"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          onError={e => { e.target.style.display = "none"; e.target.parentElement.style.background = "linear-gradient(135deg,#1a0a1e 0%,#2d1b3d 40%,#1a1025 100%)"; }} />

        {/* dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.05) 100%)" }}/>

        {/* Center text block */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center", color: "#fff", width: "80%", maxWidth: "700px"
        }}>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 400,
            margin: "0 0 16px", letterSpacing: "1px", lineHeight: 1.15,
            fontFamily: "'Cormorant Garamond', serif"
          }}>
            Connect with Heartfelt<br/>Hospitality
          </h1>
          <p style={{
            fontSize: "clamp(13px, 1.8vw, 20px)", margin: 0, opacity: .9,
            fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300
          }}>
            Where Conversations Spark Journeys
          </p>
        </div>

        {/* "See more destinations" — bottom RIGHT */}
        <div style={{
          position: "absolute", bottom: "48px", right: "48px"
        }}>
          <a href="/destinations" style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "12px 24px",
            border: "1.5px solid rgba(255,255,255,0.75)", color: "#fff",
            textDecoration: "none", fontSize: "12px", fontFamily: "Arial",
            fontWeight: 700, letterSpacing: "1px", background: "transparent"
          }}
            onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
            onMouseOut={e => e.currentTarget.style.background = "transparent"}
          >
            See more destinations <ChevR />
          </a>
        </div>

        {/* Scroll indicator — RIGHT edge, animated scrolling line */}
        <div style={{
          position: "absolute", right: "20px", top: "50%",
          transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: "10px", color: "#fff", opacity: 0.8
        }}>
          <span style={{
            fontSize: "9px", fontFamily: "Arial", letterSpacing: "3px", fontWeight: 600,
            writingMode: "vertical-lr", textOrientation: "mixed"
          }}>SCROLL</span>

          {/* Animated scroll line */}
          <div style={{
            width: "1px", height: "80px",
            background: "rgba(255,255,255,0.25)",
            position: "relative", overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0,
              width: "100%", height: "40%",
              background: "rgba(255,255,255,0.9)",
              animation: "scrollDown 1.8s ease-in-out infinite"
            }}/>
          </div>
        </div>

        <style>{`
          @keyframes scrollDown {
            0%   { top: -40%; opacity: 1; }
            100% { top: 120%; opacity: 0.3; }
          }
        `}</style>
      </div>

      {/* ─ Breadcrumb ─ */}
      <div style={{ padding: "13px 40px" }}>
        <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#888", fontFamily: "Arial" }}>
          <a href="/" style={{ color: "#8b7d3a", textDecoration: "none" }}>🏠 Home</a>
          <span>•</span>
          <span>Contact Us</span>
        </nav>
      </div>

      {/* ─ Form section ─ */}
      <div style={{ padding: "28px 24px 52px", maxWidth: "1060px", margin: "0 auto" }}>
        {/* header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "7px", marginBottom: "9px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#c8a951"><circle cx="12" cy="12" r="10"/></svg>
            <span style={{ color: "#8b7d3a", fontSize: "11px", fontFamily: "Arial", letterSpacing: "1px" }}>Leave a message</span>
          </div>
          <h2 style={{ fontSize: "clamp(24px,4vw,40px)", fontWeight: 600, margin: "0 0 5px", color: "#111" }}>Connect With Us</h2>
          <p style={{ fontSize: "clamp(14px,2.5vw,20px)", color: "#555", margin: 0, fontStyle: "italic", fontWeight: 300 }}>Let's Craft Your Dream Journey Together</p>
        </div>

        <div style={{ borderTop: "1px solid #e8e0d0", paddingTop: "32px" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "52px 20px" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>✉️</div>
              <h3 style={{ fontSize: "24px", color: "#8b7d3a", margin: "0 0 9px" }}>Thank You!</h3>
              <p style={{ fontSize: "14px", color: "#666", fontFamily: "Arial" }}>Your message has been sent. Our team will get back to you soon.</p>
              <button onClick={() => setSubmitted(false)}
                style={{ marginTop: "20px", background: "#8b7d3a", color: "white", border: "none", padding: "11px 28px", cursor: "pointer", fontFamily: "Arial", fontSize: "11px", letterSpacing: "1px", fontWeight: 700 }}>
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>

              {/* Name */}
              <div style={{ marginBottom: "26px" }}>
                <label style={labelSt}>Your Name*</label>
                <input type="text" name="name" value={form.name} onChange={chg} style={inputSt}/>
              </div>

              {/* Email */}
              <div style={{ marginBottom: "26px" }}>
                <label style={labelSt}>Your Email*</label>
                <input type="email" name="email" value={form.email} onChange={chg} style={inputSt}/>
              </div>

              {/* Country + Phone */}
              <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "26px" }}>
                <div>
                  <label style={labelSt}>Country*</label>
                  <select name="country" value={form.country} onChange={chg}
                    style={{ ...inputSt, cursor: "pointer", appearance: "none",
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
                      backgroundRepeat: "no-repeat", backgroundPosition: "right 4px center", paddingRight: "20px" }}>
                    <option value="">Select</option>
                    {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelSt}>Phone*</label>
                  <PhoneInput onChange={val => setForm(p => ({ ...p, phone: val }))}/>
                </div>
              </div>

              {/* Adults / Kids / Infants */}
              <div className="three-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", marginBottom: "26px" }}>
                {[["No Of Adults","adults"],["No Of Kids (0 - 11 Years)","kids"],["No Of Infants*","infants"]].map(([lbl,nm]) => (
                  <div key={nm}>
                    <label style={labelSt}>{lbl}</label>
                    <input type="number" min="0" name={nm} value={form[nm]} onChange={chg} style={inputSt}/>
                  </div>
                ))}
              </div>

              {/* Dates */}
              <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "26px" }}>
                {[["Arrival Date","arrivalDate"],["Departure Date","departureDate"]].map(([lbl,nm]) => (
                  <div key={nm}>
                    <label style={labelSt}>{lbl}</label>
                    <input type="date" name={nm} value={form[nm]} onChange={chg} style={{ ...inputSt, color: form[nm] ? "#222" : "#bbb" }}/>
                  </div>
                ))}
              </div>

              {/* Message */}
              <div style={{ marginBottom: "26px" }}>
                <label style={labelSt}>Message</label>
                <textarea name="message" value={form.message} onChange={chg} rows={6}
                  style={{ ...inputSt, resize: "vertical", minHeight: "108px" }}/>
              </div>

              {formErr && (
                <div style={{ background: "#fff3f3", border: "1px solid #ffcdd2", padding: "10px 14px", marginBottom: "16px", fontSize: "12px", color: "#c62828", fontFamily: "Arial" }}>
                  Please fill all required fields.
                </div>
              )}

              {/* Privacy + Submit */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "9px", cursor: "pointer" }}>
                  <input type="checkbox" style={{ width: "14px", height: "14px", accentColor: "#8b7d3a" }}/>
                  <span style={{ fontSize: "12px", fontFamily: "Arial", color: "#555" }}>
                    <a href="#" style={{ color: "#8b7d3a", textDecoration: "none" }}>Privacy Policy</a>
                    {" / "}
                    <a href="#" style={{ color: "#8b7d3a", textDecoration: "none" }}>Terms And Conditions.</a>
                  </span>
                </label>
                <button type="submit"
                  style={{ background: "#8b7d3a", color: "white", border: "none", padding: "12px 32px", fontSize: "12px", fontFamily: "Arial", fontWeight: 700, letterSpacing: "1px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
                  onMouseOver={e => e.currentTarget.style.background = "#6d6230"}
                  onMouseOut={e => e.currentTarget.style.background = "#8b7d3a"}>
                  Submit <ChevR />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* ─ Overseas offices ─ */}
      <div style={{ background: "#f7f5f0", padding: "48px 24px" }}>
        <div style={{ maxWidth: "840px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", fontFamily: "Arial", color: "#888", letterSpacing: "1px", margin: "0 0 16px", textTransform: "uppercase" }}>Our Overseas Offices / Representation</p>
          {/* selector */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "26px", minWidth: "230px" }}>
            <button onClick={() => setOffDrop(v => !v)}
              style={{ background: "none", border: "none", borderBottom: "2px solid #8b7d3a", padding: "7px 0", fontSize: "18px", fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: "#111", cursor: "pointer", letterSpacing: "2px", display: "flex", alignItems: "center", gap: "9px", width: "100%" }}>
              {selOffice} <ChevD />
            </button>
            {offDrop && (
              <div style={{ position: "absolute", top: "100%", left: 0, zIndex: 50, background: "#fff", border: "1px solid #e0d9ce", boxShadow: "0 8px 24px rgba(0,0,0,.1)", minWidth: "230px", maxHeight: "270px", overflowY: "auto" }}>
                {Object.keys(OVERSEAS_OFFICES).map(o => (
                  <button key={o} onClick={() => { setSelOffice(o); setOffDrop(false); }}
                    style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 16px", background: o === selOffice ? "#8b7d3a" : "transparent", color: o === selOffice ? "#fff" : "#333", border: "none", cursor: "pointer", fontSize: "13px", fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, letterSpacing: "1px", borderBottom: "1px solid #f0ece3" }}
                    onMouseOver={e => { if (o !== selOffice) e.currentTarget.style.background = "#f5f0e8"; }}
                    onMouseOut={e =>  { if (o !== selOffice) e.currentTarget.style.background = "transparent"; }}>
                    {o}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* card */}
          {office && (
            <div style={{ background: "#fff", padding: "26px 30px", maxWidth: "350px", boxShadow: "0 2px 12px rgba(0,0,0,.06)" }}>
              <h3 style={{ fontSize: "17px", fontWeight: 600, margin: "0 0 16px", color: "#111" }}>{office.type}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { I: LocationIc, t: office.address, href: null },
                  { I: PhoneIc,    t: office.phone,   href: `tel:${office.phone}` },
                  { I: EmailIc,    t: office.email,   href: `mailto:${office.email}` },
                  { I: WebIc,      t: office.website, href: `https://${office.website}` },
                  ...(office.fax ? [{ I: FaxIc, t: office.fax, href: null }] : []),
                ].map(({ I, t, href }, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "#666", fontSize: "13px", fontFamily: "Arial" }}>
                    <I/>
                    {href
                      ? <a href={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noreferrer" style={{ color: "#8b7d3a", textDecoration: "none" }}>{t}</a>
                      : <span>{t}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─ HQ ─ */}
      <div style={{ padding: "48px 24px", textAlign: "center" }}>
        <h3 style={{ fontSize: "22px", fontWeight: 600, margin: "0 0 12px" }}>Jetwing Travels (Private) Limited</h3>
        <address style={{ fontStyle: "normal", color: "#666", fontSize: "13px", fontFamily: "Arial", lineHeight: 1.9, marginBottom: "12px" }}>
          "Jetwing House II",<br/>46/26, Navam Mawatha, Colombo 02, SRI LANKA
        </address>
        <a href="mailto:inquiries@jetwingtravels.com" style={{ color: "#8b7d3a", fontSize: "13px", fontFamily: "Arial" }}>inquiries@jetwingtravels.com</a>
        <div style={{ display: "flex", justifyContent: "center", gap: "44px", marginTop: "28px", flexWrap: "wrap" }}>
          {[
            { e: "📞", lbl: "Hotline (24/7) Only for International Inquiries", num: "+94 77 726 5746", href: "tel:+94777265746" },
            { e: "📱", lbl: "General",                                          num: "+94 112 345 700", href: "tel:+94112345700" },
          ].map(({ e, lbl, num, href }) => (
            <div key={lbl} style={{ display: "flex", alignItems: "center", gap: "13px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#f5f0e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>{e}</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "11px", color: "#888", fontFamily: "Arial", marginBottom: "2px" }}>{lbl}</div>
                <a href={href} style={{ fontSize: "18px", color: "#111", textDecoration: "none", fontWeight: 500 }}>{num}</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap');
        *{box-sizing:border-box;}
        @media(max-width:600px){
          .two-col{grid-template-columns:1fr!important;}
          .three-col{grid-template-columns:1fr!important;}
        }
        input[type="date"]::-webkit-calendar-picker-indicator{opacity:.5;cursor:pointer;}
        textarea{min-height:108px;}
        select option{font-family:Arial,sans-serif;}
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-thumb{background:#c8b97a;border-radius:4px;}
      `}</style>
    </div>
  );
}