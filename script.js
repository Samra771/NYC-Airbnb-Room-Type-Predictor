// Change this if your FastAPI server runs somewhere else
const API_URL = "https://nyc-airbnb-room-type-predictor-nl2t.onrender.com";

const $ = (id) => document.getElementById(id);

/* ---------- Data: boroughs and the neighbourhoods the model was trained on ---------- */
const HOODS = {
  "Bronx": "Allerton|Baychester|Belmont|Bronxdale|Castle Hill|City Island|Claremont Village|Clason Point|Co-op City|Concourse|Concourse Village|East Morrisania|Eastchester|Edenwald|Fieldston|Fordham|Highbridge|Hunts Point|Kingsbridge|Longwood|Melrose|Morris Heights|Morris Park|Morrisania|Mott Haven|Mount Eden|Mount Hope|North Riverdale|Norwood|Olinville|Parkchester|Pelham Bay|Pelham Gardens|Port Morris|Riverdale|Schuylerville|Soundview|Spuyten Duyvil|Throgs Neck|Tremont|Unionport|University Heights|Van Nest|Wakefield|West Farms|Westchester Square|Williamsbridge|Woodlawn",
  "Brooklyn": "Bath Beach|Bay Ridge|Bedford-Stuyvesant|Bensonhurst|Bergen Beach|Boerum Hill|Borough Park|Brighton Beach|Brooklyn Heights|Brownsville|Bushwick|Canarsie|Carroll Gardens|Clinton Hill|Cobble Hill|Columbia St|Coney Island|Crown Heights|Cypress Hills|DUMBO|Downtown Brooklyn|Dyker Heights|East Flatbush|East New York|Flatbush|Flatlands|Fort Greene|Fort Hamilton|Gowanus|Gravesend|Greenpoint|Kensington|Manhattan Beach|Midwood|Mill Basin|Navy Yard|Park Slope|Prospect Heights|Prospect-Lefferts Gardens|Red Hook|Sea Gate|Sheepshead Bay|South Slope|Sunset Park|Vinegar Hill|Williamsburg|Windsor Terrace",
  "Manhattan": "Battery Park City|Chelsea|Chinatown|Civic Center|East Harlem|East Village|Financial District|Flatiron District|Gramercy|Greenwich Village|Harlem|Hell's Kitchen|Inwood|Kips Bay|Little Italy|Lower East Side|Marble Hill|Midtown|Morningside Heights|Murray Hill|NoHo|Nolita|Roosevelt Island|SoHo|Stuyvesant Town|Theater District|Tribeca|Two Bridges|Upper East Side|Upper West Side|Washington Heights|West Village",
  "Queens": "Arverne|Astoria|Bay Terrace|Bayside|Bayswater|Belle Harbor|Bellerose|Breezy Point|Briarwood|Cambria Heights|College Point|Corona|Ditmars Steinway|Douglaston|East Elmhurst|Edgemere|Elmhurst|Far Rockaway|Flushing|Forest Hills|Fresh Meadows|Glendale|Hollis|Holliswood|Howard Beach|Jackson Heights|Jamaica|Jamaica Estates|Jamaica Hills|Kew Gardens|Kew Gardens Hills|Laurelton|Little Neck|Long Island City|Maspeth|Middle Village|Neponsit|Ozone Park|Queens Village|Rego Park|Richmond Hill|Ridgewood|Rockaway Beach|Rosedale|South Ozone Park|Springfield Gardens|St. Albans|Sunnyside|Whitestone|Woodhaven|Woodside",
  "Staten Island": "Arden Heights|Arrochar|Bay Terrace, Staten Island|Bull's Head|Castleton Corners|Clifton|Dongan Hills|Eltingville|Emerson Hill|Graniteville|Grant City|Great Kills|Grymes Hill|Howland Hook|Huguenot|Mariners Harbor|Midland Beach|New Brighton|New Dorp|New Dorp Beach|New Springville|Oakwood|Port Richmond|Prince's Bay|Randall Manor|Rosebank|Rossville|Shore Acres|Silver Lake|South Beach|St. George|Stapleton|Todt Hill|Tompkinsville|Tottenville|West Brighton|Westerleigh|Willowbrook"
};
for (const k in HOODS) HOODS[k] = HOODS[k].split("|");

const CENTERS = {
  "Bronx": [40.8448, -73.8648], "Brooklyn": [40.6782, -73.9442], "Manhattan": [40.7831, -73.9712],
  "Queens": [40.7282, -73.7949], "Staten Island": [40.5795, -74.1502]
};

const CLASS_META = {
  "Entire home/apt": { color: "#ff5a5f", icon: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>', text: "Guests get the whole place to themselves." },
  "Private room": { color: "#2ec4b6", icon: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6z"/><path d="M14.5 12h.01"/></svg>', text: "Guests get their own room in a shared home." },
  "Shared room": { color: "#ffb84d", icon: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M17 10a2.5 2.5 0 1 0 0-5M17 14c2.5 0 4 2 4 5"/></svg>', text: "Guests share the sleeping space with others." }
};
const DEFAULT_CLASSES = ["Entire home/apt", "Private room", "Shared room"];

/* ---------- Borough chips, neighbourhood select ---------- */
let borough = "Manhattan";

function buildBoroughs() {
  const wrap = $("boroughs");
  Object.keys(HOODS).forEach((b) => {
    const el = document.createElement("button");
    el.type = "button"; el.className = "chip"; el.textContent = b; el.dataset.b = b;
    el.setAttribute("role", "radio");
    el.onclick = () => { setBorough(b, true); };
    wrap.appendChild(el);
  });
}

function setBorough(b, moveMap, hood) {
  borough = b;
  document.querySelectorAll("#boroughs .chip").forEach((c) => {
    const on = c.dataset.b === b;
    c.classList.toggle("on", on); c.setAttribute("aria-checked", on);
  });
  const sel = $("neighbourhood");
  sel.innerHTML = HOODS[b].map((h) => `<option>${h}</option>`).join("");
  if (hood && HOODS[b].includes(hood)) sel.value = hood;
  if (moveMap) { setVal("lat", CENTERS[b][0].toFixed(4)); setVal("lng", CENTERS[b][1].toFixed(4)); }
}

/* ---------- Map pin ---------- */
const BOX = { minLat: 40.48, maxLat: 40.93, minLng: -74.28, maxLng: -73.68 };
function placePin() {
  const lat = parseFloat($("lat").value), lng = parseFloat($("lng").value);
  if (isNaN(lat) || isNaN(lng)) return;
  const x = ((lng - BOX.minLng) / (BOX.maxLng - BOX.minLng)) * 100;
  const y = ((BOX.maxLat - lat) / (BOX.maxLat - BOX.minLat)) * 100;
  const pin = $("pin");
  pin.style.left = Math.min(100, Math.max(0, x)) + "%";
  pin.style.top = Math.min(100, Math.max(0, y)) + "%";
}
function buildMap() {
  const map = $("map");
  Object.entries(CENTERS).forEach(([name, [lat, lng]]) => {
    const l = document.createElement("span"); l.className = "b"; l.textContent = name;
    l.style.left = ((lng - BOX.minLng) / (BOX.maxLng - BOX.minLng)) * 100 + "%";
    l.style.top = ((BOX.maxLat - lat) / (BOX.maxLat - BOX.minLat)) * 100 + "%";
    map.appendChild(l);
  });
  map.addEventListener("click", (e) => {
    const r = map.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    setVal("lng", (BOX.minLng + fx * (BOX.maxLng - BOX.minLng)).toFixed(4));
    setVal("lat", (BOX.maxLat - fy * (BOX.maxLat - BOX.minLat)).toFixed(4));
  });
}

/* ---------- Sliders paired with number inputs ---------- */
const PAIRS = ["price", "nights", "reviews", "rpm", "hosts", "avail"];

function paint(r) {
  const pct = ((r.value - r.min) / (r.max - r.min)) * 100;
  r.style.setProperty("--pct", Math.min(100, Math.max(0, pct)) + "%");
}
function drawWeeks() {
  const lit = Math.round((Number($("avail").value) || 0) / 365 * 52);
  [...$("weeks").children].forEach((c, i) => c.classList.toggle("on", i < lit));
}
function bindPairs() {
  for (let i = 0; i < 52; i++) $("weeks").appendChild(document.createElement("i"));
  PAIRS.forEach((k) => {
    const r = $(k + "_r"), n = $(k);
    r.value = n.value; paint(r);
    r.addEventListener("input", () => { n.value = r.value; paint(r); if (k === "avail") drawWeeks(); });
    n.addEventListener("input", () => { r.value = n.value; paint(r); if (k === "avail") drawWeeks(); });
  });
  ["lat", "lng"].forEach((k) => $(k).addEventListener("input", placePin));
  drawWeeks(); placePin();
}
function setVal(id, v) {
  $(id).value = v;
  const r = $(id + "_r");
  if (r) { r.value = v; paint(r); }
  if (id === "avail") drawWeeks();
  if (id === "lat" || id === "lng") placePin();
}

/* ---------- Presets ---------- */
const PRESETS = {
  midtown: { b: "Manhattan", h: "Midtown", lat: 40.7549, lng: -73.984, price: 220, nights: 3, reviews: 40, rpm: 1.2, hosts: 2, avail: 180 },
  bedstuy: { b: "Brooklyn", h: "Bedford-Stuyvesant", lat: 40.6872, lng: -73.9418, price: 65, nights: 2, reviews: 25, rpm: 0.9, hosts: 1, avail: 120 },
  harlem: { b: "Manhattan", h: "Harlem", lat: 40.8116, lng: -73.9465, price: 35, nights: 1, reviews: 8, rpm: 0.4, hosts: 6, avail: 330 }
};
function applyPreset(p) {
  setBorough(p.b, false, p.h);
  ["lat", "lng", ...PAIRS].forEach((k) => setVal(k, p[k]));
}

/* ---------- Prediction ---------- */
const form = $("form"), result = $("result");

function countUp(el, to, ms = 1200) {
  const t0 = performance.now();
  (function tick(t) {
    const p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * e).toFixed(1) + "%";
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

function showResult(data) {
  const classes = data.Classes || DEFAULT_CLASSES;
  const probs = data.Probability;
  const label = data.Predicted_room_type;
  const meta = CLASS_META[label] || { color: "#ff5a5f", icon: "", text: "" };
  const top = Math.max(...probs);

  result.style.setProperty("--accent", meta.color);
  result.classList.remove("loading", "pop"); void result.offsetWidth;
  result.classList.add("done", "pop");

  $("icon").innerHTML = meta.icon;
  $("label").textContent = label;
  let note = meta.text;
  if (top < 0.55) {
    const second = [...probs].map((p, i) => [p, classes[i]]).sort((a, b) => b[0] - a[0])[1][1];
    note += ` It’s a close call with ${second.toLowerCase()}.`;
  } else if (top >= 0.8) note += " The model is very sure.";
  $("verdict").textContent = note;

  $("arc").style.strokeDashoffset = 339.3 * (1 - top);
  countUp($("pct"), top * 100);

  const bars = $("bars"); bars.innerHTML = "";
  classes.forEach((c, i) => {
    const m = CLASS_META[c] || { color: "#888" };
    const row = document.createElement("div");
    row.className = "bar" + (c === label ? " win" : "");
    row.innerHTML = `<div class="meta"><span>${c}</span><span>${(probs[i] * 100).toFixed(1)}%</span></div>
      <div class="track2"><div class="fill" style="background:${m.color}"></div></div>`;
    bars.appendChild(row);
    setTimeout(() => (row.querySelector(".fill").style.width = probs[i] * 100 + "%"), 120 + i * 140);
  });
}

function showError(msg) {
  result.classList.remove("loading", "done", "shake"); void result.offsetWidth;
  result.classList.add("shake");
  $("arc").style.strokeDashoffset = 339.3;
  $("pct").textContent = "–"; $("icon").innerHTML = "";
  $("label").textContent = "Couldn’t predict";
  $("verdict").textContent = "";
  $("error").textContent = msg;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  $("error").textContent = "";
  const payload = {
    latitude: parseFloat($("lat").value),
    longitude: parseFloat($("lng").value),
    price: parseFloat($("price").value),
    minimum_nights: parseInt($("nights").value, 10),
    number_of_reviews: parseInt($("reviews").value, 10),
    reviews_per_month: parseFloat($("rpm").value),
    calculated_host_listings_count: parseInt($("hosts").value, 10),
    availability_365: parseInt($("avail").value, 10),
    neighbourhood_group: borough,
    neighbourhood: $("neighbourhood").value
  };

  $("go").classList.add("loading");
  result.classList.remove("done"); result.classList.add("loading");
  $("label").textContent = "Thinking…"; $("verdict").textContent = ""; $("bars").innerHTML = "";
  if (window.innerWidth <= 900) result.scrollIntoView({ behavior: "smooth", block: "center" });

  try {
    const [res] = await Promise.all([
      fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
      new Promise((r) => setTimeout(r, 700))
    ]);
    const data = await res.json();
    if (!res.ok) {
      const detail = Array.isArray(data.detail) ? data.detail.map((d) => `${d.loc.slice(-1)[0]}: ${d.msg}`).join("\n") : "The server rejected the request.";
      showError(detail);
    } else showResult(data);
  } catch (err) {
    showError(`Can’t reach the API at ${API_URL}.\nStart it with: uvicorn main:app --reload`);
  } finally {
    $("go").classList.remove("loading");
  }
});

/* ---------- Init ---------- */
buildBoroughs(); buildMap(); bindPairs();
setBorough("Manhattan", false, "Midtown");
document.querySelectorAll("[data-preset]").forEach((b) => (b.onclick = () => applyPreset(PRESETS[b.dataset.preset])));
