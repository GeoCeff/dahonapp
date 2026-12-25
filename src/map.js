"use strict";
// Real map: MapLibre GL + OpenFreeMap vector tiles (OpenStreetMap data, ODbL).
// Map code sees facilities and, if allowed, a location. It never reads S.visit or S.rx.
const TILES = "https://tiles.openfreemap.org";
const catName = (c) => ({ hospital: t("Hospital", "Ospital", "Ospital"), clinic: t("Clinic", "Klinika", "Klinika"), primary: t("Primary care", "Primary care", "Primary care") })[c];
let gl = null, pins = new Map(), picked = "", mapState = "off", mapTimer = 0;
const wide = () => matchMedia("(min-width: 960px)").matches;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const road = (id, classes, color, width, extra = {}) => ({ id, type: "line", source: "omt", "source-layer": "transportation", filter: ["all", ["in", ["get", "class"], ["literal", classes]], ["!=", ["get", "brunnel"], "tunnel"]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": color, "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], ...width] }, ...extra });
const mapName = ["coalesce", ["get", "name:latin"], ["get", "name"]];
const label = (id, layer, filter, size, color, extra = {}) => ({ id, type: "symbol", source: "omt", "source-layer": layer, filter, layout: { "text-field": mapName, "text-font": ["Noto Sans Regular"], "text-size": size, "text-max-width": 8, ...extra }, paint: { "text-color": color, "text-halo-color": "#fbfdfa", "text-halo-width": 1.6 } });
const mapStyle = () => ({
  version: 8, glyphs: TILES + "/fonts/{fontstack}/{range}.pbf",
  sources: { omt: { type: "vector", url: TILES + "/planet", attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>' },
    places: { type: "geojson", data: { type: "FeatureCollection", features: [] }, cluster: true, clusterRadius: 58, clusterMaxZoom: 13 } },
  layers: [
    { id: "land", type: "background", paint: { "background-color": "#f3f6ef" } },
    { id: "green", type: "fill", source: "omt", "source-layer": "landcover", filter: ["in", ["get", "class"], ["literal", ["wood", "grass"]]], paint: { "fill-color": "#d9ead9", "fill-opacity": 0.7 } },
    { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": "#d3e8d4", "fill-opacity": 0.6 } },
    { id: "care", type: "fill", source: "omt", "source-layer": "landuse", filter: ["==", ["get", "class"], "hospital"], paint: { "fill-color": "#fbeec4" } },
    { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": "#bfdde2" } },
    { id: "river", type: "line", source: "omt", "source-layer": "waterway", paint: { "line-color": "#bfdde2", "line-width": 1.5 } },
    { id: "building", type: "fill", source: "omt", "source-layer": "building", minzoom: 14, paint: { "fill-color": "#e3eae0", "fill-outline-color": "#d3ddd0" } },
    road("minor-edge", ["minor", "service"], "#d9e2d6", [12, 0.8, 18, 13], { minzoom: 13 }), road("main-edge", ["motorway", "trunk", "primary", "secondary", "tertiary"], "#c5d4c5", [8, 1.4, 18, 25], { minzoom: 7 }),
    road("minor", ["minor", "service"], "#ffffff", [12, 0.4, 18, 10], { minzoom: 13 }), road("second", ["secondary", "tertiary"], "#ffffff", [8, 0.6, 18, 19]), road("first", ["motorway", "trunk", "primary"], "#fdf0c0", [6, 0.6, 18, 22]),
    { ...label("street", "transportation_name", ["!=", ["get", "class"], "ferry"], 12, "#47635a", { "symbol-placement": "line" }), minzoom: 14 },
    label("area", "place", ["in", ["get", "class"], ["literal", ["suburb", "quarter", "neighbourhood", "village"]]], 12.5, "#47635a"),
    label("town", "place", ["in", ["get", "class"], ["literal", ["city", "town"]]], ["interpolate", ["linear"], ["zoom"], 7, 13, 13, 18], "#102d24"),
    { id: "places", type: "circle", source: "places", paint: { "circle-radius": 1, "circle-opacity": 0 } }, // keeps the clustered source loaded; pins are HTML
  ],
});

function loadGl() {
  if (window.maplibregl) return Promise.resolve();
  return new Promise((ok, no) => {
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: "vendor/maplibre-gl.css" });
    const js = Object.assign(document.createElement("script"), { src: "vendor/maplibre-gl.js", onload: ok, onerror: () => { js.remove(); no(new Error("load")); } });
    document.head.append(css, js);
  });
}
const located = (list) => list.filter((f) => f.lat);
const chosen = () => facilities.find((f) => f.id === picked);
let nation = null;
// The rest of the country is one file, fetched once when the browser is free or the map opens.
function loadPlaces() {
  const src = $("#places")?.href;
  if (!src || facilities.length > 100) return Promise.resolve();
  return (nation ??= new Promise((ok, no) => {
    const js = Object.assign(document.createElement("script"), { src, onload: ok, onerror: () => { js.remove(); nation = null; no(new Error("places")); } });
    document.head.append(js);
  }));
}
function placesReady() {
  if (route.name === "map") { paintMap(false); if (!picked && !ui.me) fitPlaces(placesNow(), false); else if (picked) focusPlace(chosen()); }
  else if (S.place && route.name === "home") render({ focus: false });
}
// Places without a pin still sort by distance, measured to their town.
const spot = (f) => (f.lat ? f : f.tlat ? { lat: f.tlat, lon: f.tlon } : null);
const asked = () => !!(ui.map.q.trim() || ui.map.area || ui.me);
function placesNow() {
  const list = findPlaces(ui.map);
  const q = fold(ui.map.q), off = (f) => q && !fold(f.name).includes(q); // name matches before address matches
  if (!ui.me) return list.sort((a, b) => off(a) - off(b) || (a.cat !== "hospital") - (b.cat !== "hospital") || a.name.localeCompare(b.name));
  list.forEach((f) => (f.km = spot(f) ? kilometres(ui.me, spot(f)) : Infinity));
  return list.sort((a, b) => a.km - b.km);
}
function edges() { // keep framed pins clear of the search bar and sheet
  if (wide()) return { top: 50, bottom: 60, left: 50, right: 80 };
  const tall = $("#map").clientHeight, snap = $(".sheet").dataset.snap;
  return { top: Math.min(172, tall * 0.26), bottom: snap === "peek" ? 230 : tall * 0.5, left: 36, right: 70 };
}
// The visible part of the map, as an offset. easeTo({ padding }) would stick and break the next fitBounds.
const middle = () => { const e = edges(); return [(e.left - e.right) / 2, (e.top - e.bottom) / 2]; };
function fitPlaces(list = placesNow(), move = true) {
  const pts = list.map(spot).filter(Boolean);
  if (!gl || !pts.length) return;
  const box = pts.reduce((b, f) => b.extend([f.lon, f.lat]), new maplibregl.LngLatBounds());
  gl.fitBounds(box, { padding: edges(), maxZoom: 15, duration: move && !calm() ? 600 : 0 });
}
function focusPlace(f) {
  const at = f && spot(f);
  if (!gl || !at) return;
  gl.easeTo({ center: [at.lon, at.lat], zoom: f.lat ? Math.max(gl.getZoom(), 14.5) : 12, offset: middle(), duration: calm() ? 0 : 450 });
}
// MapLibre groups nearby places. Groups and single places are drawn as HTML pins for the part in view.
function paintPins() {
  const source = gl?.getSource("places");
  if (!source) return;
  source.setData({ type: "FeatureCollection", features: located(placesNow()).map((f) => ({ type: "Feature", properties: { id: f.id }, geometry: { type: "Point", coordinates: [f.lon, f.lat] } })) });
  syncPins();
}
function syncPins() {
  if (!gl?.getLayer("places")) return;
  const want = new Map(), box = gl.getBounds();
  for (const { properties: p, geometry: g } of gl.querySourceFeatures("places")) if (box.contains(g.coordinates)) want.set(p.id ?? "group" + p.cluster_id, { p, at: g.coordinates });
  const now = chosen();
  if (now?.lat) want.set(now.id, { p: { id: now.id }, at: [now.lon, now.lat] });
  for (const [id, pin] of pins) if (!want.has(id)) { pin.remove(); pins.delete(id); }
  for (const [id, { p, at }] of want) {
    let pin = pins.get(id);
    if (!pin) {
      const el = document.createElement("button"), f = p.id && facilities.find((x) => x.id === p.id);
      el.type = "button"; el.tabIndex = -1; // the list offers the same places in keyboard order
      if (f) { el.className = "pin"; el.dataset.cat = f.cat; el.dataset.do = "pick:" + f.id; el.innerHTML = put(h`<span>${ic(f.cat)}</span>`); el.setAttribute("aria-label", `${f.name}, ${catName(f.cat)}`); }
      else { el.className = "bunch"; el.dataset.size = p.point_count > 99 ? 3 : p.point_count > 19 ? 2 : 1; el.dataset.do = `spread:${p.cluster_id}:${at[0]}:${at[1]}`; el.innerHTML = put(h`<span class="num">${p.point_count}</span>`); el.setAttribute("aria-label", t(`${p.point_count} places. Zoom in`, `${p.point_count} lugar. Lumapit`, `${p.point_count} ka lugar. Duola`)); }
      pin = new maplibregl.Marker({ element: el, anchor: f ? "bottom" : "center" }).setLngLat(at).addTo(gl);
      pins.set(id, pin);
    }
    if (p.id) pin.getElement().setAttribute("aria-pressed", String(p.id === picked));
  }
}
let mePin = null;
function paintMe() {
  mePin?.remove(); mePin = null;
  if (gl && ui.me) mePin = new maplibregl.Marker({ element: Object.assign(document.createElement("div"), { className: "me" }) }).setLngLat([ui.me.lon, ui.me.lat]).addTo(gl);
}
function mapStatus(state) {
  mapState = state;
  clearTimeout(mapTimer);
  $("#mapmsg").innerHTML = state === "load" ? put(h`<div class="skeleton"></div><p class="vh">${t("Loading map", "Nilo-load ang mapa", "Gi-load ang mapa")}</p>`)
    : state === "fail" ? put(h`<div class="map-note" role="status"><h2>${t("The map can’t load", "Hindi ma-load ang mapa", "Dili ma-load ang mapa")}</h2><p>${t("Check your connection. The list of places still works without it.", "Tingnan ang koneksiyon. Gumagana pa rin ang listahan ng mga lugar kahit wala ito.", "Tan-awa ang imong koneksiyon. Mogana gihapon ang listahan sa mga lugar bisan wala kini.")}</p>${btn("mapRetry", t("Try again", "Subukan muli", "Sulayi pag-usab"), "primary")}</div>`) : "";
  document.querySelectorAll("#tools .needs-map").forEach((b) => (b.disabled = state !== "on"));
}
async function startMap() {
  if (gl) { gl.resize(); return; }
  mapStatus("load");
  // Tiles are the only network request this app makes by itself.
  mapTimer = setTimeout(() => mapState === "load" && stopMap("fail"), 15000);
  try {
    if (navigator.onLine === false) throw new Error("offline");
    await loadGl();
    if (route.name !== "map") return mapStatus("off");
    gl = new maplibregl.Map({ container: "map", style: mapStyle(), center: [122.6, 12.2], zoom: 5, minZoom: 3.5, maxZoom: 18, attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, fadeDuration: calm() ? 0 : 200, locale: { "Map.Title": t("Map of clinics and hospitals", "Mapa ng mga klinika at ospital", "Mapa sa mga klinika ug ospital") } });
    gl.touchZoomRotate.disableRotation();
    gl.addControl(new maplibregl.AttributionControl({ compact: false }), "bottom-right");
    const mine = gl;
    mine.on("load", () => { if (gl === mine) { mapStatus("on"); paintPins(); } });
    mine.on("idle", () => gl === mine && syncPins()); mine.on("moveend", () => gl === mine && syncPins());
let reached = false; // an error before the tile index arrives means there is no map to show
    mine.on("sourcedata", (e) => { if (e.sourceDataType === "metadata") reached = true; });
    mine.on("error", () => { if (gl === mine && !reached) stopMap("fail"); });
    paintPins(); paintMe();
    if (picked && chosen()?.lat) focusPlace(chosen()); else fitPlaces(placesNow(), false);
  } catch { stopMap("fail"); }
}
function stopMap(state = "off") {
  gl?.remove(); gl = null; pins = new Map(); mePin = null;
  mapStatus(state);
}

// ---- Panel
const kmText = (f) => (!ui.me || !Number.isFinite(f.km) ? "" : f.lat ? t(`${f.km.toFixed(1)} km in a straight line`, `${f.km.toFixed(1)} km kung tuwid na linya`, `${f.km.toFixed(1)} km kon tul-id nga linya`) : t(`About ${Math.round(f.km)} km to the town`, `Mga ${Math.round(f.km)} km hanggang sa bayan`, `Mga ${Math.round(f.km)} km hangtod sa lungsod`));
const placeRow = (f) => h`<li><button type="button" class="place" data-do="pick:${f.id}"><span class="badge" data-cat="${f.cat}">${ic(f.cat)}</span><span><b>${f.name}</b><small>${[f.brgy, f.city, ui.map.area ? "" : f.province].filter((x, i, a) => x && a.indexOf(x) === i).join(", ")}</small>${ui.me ? h`<small class="num">${kmText(f)}</small>` : ""}</span>${S.place === f.id ? ic("check") : ic("next")}</button></li>`;
const ISLANDS = { Luzon: "Metro Manila|Abra|Albay|Apayao|Aurora|Bataan|Batanes|Batangas|Benguet|Bulacan|Cagayan|Camarines Norte|Camarines Sur|Catanduanes|Cavite|Ifugao|Ilocos Norte|Ilocos Sur|Isabela|Kalinga|La Union|Laguna|Marinduque|Masbate|Mountain Province|Nueva Ecija|Nueva Vizcaya|Occidental Mindoro|Oriental Mindoro|Palawan|Pampanga|Pangasinan|Quezon|Quirino|Rizal|Romblon|Sorsogon|Tarlac|Zambales", Visayas: "Aklan|Antique|Biliran|Bohol|Capiz|Cebu|Eastern Samar|Guimaras|Iloilo|Leyte|Negros Occidental|Negros Oriental|Northern Samar|Siquijor|Southern Leyte|Western Samar", Mindanao: "Agusan del Norte|Agusan del Sur|Basilan|Bukidnon|Camiguin|Davao de Oro|Davao del Norte|Davao del Sur|Davao Occidental|Davao Oriental|Dinagat Islands|Lanao del Norte|Lanao del Sur|Maguindanao del Norte|Maguindanao del Sur|Misamis Occidental|Misamis Oriental|North Cotabato|Sarangani|South Cotabato|Sultan Kudarat|Sulu|Surigao del Norte|Surigao del Sur|Tawi-Tawi|Zamboanga del Norte|Zamboanga del Sur|Zamboanga Sibugay" };
const opt = (value, now, text = value) => h`<option value="${value}" ${value === now ? new Raw("selected") : ""}>${text}</option>`;
const provincePick = (id, none) => h`<select id="${id}" aria-label="${t("Province", "Probinsiya", "Probinsiya")}"><option value="">${none}</option>${Object.entries(ISLANDS).map(([island, list]) => h`<optgroup label="${island}">${list.split("|").map((p) => opt(p, ui.map.area.split("|")[0]))}</optgroup>`)}</select>`;
function mapTop() {
  const m = ui.map, [province, city = ""] = m.area.split("|");
  const cities = province ? [...new Set(facilities.filter((f) => f.province === province).map((f) => f.city))].sort((a, b) => a.localeCompare(b)) : [];
  return h`<div class="search">${ic("search")}<input id="mq" type="search" value="${m.q}" maxlength="60" autocomplete="off" placeholder="${t("Clinic, hospital or town", "Klinika, ospital o bayan", "Klinika, ospital o lungsod")}" aria-label="${t("Search places", "Maghanap ng lugar", "Pangita og lugar")}"></div>
    <div class="filters" role="group" aria-label="${t("Filter places", "Salain ang mga lugar", "Salaa ang mga lugar")}">${provincePick("area", t("All provinces", "Lahat ng probinsiya", "Tanang probinsiya"))}
    ${cities.length > 1 ? h`<select id="city" aria-label="${t("City or town", "Lungsod o bayan", "Dakbayan o lungsod")}"><option value="">${t("All towns", "Lahat ng bayan", "Tanang lungsod")}</option>${cities.map((c) => opt(c, city))}</select>` : ""}
    ${[["hospital", catName("hospital")], ["clinic", catName("clinic")], ["primary", catName("primary")], ["yakap", "Yakap"]].map(([k, l]) => h`<button type="button" class="chip" data-do="cat:${k}" aria-pressed="${String(m.cat === k)}">${k !== "yakap" ? ic(k) : ""}${l}</button>`)}</div>`;
}
const many = (n) => n.toLocaleString("en-PH");
const lists = () => ext("https://www.philhealth.gov.ph/partners/providers/facilities/accredited/", t("Full PhilHealth lists", "Buong listahan ng PhilHealth", "Tibuok listahan sa PhilHealth"));
function placePanel(f) {
  const facts = [/^Level/.test(f.level) ? t(f.level + " hospital", f.level + " na ospital", f.level + " nga ospital") : f.level || catName(f.cat), f.sector === "G" ? t("Government", "Pampubliko", "Pampubliko") : f.sector === "P" ? t("Private", "Pribado", "Pribado") : "", f.list === "Y" || f.yakap ? "Yakap" : ""].filter(Boolean);
  const num = dial(f.phone), mine = S.place === f.id;
  return h`<div class="stack"><div class="back-link">${btn("unpick", t("All places", "Lahat ng lugar", "Tanang lugar"), "plain", "back")}</div>
    <div class="who"><span class="badge big-badge" data-cat="${f.cat}">${ic(f.cat)}</span><div><h1 tabindex="-1">${f.name}</h1><p class="facts-line">${facts.map((x) => h`<span>${x}</span>`)}</p></div></div>
    <div class="quick">${num ? h`<a href="tel:${num}">${ic("phone")}<span>${t("Call", "Tawagan", "Tawgi")}</span></a>` : ""}<button type="button" data-do="directions:${f.id}">${ic("way")}<span>${t("Directions", "Direksiyon", "Direksiyon")}</span></button><button type="button" data-do="${mine ? "unchoose" : "choose:" + f.id}" aria-pressed="${String(mine)}">${ic(mine ? "check" : "plus")}<span>${mine ? t("Chosen", "Napili", "Napili") : t("Choose", "Piliin", "Pilia")}</span></button></div>
    ${mine ? onward("map") : ""}
    <ul class="lines"><li>${ic("map")}<p>${[f.street, f.brgy, f.city, f.province].filter((x, i, a) => x && a.indexOf(x) === i).join(", ")}${ui.me && kmText(f) ? h`<small class="num">${kmText(f)}. ${t("The road will be longer.", "Mas mahaba ang aktuwal na daan.", "Mas layo ang tinuod nga dalan.")}</small>` : ""}${f.lat ? "" : h`<small>${f.tlat ? t("The map shows the town. We could not confirm the exact spot.", "Bayan ang ipinapakita ng mapa. Hindi namin nakumpirma ang eksaktong lugar.", "Ang lungsod ang gipakita sa mapa. Wala namo makumpirma ang eksaktong lugar.") : t("We could not confirm a map position.", "Hindi namin nakumpirma ang posisyon sa mapa.", "Wala namo makumpirma ang posisyon sa mapa.")}</small>`}</p></li>
    <li>${ic("phone")}<p class="num">${f.phone || t("No phone number is listed.", "Walang nakalistang numero.", "Walay nakalista nga numero.")}${f.phone && !num ? h`<small>${t("Shown as listed. Check it before calling.", "Ipinapakita ayon sa listahan. Suriin bago tumawag.", "Gipakita sumala sa listahan. Susiha sa dili pa motawag.")}</small>` : ""}</p></li></ul>
    ${note("info", h`<p>${t("Call first for a routine visit. Dahon does not know the hours, queues, fees or available beds.", "Tumawag muna para sa karaniwang konsulta. Hindi alam ng Dahon ang oras, pila, bayad o bakanteng kama.", "Tawag una para sa ordinaryong konsulta. Wala kahibalo ang Dahon sa oras, linya, bayad o bakanteng katre.")}</p>`, "warn")}
    <details class="fold sm"><summary>${t("Where this comes from", "Saan ito galing", "Asa ni gikan")}${ic("down")}</summary><div class="stack-s"><p class="small">${t("Name, address and phone", "Pangalan, address at telepono", "Ngalan, address ug telepono")}: ${f.list === "H" ? t("PhilHealth hospital list, 30 Sep 2026", "Listahan ng ospital ng PhilHealth, 30 Set 2026", "Listahan sa ospital sa PhilHealth, 30 Set 2026") : t("PhilHealth Yakap list, 30 Nov 2026", "Listahan ng Yakap ng PhilHealth, 30 Nob 2026", "Listahan sa Yakap sa PhilHealth, 30 Nob 2026")}.</p>
      ${f.lat ? h`<p class="small">${f.auto ? t("Map position: the OpenStreetMap entry with the same name in the same town, matched by computer. Nobody has checked it by hand, so confirm before you travel.", "Posisyon sa mapa: ang entry sa OpenStreetMap na may parehong pangalan sa parehong bayan, itinugma ng computer. Wala pang taong sumuri, kaya kumpirmahin bago bumiyahe.", "Posisyon sa mapa: ang entry sa OpenStreetMap nga parehas og ngalan sa parehas nga lungsod, gitugma sa computer. Wala pay tawo nga misusi, busa kumpirmaha sa dili pa mobiyahe.") : t("Map position: matching OpenStreetMap entry, checked 25 Dec 2026. The pin may not mark the entrance.", "Posisyon sa mapa: katugmang entry sa OpenStreetMap, sinuri 25 Dis 2026. Maaaring hindi sa pasukan nakaturo ang pin.", "Posisyon sa mapa: katugma nga entry sa OpenStreetMap, gisusi 25 Dis 2026. Basin dili sa entrada nakatudlo ang pin.")}</p>` : ""}
      <div>${lists()}</div>${f.osm ? h`<div>${ext("https://www.openstreetmap.org/" + f.osm, "OpenStreetMap")}</div>` : ""}</div></details></div>`;
}
function panel() {
  const f = chosen();
  if (f) return placePanel(f);
  const waiting = facilities.length < 100 && $("#places");
  if (!asked()) return h`${guide("map")}<div class="stack"><div><h1 tabindex="-1">${t("Where are you?", "Nasaan ka?", "Asa ka?")}</h1><p class="soft">${t("Start with your area. Then pick a place.", "Magsimula sa lugar mo. Saka pumili ng pupuntahan.", "Sugdi sa imong lugar. Unya pagpili og adtoan.")}</p></div>
    ${btn("locate", t("Use my location", "Gamitin ang kinaroroonan ko", "Gamita ang akong nahimutangan"), "primary wide", "locate")}
    <label class="field"><span>${t("Or choose a province", "O pumili ng probinsiya", "O pagpili og probinsiya")}</span>${provincePick("start", t("Choose one", "Pumili ng isa", "Pagpili og usa"))}</label>
    <p class="soft small" role="status">${waiting ? t("Loading the national list…", "Nilo-load ang listahan ng buong bansa…", "Gi-load ang listahan sa tibuok nasod…") : t(`${many(facilities.length)} PhilHealth-accredited hospitals and Yakap clinics nationwide. Not a list of every clinic.`, `${many(facilities.length)} ospital at Yakap clinic na akreditado ng PhilHealth sa buong bansa. Hindi ito listahan ng lahat ng klinika.`, `${many(facilities.length)} ka ospital ug Yakap clinic nga akreditado sa PhilHealth sa tibuok nasod. Dili ni listahan sa tanang klinika.`)}</p>${lists()}</div>`;
  const list = placesNow(), off = list.length - located(list).length, shown = list.slice(0, ui.map.n ?? 25), [province, city] = ui.map.area.split("|");
  return h`${guide("map")}<div class="row end"><h1 tabindex="-1">${city || province || (ui.me ? t("Near you", "Malapit sa iyo", "Duol nimo") : t("Results", "Mga resulta", "Mga resulta"))}</h1><p class="soft small num" role="status">${t(`${many(list.length)} place${list.length === 1 ? "" : "s"}`, `${many(list.length)} lugar`, `${many(list.length)} ka lugar`)}</p></div>
    ${ui.me ? h`<div class="row end"><p class="soft small">${t("Nearest first, straight-line distance", "Pinakamalapit muna, tuwid na distansiya", "Pinakaduol una, tul-id nga gilay-on")}</p>${link("locateOff", t("Turn off location", "Patayin ang location", "Palonga ang location"))}</div>` : ""}
    ${list.length ? h`<ul class="places">${shown.map(placeRow)}</ul>` : h`<div class="stack note">${ic("search")}<div><h2>${t("No listed place matches", "Walang tumugmang lugar", "Walay lugar nga mitugma")}</h2><p>${waiting ? t("The national list is still loading.", "Nilo-load pa ang listahan ng buong bansa.", "Gi-load pa ang listahan sa tibuok nasod.") : t("Other clinics may still be nearby. Clear the filters or check the full PhilHealth lists.", "Maaaring may iba pang klinika sa malapit. Alisin ang mga filter o tingnan ang buong listahan ng PhilHealth.", "Basin naa pay ubang klinika sa duol. Tangtanga ang mga filter o tan-awa ang tibuok listahan sa PhilHealth.")}</p>${btn("clearMap", t("Clear filters", "Alisin ang mga filter", "Tangtanga ang mga filter"))}</div></div>`}
    <div class="stack-s">${list.length > shown.length ? btn("more", t(`Show ${Math.min(25, list.length - shown.length)} more`, `Magpakita pa ng ${Math.min(25, list.length - shown.length)}`, `Pakita pa og ${Math.min(25, list.length - shown.length)}`), "wide", "down") : ""}
    ${off ? h`<p class="soft small">${t(`${many(off)} of these have no pin because their exact position is unconfirmed.`, `${many(off)} sa mga ito ang walang pin dahil hindi kumpirmado ang eksaktong posisyon.`, `${many(off)} niini ang walay pin kay wala makumpirma ang eksaktong posisyon.`)}</p>` : ""}${lists()}${onward("map")}</div>`;
}
function snap(to) {
  const sheet = $(".sheet"), grip = $(".grip");
  sheet.dataset.snap = to;
  grip.setAttribute("aria-expanded", String(to !== "peek"));
  grip.setAttribute("aria-label", to === "full" ? t("Show the map", "Ipakita ang mapa", "Ipakita ang mapa") : t("Show more of the list", "Palakihin ang listahan", "Padak-a ang listahan"));
}
function paintPanel(focus) {
  $(".sheet .body").innerHTML = put(panel());
  if (focus) { fade($(".sheet .body")); $(".sheet .body").scrollTop = 0; $(".sheet h1").focus({ preventScroll: true }); }
}
function paintMap(fresh) {
  $(".map-top").innerHTML = put(mapTop());
  $("#tools").innerHTML = put(h`${[["zoom:1", "plus", t("Zoom in", "Palakihin", "Padak-a"), 1], ["zoom:-1", "minus", t("Zoom out", "Paliitin", "Pagamya"), 1], ["fit", "fit", t("Show all results", "Ipakita ang lahat ng resulta", "Ipakita ang tanang resulta"), 1], ["locate", "locate", t("Use my location", "Gamitin ang kinaroroonan ko", "Gamita ang akong nahimutangan")]].map(([a, i, l, need]) => h`<button type="button" class="icon-btn ${need ? "needs-map" : ""}" data-do="${a}" aria-label="${l}" title="${l}" ${a === "locate" ? new Raw(`aria-pressed="${!!ui.me}"`) : ""}>${ic(i)}</button>`)}`);
  if (fresh) snap(picked || !asked() ? "half" : "peek"); else snap($(".sheet").dataset.snap);
  paintPanel(); paintPins(); paintMe();
  if (mapState !== "off") mapStatus(mapState);
}
function filterMap() { paintPanel(); paintPins(); const list = placesNow(); if (list.length) fitPlaces(list); }
function pick(id) {
  picked = id;
  if (!wide()) snap("half");
  paintPanel(true); paintPins(); focusPlace(chosen());
}
// Tabbing into the list opens it, so focus never lands below the screen edge.
function openOnFocus(e) { if (!wide() && $(".sheet").dataset.snap === "peek" && e.target.matches(":focus-visible:not(h1)")) snap("half"); }
function dragSheet(grip) {
  let y0 = 0, from = 0, moved = false;
  const sheet = $(".sheet"), offset = () => new DOMMatrixReadOnly(getComputedStyle(sheet).transform).m42;
  grip.onpointerdown = (e) => { if (wide()) return; y0 = e.clientY; from = offset(); moved = false; grip.setPointerCapture(e.pointerId); };
  grip.onpointermove = (e) => {
    if (!grip.hasPointerCapture(e.pointerId)) return;
    if (Math.abs(e.clientY - y0) > 6) { moved = true; sheet.classList.add("drag"); }
    if (moved) sheet.style.transform = `translateY(${Math.max(0, from + e.clientY - y0)}px)`;
  };
  grip.onpointerup = grip.onpointercancel = () => {
    if (!moved) return;
    const tall = sheet.clientHeight, y = offset(), stops = { full: 0, half: tall * 0.46, peek: tall - 210 };
    sheet.classList.remove("drag"); sheet.style.transform = "";
    snap(Object.entries(stops).sort((a, b) => Math.abs(a[1] - y) - Math.abs(b[1] - y))[0][0]);
  };
  grip.onclick = () => { if (moved) { moved = false; return; } snap({ peek: "half", half: "full", full: "peek" }[sheet.dataset.snap]); };
}
function directionsUrl(f, provider, me) {
  const to = f.lat ? `${f.lat},${f.lon}` : `${f.name}, ${f.street}, ${f.city}, ${f.province}`;
  const from = me ? `${me.lat.toFixed(5)},${me.lon.toFixed(5)}` : "";
  if (provider === "osm") return "https://www.openstreetmap.org/directions?" + new URLSearchParams({ from, to });
  return "https://www.google.com/maps/dir/?" + new URLSearchParams({ api: "1", ...(from && { origin: from }), destination: to });
}
