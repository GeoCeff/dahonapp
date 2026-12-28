"use strict";
const $ = (s) => document.querySelector(s);
const view = $("#view"), modal = $("dialog"), toastBox = $("#toast");
$("#garden").innerHTML = put([art("bayabas"), art("sambong")]); // plant plates behind every page, see style.css
let onConfirm = null, toastTimer = 0, undo = null, opener = null;

// ---- Rendering and navigation. The address bar shows only a section name;
// which plant, place or medicine is open stays in history.state.
function render({ focus = true, dir = "" } = {}) {
  const marks = [".tabs", "#nav"].map((box) => [box, $(box + " [aria-current]")?.getBoundingClientRect()]);
  document.documentElement.lang = langs[lang][0];
  document.title = "Dahon";
  $(".top").innerHTML = put(top_());
  $("#nav").innerHTML = put(nav());
  $("#nav").setAttribute("aria-label", t("Main", "Pangunahing menu", "Panguna nga menu"));
  $(".skip").textContent = t("Skip to content", "Lumaktaw sa nilalaman", "Laktaw sa sulod");
  const onMap = route.name === "map";
  view.hidden = onMap;
  $("#stage").hidden = !onMap;
  document.body.classList.toggle("doctor", route.name === "doctor");
  if (onMap) { view.replaceChildren(); paintMap(focus); startMap(); loadPlaces().catch(() => {}); }
  else {
    if (gl) stopMap();
    view.innerHTML = put(h`<div class="enter ${dir}">${pages[route.name]()}</div>${route.name === "doctor" ? "" : footer()}`);
    if (!focus) view.firstElementChild.classList.remove("enter");
    capsule.mount($("#capsule"));
  }
  if (focus) { scrollTo(0, 0); $(onMap ? ".sheet h1" : "#view h1")?.focus({ preventScroll: true }); }
  marks.forEach(([box, from]) => glide($(box + " [aria-current]"), from));
}
// ---- Motion that needs the old position. Everything else is in style.css.
function glide(el, from) { // slide a highlight from the previous tab to this one
  const to = el?.getBoundingClientRect();
  if (!from?.width || !to?.width || calm() || (from.x === to.x && from.y === to.y)) return;
  el.animate([{ transform: `translate(${from.x - to.x}px, ${from.y - to.y}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.22, 1, .36, 1)", pseudoElement: "::before" });
}
function fade(el, x = 0) { if (el && !calm()) el.animate([{ opacity: 0, transform: `translateX(${x}px)` }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out" }); }
// Let a menu finish closing before its page changes underneath it.
const menuStyled = CSS.supports("appearance", "base-select");
const afterMenu = (fn, at = route) => (menuStyled && !calm() ? setTimeout(() => at === route && fn(), 150) : fn()); // skipped if they have already left the screen
const needsOk = { step: "visit", rxform: "rx", sched: "rx", rxview: "rx" };
function valid(r) {
  if (!pages[r.name] && r.name !== "map") return { name: "home" };
  if (needsOk[r.name] && !S.ok) return { name: "gate", id: needsOk[r.name], next: r };
  if (r.name === "step" && !steps[+r.id]) return { name: "visit" };
  if (r.name === "plant" && !library.some((p) => p.id === r.id)) return { name: "plants" };
  if (["rxview", "sched"].includes(r.name) && !S.rx.some((x) => x.id === r.id)) return { name: "rx" };
  if (r.name === "rxform" && !ui.form) return { name: "rx" };
  if (r.name === "doctor" && !progress(S.visit)) return { name: "summary" };
  return r;
}
function enter(r) { // prepare per-screen drafts
  ui.errors = {}; ui.hidden = false;
  if (r.name === "step") {
    const s = steps[+r.id];
    ui.item = s.list && !S.visit[s.id].items.length ? { step: s.id, at: -1, values: {} } : null;
  } else ui.item = null;
  if (r.name === "sched") {
    const now = active(S.rx.find((x) => x.id === r.id));
    ui.sched = now ? { ...now, times: [...now.times], week: [...now.week], sure: false, source: "" } : { times: [""], mode: "daily", every: 0, week: [], start: localDate(), end: "", source: "", sure: false };
  }
  if (r.name === "doctor") S.seen = true;
  if (r.name === "map") picked = r.id || S.place || "";
}
function go(name, id = "", { replace = false } = {}) {
  keepDraft();
  route = valid({ name, id });
  enter(route);
  const depth = (history.state?.depth ?? 0) + (replace ? 0 : 1);
  history[replace ? "replaceState" : "pushState"]({ ...route, depth }, "", "#" + route.name);
  render();
  save();
}
addEventListener("popstate", (e) => {
  keepDraft();
  modal.open && modal.close();
  route = valid(e.state?.name ? { name: e.state.name, id: e.state.id, next: e.state.next } : { name: "home" });
  enter(route);
  render({ dir: "back" });
  save();
});
const home_ = { step: "visit", plant: "plants", evidence: "plants", rxview: "rx", rxform: "rx", sched: "rx", doctor: "summary" };
function goBack() { if ((history.state?.depth ?? 0) > 0) history.back(); else go(home_[route.name] ?? "home", "", { replace: true }); }

// ---- Feedback
function toast(message, undoable) {
  clearTimeout(toastTimer);
  toastBox.classList.remove("out");
  undo = undoable ?? null;
  toastBox.innerHTML = "";
  toastBox.innerHTML = put(h`<span>${message}</span>${undo ? h`<button type="button" data-do="undo">${t("Undo", "Bawiin", "Bawia")}</button>` : ""}`);
  toastTimer = setTimeout(hush, undo ? 9000 : 5000);
}
function hush() {
  clearTimeout(toastTimer); undo = null;
  toastBox.classList.add("out");
  toastTimer = setTimeout(() => { toastBox.innerHTML = ""; toastBox.classList.remove("out"); }, 180);
}
function change(message, fn) { // reversible edit
  const before = JSON.stringify(S);
  fn();
  toast(message, () => { S = JSON.parse(before); enter(route = valid(route)); render({ focus: false }); save(); });
  save();
}
function ask(body, actions = [], confirm = null) {
  opener = document.activeElement?.dataset?.do;
  onConfirm = confirm;
  modal.innerHTML = put(h`${body}<div class="acts">${actions}${btn("close", confirm ? t("Cancel", "Kanselahin", "Kanselahon") : t("Close", "Isara", "Sirad-i"), confirm ? "" : "plain")}</div>`);
  modal.showModal();
}
modal.addEventListener("close", () => {
  if (modal.open) return; // a late event from the previous dialog must not disarm the one now showing
  onConfirm = null;
  if (opener) [...document.querySelectorAll("[data-do]")].find((e) => e.dataset.do === opener)?.focus({ preventScroll: true });
  opener = null;
});
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

// ---- Saving. Plain text never reaches storage, only the sealed box does.
let saveTimer = 0, saving = Promise.resolve();
function save() {
  if (!ui.key) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 250);
}
function flush() {
  clearTimeout(saveTimer);
  if (!ui.key) return saving;
  const key = ui.key, copy = JSON.parse(JSON.stringify(S));
  if (key.auto && !stored() && JSON.stringify(copy) === JSON.stringify(blank())) return saving; // nothing to keep yet
  return (saving = saving.then(async () => {
    try { const box = await seal(copy, key); if (ui.key === key && !(key.auto && stored() && !isAuto(stored()))) localStorage.setItem(VAULT, box); }
    catch { if (ui.key === key) toast(t("Could not save on this device. Make a backup file.", "Hindi na-save sa device. Gumawa ng backup file.", "Wala ma-save niining device. Paghimo og backup file.")); }
  }));
}
const FRESH = "dahon-fresh";
const stored = () => { try { return localStorage.getItem(VAULT); } catch { return null; } };
function forget() { // drop everything readable from memory
  S = blank(); picked = ""; undo = null; toastBox.innerHTML = ""; clearTimeout(toastTimer); clearTimeout(saveTimer);
  Object.assign(ui, { item: null, form: null, sched: null, follow: null, me: null, date: "", errors: {}, remind: false, q: "", topic: "", symptom: "", map: { q: "", cat: "", area: "" }, hidden: false });
  onConfirm = null; if (modal.open) modal.close(); modal.replaceChildren();
}
async function lock(message) {
  if (ui.key?.auto) return; // only a passphrase can lock
  keepDraft(); await flush();
  ui.key = null; ui.locked = !!stored();
  forget(); go("home", "", { replace: true });
  if (message) toast(message);
}
let lastTouch = Date.now();
for (const type of ["pointerdown", "keydown"]) addEventListener(type, () => (lastTouch = Date.now()), { passive: true, capture: true });
setInterval(() => { if (ui.key && !ui.key.auto && Date.now() - lastTouch > 300000) lock(t("Locked after five minutes.", "Na-lock matapos ang limang minuto.", "Na-lock human sa lima ka minuto.")); }, 5000);
addEventListener("visibilitychange", () => { if (document.hidden) { keepDraft(); flush(); } else if (ui.key && Date.now() - lastTouch > 300000) lock(); });
addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
// Another tab saved or erased the same copy. Stop here instead of overwriting it.
addEventListener("storage", (e) => {
  if (e.key !== VAULT && e.key !== null && !(e.key === FRESH && !e.newValue)) return;
  if (ui.key?.auto && (!stored() || isAuto(stored()))) return adoptAuto();
  if (ui.key) { ui.key = null; ui.locked = !!stored(); forget(); go("home", "", { replace: true }); toast(t("Your plan was opened in another tab.", "Binuksan ang plano mo sa ibang tab.", "Giablihan ang imong plano sa laing tab.")); if (!stored()) adoptAuto(); }
  else { ui.locked = !!stored() && !isAuto(stored()); if (!ui.locked) return adoptAuto(); if (["home", "more"].includes(route.name)) render({ focus: false }); }
});

// Read the copy this browser keeps for itself, or start one.
async function adoptAuto() {
  const text = stored();
  try {
    const key = await deviceKey();
    S = text ? clean(await openAuto(text, key)) : blank(); ui.key = key;
  } catch { ui.key = null; S = blank(); if (text) toast(t("The saved notes could not be opened.", "Hindi mabuksan ang naka-save na tala.", "Dili maablihan ang na-save nga nota.")); }
  route = valid(route); enter(route); if (ui.ready) render({ focus: false });
}
async function freshStart() {
  ui.key = null; ui.locked = false; // an unfinished save checks ui.key and stops
  try { localStorage.removeItem(VAULT); } catch {}
  forget(); go("home", "", { replace: true });
  await dropDeviceKey();
  ui.key = vaultReady() ? await deviceKey().catch(() => null) : null;
  try { localStorage.setItem(FRESH, "1"); localStorage.removeItem(FRESH); } catch {} // other tabs now read the new key
  save(); if (route.name === "home") render({ focus: false });
}

function download(text, name, type) {
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// ---- Interview drafts
function keepDraft() {
  const d = ui.item;
  if (!d) return;
  const s = steps.find((x) => x.id === d.step), first = s.fields[0].k;
  if (d.at < 0 && has(s.fields[0], d.values[first])) { addItem(s, d); ui.item = null; }
}
function addItem(s, d) {
  const a = S.visit[s.id], values = Object.fromEntries(Object.entries(d.values).map(([k, v]) => [k, typeof v === "string" ? clip(v).trim() : v]));
  a.items[d.at < 0 ? a.items.length : d.at] = values;
  a.s = "yes"; S.seen = false;
}
function commitItem() { // true when there is nothing left unsaved
  const d = ui.item;
  if (!d) return true;
  const s = steps.find((x) => x.id === d.step);
  if (!filled(s, d.values)) return true;
  if (!has(s.fields[0], d.values[s.fields[0].k])) {
    ui.errors = { [s.fields[0].k]: t("Write a name or short description first, or clear the other boxes.", "Maglagay muna ng pangalan o maikling paglalarawan, o linisin ang ibang kahon.", "Pagbutang una og ngalan o mubong paghulagway, o limpyohi ang ubang kahon.") };
    render({ focus: false }); $("#i-" + s.fields[0].k).focus();
    return false;
  }
  addItem(s, d); ui.item = null; ui.errors = {};
  return true;
}
function refreshStep() {
  const s = steps[+route.id];
  $(".alts").innerHTML = put(altChips(s, S.visit[s.id]));
  $("#nextslot").innerHTML = put(nextButton());
}
function readField(el, s, values) {
  const f = s.fields.find((x) => x.k === el.dataset.field);
  if (f.type === "multi") values[f.k] = [...view.querySelectorAll(`[data-field="${f.k}"]:checked`)].map((x) => +x.value);
  else if (f.type === "choice" || f.type === "scale") values[f.k] = +el.value;
  else values[f.k] = el.value;
}

// ---- Actions
const newId = () => crypto.getRandomValues(new Uint32Array(2)).join("-");
const act = {
  go: (name, ...id) => { if (modal.open) modal.close(); if (name === "rx" && id[0] === "today") ui.date = ""; go(name, id.join(":")); },
  back: goBack,
  skip: () => { $(route.name === "map" ? ".sheet h1" : "#view h1")?.focus(); },
  home: () => go("home"),
  lang(to) {
    const open = [...view.querySelectorAll("details")].map((d) => d.open), y = scrollY, asked = route.name === "plant" ? plantQuestions(library.find((p) => p.id === route.id)) : [];
    lang = +to; ui.errors = {}; try { localStorage.setItem("dahon-lang", lang); } catch {}
    render({ focus: false });
    view.querySelectorAll("details").forEach((d, i) => (d.open = !!open[i]));
    scrollTo(0, y); fade(route.name === "map" ? $(".sheet .body") : view.firstElementChild); fade($("#nav")); $("#lang").focus({ preventScroll: true });
  },
  help() {
    ask(h`<div class="stack"><h2 id="dlg">${t("Emergency help", "Tulong sa emergency", "Tabang sa emergency")}</h2><p>${t("If you think this may be an emergency, get help now. Do not finish the form, read about herbs or look for a place on the map first.", "Kung sa tingin mo ay emergency ito, humingi agad ng tulong. Huwag munang tapusin ang form, magbasa tungkol sa halaman o maghanap sa mapa.", "Kon sa imong hunahuna emergency ni, pangayo dayon og tabang. Ayaw una humana ang form, pagbasa bahin sa tanom o pagpangita sa mapa.")}</p>
      <a class="call" href="tel:911">${ic("phone")}${t("Call 911", "Tumawag sa 911", "Tawag sa 911")}</a><p class="soft small">${t("Your phone will ask before calling. Dahon does not call, track or assess anyone.", "Magtatanong muna ang telepono bago tumawag. Hindi tumatawag, sumusubaybay o sumusuri ang Dahon.", "Mangutana una ang imong telepono sa dili pa motawag. Dili motawag, mosubay o mosusi ang Dahon.")}</p>${ext("https://ehotlines.e.gov.ph/", t("Official Philippine emergency hotlines", "Opisyal na emergency hotline ng Pilipinas", "Opisyal nga emergency hotline sa Pilipinas"))}</div>`);
  },
  close: () => modal.close(),
  confirm: () => { const fn = onConfirm; onConfirm = null; modal.close(); fn?.(); },
  undo: () => { const fn = undo; hush(); fn?.(); },
  start: () => go("step", String(Math.max(0, steps.findIndex((s) => !S.visit[s.id].s)))),
  agree() { S.ok = true; const next = route.next ?? { name: route.id }; if (next.name === "rxform") return act.rxNew(true); go(next.name, next.id, { replace: true }); },
  mika() {
    const fill = () => { const place = S.place; if (progress(S.visit)) S.visit = blank().visit; mikaVisit(S, lang); S.place = place; S.passed = {}; go("home", "", { replace: route.name === "gate" }); toast(t("Mika’s example is ready. She is invented.", "Handa na ang halimbawa ni Mika. Gawa-gawa lang siya.", "Andam na ang pananglitan ni Mika. Hinimo-himo ra siya.")); };
    if (progress(S.visit)) ask(h`<h2 id="dlg">${t("Replace your answers with Mika’s?", "Palitan ng kay Mika ang mga sagot mo?", "Ilisan sa kang Mika ang imong mga tubag?")}</h2>`, [btn("confirm", t("Replace", "Palitan", "Ilisi"), "primary")], fill); else fill();
  },
  // interview
  alt(kind) {
    const s = steps[+route.id], a = S.visit[s.id];
    const apply = () => { S.visit[s.id] = a.s === kind ? { s: "", v: {}, items: [] } : { s: kind, v: {}, items: [] }; S.seen = false; ui.item = s.list ? { step: s.id, at: -1, values: {} } : null; };
    const had = a.s === "yes" || (ui.item && filled(s, ui.item.values));
    if (had) { keepDraft(); change(t("Your earlier answer was removed.", "Inalis ang nauna mong sagot.", "Gitangtang ang imong naunang tubag."), apply); } else { apply(); save(); }
    render({ focus: false }); $(`[data-do="alt:${kind}"]`).focus();
  },
  next() {
    if (!commitItem()) return;
    const i = +route.id, a = S.visit[steps[i].id];
    if (!a.s) a.s = "skip";
    i === steps.length - 1 ? go("home") : go("step", String(i + 1));
  },
  itemNew() { ui.item = { step: steps[+route.id].id, at: -1, values: {} }; render({ focus: false }); $("form [data-field]").focus(); },
  itemEdit(k) { if (!commitItem()) return; const s = steps[+route.id]; ui.item = { step: s.id, at: +k, values: { ...S.visit[s.id].items[k] } }; render({ focus: false }); $("form [data-field]").focus(); },
  itemCancel() { ui.item = null; ui.errors = {}; render({ focus: false }); $("[data-do=itemNew]")?.focus(); },
  itemDrop(k) {
    const s = steps[+route.id], a = S.visit[s.id];
    change(t("Removed.", "Naalis.", "Natangtang."), () => { a.items.splice(+k, 1); if (!a.items.length) a.s = ""; S.seen = false; ui.item = a.items.length ? null : { step: s.id, at: -1, values: {} }; });
    render({ focus: false }); $("[data-do=itemNew], form [data-field]").focus();
  },
  // plants
  shelf(x) { ui.shelf = x; if (route.name !== "plants") return go("plants"); render({ focus: false }); fade($("#plants")); $(".shelf-tabs [aria-current]").focus({ preventScroll: true }); },
  topic(x) { ui.topic = x; render({ focus: false }); fade($("#plants")); $("#topic").focus(); },
  jump(id) { const el = $("#p-" + id); el.open = true; el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); el.querySelector("summary").focus({ preventScroll: true }); },
  look(id, i) {
    const body = lookAt(library.find((x) => x.id === id), +i), turn = document.activeElement?.closest(".flip") && document.activeElement.getAttribute("aria-label");
    if (!modal.open) return ask(body);
    modal.innerHTML = put(h`${body}<div class="acts">${btn("close", t("Close", "Isara", "Sirad-i"), "plain")}</div>`); fade($("dialog .big"));
    [...modal.querySelectorAll(".flip button")].find((b) => b.getAttribute("aria-label") === turn)?.focus();
  },
  // Leaving a stage without finishing it counts as skipping it, so Home offers the next one.
  pass(key) { S.passed[key] = true; save(); const list = stages(), to = list[route.name === "home" ? nextStage(list) : list.findIndex((s) => s.key === key) + 1]; to && route.name !== "home" ? act.go(...to.to.split(":")) : render(); },
  spot(n) { const box = view.querySelector(`[data-field=spots][value="${n}"]`); box.checked = !box.checked; box.dispatchEvent(new Event("input", { bubbles: true })); },
  clearPlants() { ui.q = ui.topic = ""; render({ focus: false }); $("#q").focus(); },
  ask(id, i) {
    const q = plantQuestions(library.find((p) => p.id === id))[i], a = S.visit.questions, at = a.items.findIndex((x) => x.text === q);
    if (at >= 0) change(t("Question removed.", "Inalis ang tanong.", "Gitangtang ang pangutana."), () => { a.items.splice(at, 1); if (!a.items.length) a.s = ""; S.seen = false; });
    else change(t("Added to your questions for the doctor.", "Naidagdag sa mga tanong sa doktor.", "Nadugang sa imong mga pangutana sa doktor."), () => { a.items.push({ text: q }); a.s = "yes"; S.seen = false; });
    const open = [...view.querySelectorAll("details")].map((d) => d.open), y = scrollY;
    render({ focus: false }); view.querySelectorAll("details").forEach((d, k) => (d.open = open[k])); scrollTo(0, y);
    $(`[data-do="ask:${id}:${i}"]`).focus({ preventScroll: true });
  },
  // summary
  hide() { ui.hidden = !ui.hidden; render(); },
  export(kind) {
    const warn = kind === "copy" ? t("Copied text can be read by other apps and may sync through your clipboard.", "Mababasa ng ibang app ang kinopyang teksto at maaaring mag-sync sa clipboard.", "Mabasa sa ubang app ang gikopyang teksto ug basin mo-sync sa imong clipboard.")
      : kind === "text" ? t("The file is not encrypted. Anyone who can open your downloads can read it.", "Hindi naka-encrypt ang file. Mababasa ito ng sinumang makapagbubukas ng downloads mo.", "Dili naka-encrypt ang file. Mabasa kini ni bisan kinsa nga makaabli sa imong downloads.")
        : t("A printer or PDF keeps its own copy, and shared printers may store it.", "May sariling kopya ang printer o PDF, at maaaring maiwan ito sa printer na pinaghahatian.", "May kaugalingong kopya ang printer o PDF, ug basin mabilin kini sa printer nga ginagamit sa daghan.");
    ask(h`<div class="stack"><h2 id="dlg">${{ print: t("Print or save as PDF?", "I-print o i-save na PDF?", "I-print o i-save nga PDF?"), copy: t("Copy the summary?", "Kopyahin ang buod?", "Kopyahon ang summary?"), text: t("Save as a text file?", "I-save bilang text file?", "I-save isip text file?") }[kind]}</h2><p>${warn}</p><p>${t("Dahon cannot delete copies outside this page.", "Hindi mabubura ng Dahon ang mga kopyang nasa labas ng pahinang ito.", "Dili mapapas sa Dahon ang mga kopya nga naa sa gawas niining panid.")}</p></div>`, [btn("confirm", t("Continue", "Ituloy", "Padayon"), "primary")], async () => {
      const text = summary(S, lang, nice(localDate()));
      if (kind === "print") { if (route.name !== "doctor") go("doctor"); setTimeout(() => window.print(), 60); }
      else if (kind === "text") { download(text, "dahon-tala.txt", "text/plain;charset=utf-8"); toast(t("Text file requested. Check your downloads.", "Hiniling ang text file. Tingnan ang downloads.", "Gihangyo ang text file. Tan-awa ang downloads.")); }
      else try { await navigator.clipboard.writeText(text); toast(t("Copied.", "Nakopya.", "Nakopya.")); } catch { toast(t("Copying is blocked here. Save a text file instead.", "Naka-block ang pagkopya rito. I-save na lang bilang text file.", "Gibabagan ang pagkopya dinhi. I-save na lang isip text file.")); }
    });
  },
  // map
  pick: (id) => { if (route.name === "map") pick(id); },
  unpick() { const was = picked; picked = ""; paintPanel(); paintPins(); $(`.sheet [data-do="pick:${was}"]`)?.focus(); },
  choose(id) { change(t("Place chosen for your visit.", "Napili ang lugar para sa konsulta.", "Napili ang lugar para sa imong konsulta."), () => (S.place = id)); paintPanel(); $(".quick [data-do=unchoose]").focus(); },
  unchoose() { const id = S.place; change(t("Choice removed.", "Inalis ang pinili.", "Gitangtang ang napili."), () => (S.place = "")); paintPanel(); $(`[data-do="choose:${id}"]`)?.focus(); },
  cat(k) { ui.map.cat = ui.map.cat === k ? "" : k; picked = ""; $(".map-top").innerHTML = put(mapTop()); filterMap(); $(`[data-do="cat:${k}"]`).focus(); },
  area(v, focus = "area") { ui.map.area = v; ui.map.q = ""; ui.map.n = 25; picked = ""; $(".map-top").innerHTML = put(mapTop()); filterMap(); if (!wide()) snap("half"); fade($(".sheet .body")); $("#" + focus)?.focus(); },
  more() { const n = ui.map.n ?? 25; ui.map.n = n + 25; paintPanel(); document.querySelectorAll(".sheet .place")[n]?.focus(); },
  spread(id, lon, lat) { gl?.getSource("places").getClusterExpansionZoom(+id).then((zoom) => gl?.easeTo({ center: [+lon, +lat], zoom: Math.max(zoom + .3, gl.getZoom() + 1.5), offset: middle(), duration: calm() ? 0 : 450 })).catch(() => {}); },
  clearMap() { ui.map = { q: "", cat: "", area: "" }; $(".map-top").innerHTML = put(mapTop()); filterMap(); $("#mq").focus(); },
  zoom: (n) => gl?.[+n > 0 ? "zoomIn" : "zoomOut"]({ duration: calm() ? 0 : 200 }),
  fit: () => fitPlaces(),
  mapRetry: () => { stopMap(); startMap(); },
  locate() {
    if (ui.me) return act.locateOff();
    ask(h`<div class="stack"><h2 id="dlg">${t("Use your location?", "Gamitin ang kinaroroonan mo?", "Gamiton ang imong nahimutangan?")}</h2><p>${t("Dahon uses it on this device to put you on the map and sort places by straight-line distance. It is not saved.", "Gagamitin ito ng Dahon sa device na ito para ipakita ka sa mapa at ayusin ang mga lugar ayon sa tuwid na distansiya. Hindi ito itinatago.", "Gamiton ni sa Dahon niining device aron ipakita ka sa mapa ug han-ayon ang mga lugar sumala sa tul-id nga gilay-on. Dili kini i-save.")}</p><p>${t("Your browser may use its own location service. The map provider can also see which area of the map you view.", "Maaaring gumamit ang browser ng sarili nitong location service. Makikita rin ng map provider kung aling bahagi ng mapa ang tinitingnan mo.", "Basin mogamit ang browser sa kaugalingong location service. Makita pod sa map provider kon asang bahina sa mapa ang imong gitan-aw.")}</p><p class="soft">${t("You can choose an area by hand instead.", "Puwede ka ring pumili ng lugar nang mano-mano.", "Pwede pod ka mopili og lugar nga ikaw mismo.")}</p></div>`, [btn("confirm", t("Allow once", "Payagan ngayon", "Tugoti karon"), "primary", "locate")], () => {
      const fail = (e) => toast(e?.code === 1 ? t("Location is blocked. Choose a province instead.", "Naka-block ang location. Pumili na lang ng probinsiya.", "Gibabagan ang location. Pagpili na lang og probinsiya.") : t("Your location could not be found. Choose an area instead.", "Hindi mahanap ang kinaroroonan mo. Pumili na lang ng lugar.", "Dili makit-an ang imong nahimutangan. Pagpili na lang og lugar."));
      if (!navigator.geolocation) return fail();
      toast(t("Finding your location…", "Hinahanap ang kinaroroonan mo…", "Gipangita ang imong nahimutangan…"));
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        if (route.name !== "map") return;
        ui.me = { lat: coords.latitude, lon: coords.longitude }; picked = "";
        paintMap(false); toast(t("Sorted by straight-line distance.", "Inayos ayon sa tuwid na distansiya.", "Gihan-ay sumala sa tul-id nga gilay-on."));
        gl?.easeTo({ center: [ui.me.lon, ui.me.lat], zoom: 13, offset: middle(), duration: calm() ? 0 : 500 });
      }, fail, { timeout: 12000, maximumAge: 60000 });
    });
  },
  locateOff() { ui.me = null; paintMap(false); toast(t("Location turned off and forgotten.", "Pinatay at kinalimutan na ang location.", "Gipalong ug gikalimtan na ang location.")); },
  directions(id) {
    const f = facilities.find((x) => x.id === id);
    const links = (me) => h`<a class="btn primary wide" target="_blank" rel="noopener noreferrer" href="${directionsUrl(f, "google", me)}">${t("Open Google Maps", "Buksan ang Google Maps", "Ablihi ang Google Maps")}${ic("out")}</a>${f.lat ? h`<a class="btn wide" target="_blank" rel="noopener noreferrer" href="${directionsUrl(f, "osm", me)}">${t("Open OpenStreetMap", "Buksan ang OpenStreetMap", "Ablihi ang OpenStreetMap")}${ic("out")}</a>` : ""}`;
    ask(h`<div class="stack"><h2 id="dlg">${t("Directions to", "Direksiyon papunta sa", "Direksiyon padulong sa")} ${f.name}</h2><p>${f.lat ? t("This opens another site and shares only the facility’s map position. None of your notes are included.", "Magbubukas ito ng ibang site at posisyon lang ng pasilidad ang ibabahagi. Walang kasamang tala mo.", "Moabli kini og laing site ug ang posisyon ra sa pasilidad ang ipaambit. Walay apil sa imong mga nota.") : t("This place has no confirmed pin, so its listed name and address will be searched. Check the result before you go.", "Walang kumpirmadong pin ang lugar na ito kaya hahanapin ang nakalistang pangalan at address. Suriin muna ang resulta bago umalis.", "Walay kumpirmadong pin kining lugara busa pangitaon ang nakalista nga ngalan ug address. Susiha una ang resulta sa dili pa molakaw.")}</p>
      ${ui.me ? h`<label class="check"><input type="checkbox" id="withme">${t("Also share where I am as the starting point", "Ibahagi rin ang kinaroroonan ko bilang simula", "Ipaambit pod ang akong nahimutangan isip sugdanan")}</label>` : h`<p class="soft">${t("You will enter your starting point there.", "Doon mo ilalagay ang panggagalingan mo.", "Didto nimo ibutang ang imong gikanan.")}</p>`}<div class="stack-s" id="dirlinks">${links(null)}</div></div>`);
    $("#withme")?.addEventListener("change", (e) => ($("#dirlinks").innerHTML = put(links(e.target.checked ? ui.me : null))));
  },
  // prescription
  tab: (k) => { go("rx", k, { replace: true }); },
  rxNew(replace) {
    const f = { name: "", strength: "", form: "", directions: "", date: "", prescriber: "", flags: { name: 0, strength: 0, form: 0, directions: 0 } };
    if (!S.ok) { route = { name: "gate", id: "rx", next: { name: "rxform" } }; history.pushState({ ...route, depth: (history.state?.depth ?? 0) + 1 }, "", "#gate"); return render(); }
    ui.form = f; go("rxform", "", { replace: replace === true });
  },
  rxEdit(id) { const r = S.rx.find((x) => x.id === id); ui.form = { ...r, flags: { ...r.flags } }; go("rxform"); },
  rxDrop(id) {
    ask(h`<h2 id="dlg">${t("Remove this medicine?", "Alisin ang gamot na ito?", "Tangtangon kining tambala?")}</h2><p>${t("Its upcoming times are removed. What you already recorded stays in the history.", "Aalisin ang mga susunod nitong oras. Mananatili sa kasaysayan ang mga naitala mo.", "Tangtangon ang mga umaabot nga oras niini. Magpabilin sa kasaysayan ang imong natala.")}</p>`, [btn("confirm", t("Remove", "Alisin", "Tangtanga"), "danger")], () => {
      change(t("Medicine removed.", "Naalis ang gamot.", "Gitangtang ang tambal."), () => (S.rx = S.rx.filter((x) => x.id !== id)));
      go("rx", "list", { replace: true });
    });
  },
  mikaPage() { act.mika(); if (S.mika) go("summary"); },
  mikaRx() { S.ok = true; mikaRx(S, lang, localDate(), zone()); go("rx", "today", { replace: true }); toast(t("Invented medicines added. One is unclear on purpose.", "Idinagdag ang mga imbentong gamot. Sadyang malabo ang isa.", "Gidugang ang mga hinimo-himo nga tambal. Gituyo nga dili klaro ang usa.")); },
  day(n) { ui.date = +n ? addDays(ui.date || localDate(), +n) : ""; if (ui.date === localDate()) ui.date = ""; render({ focus: false }); fade($(".dose")?.parentElement, 14 * Math.sign(+n)); $(`[data-do="day:${n}"]`)?.focus(); },
  openDay(d) { ui.date = d; go("rx", "today"); },
  log(status, ...rest) {
    const key = rest.join(":"), e = eventsOn(S, ui.date || localDate()).find((x) => x.key === key);
    if (!e || e.status || e.date > localDate()) return;
    change({ taken: t("Recorded as taken.", "Naitalang nainom.", "Natala nga nainom."), skipped: t("Recorded as not taken.", "Naitalang hindi nainom.", "Natala nga wala mainom."), unknown: t("Recorded as not sure.", "Naitalang hindi sigurado.", "Natala nga dili sigurado.") }[status], () => S.logs.push({ key, rx: e.rx.id, name: e.rx.name, date: e.date, time: e.time, status, at: localStamp(), tz: zone() }));
    render({ focus: false }); [...document.querySelectorAll("[data-do]")].find((x) => x.dataset.do === "unlog:" + key)?.focus();
    [...document.querySelectorAll(".cell")].find((x) => x.dataset.key === key)?.classList.add("just");
  },
  unlog(...rest) { const key = rest.join(":"); change(t("Entry removed.", "Inalis ang tala.", "Gitangtang ang tala."), () => (S.logs = S.logs.filter((x) => x.key !== key))); render({ focus: false }); [...document.querySelectorAll("[data-do]")].find((x) => x.dataset.do === "log:taken:" + key)?.focus(); },
  timeAdd() { ui.sched.times.push(""); render({ focus: false }); $(`[data-time="${ui.sched.times.length - 1}"]`).focus(); },
  timeDrop(i) { ui.sched.times.splice(+i, 1); render({ focus: false }); $("[data-time]").focus(); },
  schedStop(id) { change(t("Times removed. The history is kept.", "Inalis ang mga oras. Nananatili ang kasaysayan.", "Gitangtang ang mga oras. Nagpabilin ang kasaysayan."), () => setSchedule(S.rx.find((x) => x.id === id), null, localStamp())); render(); },
  rxCal(id) { const items = calendarItems(active(S.rx.find((x) => x.id === id)), localStamp()); act.cal(items); },
  followIcs(id) { const f = S.follows.find((x) => x.id === id); act.cal([{ at: f.date + "T" + (f.time || "08:00") }]); },
  cal(items) {
    if (!items.length) return toast(t("There are no upcoming times to export.", "Walang susunod na oras na mae-export.", "Walay umaabot nga oras nga ma-export."));
    ask(h`<div class="stack"><h2 id="dlg">${t("Save a calendar file?", "I-save ang calendar file?", "I-save ang calendar file?")}</h2><p>${t("It contains only dates, times and the words “Dahon: open your plan”. No medicine names.", "Petsa, oras at mga salitang “Dahon: buksan ang iyong plano” lang ang laman nito. Walang pangalan ng gamot.", "Petsa, oras ug mga pulong nga “Dahon: ablihi ang imong plano” ra ang sulod niini. Walay ngalan sa tambal.")}</p><p>${t("Your calendar app may sync it, and changes made here later will not update it. Remove old entries yourself.", "Maaari itong i-sync ng calendar app mo, at hindi ito magbabago kapag may binago ka rito. Ikaw ang mag-aalis ng mga lumang entry.", "Basin i-sync kini sa imong calendar app, ug dili kini mausab kon naa kay usbon dinhi. Ikaw ang motangtang sa daang mga entry.")}</p></div>`, [btn("confirm", t("Save file", "I-save ang file", "I-save ang file"), "primary", "cal")], () => { download(ics(items, lang), "dahon-plano.ics", "text/calendar;charset=utf-8"); toast(t("Calendar file requested.", "Hiniling ang calendar file.", "Gihangyo ang calendar file.")); });
  },
  followNew() { ui.follow = {}; ui.errors = {}; render({ focus: false }); $("#fd").focus(); },
  followOff() { ui.follow = null; ui.errors = {}; render({ focus: false }); $("[data-do=followNew]").focus(); },
  followDrop(id) { change(t("Date removed.", "Inalis ang petsa.", "Gitangtang ang petsa."), () => (S.follows = S.follows.filter((x) => x.id !== id))); render({ focus: false }); $("[data-do=followNew]")?.focus(); },
  noteDrop(id) { change(t("Note removed.", "Inalis ang tala.", "Gitangtang ang nota."), () => (S.notes = S.notes.filter((x) => x.id !== id))); render({ focus: false }); $("#nt").focus(); },
  async remind() {
    if (ui.remind) { ui.remind = false; render({ focus: false }); return $("[data-do=remind]").focus(); }
    const ok = "Notification" in window && (await Notification.requestPermission().catch(() => "denied")) === "granted";
    ui.remind = ok; reminded = localStamp();
    toast(ok ? t("Reminders are on while Dahon stays open.", "Naka-on ang paalala habang bukas ang Dahon.", "Naka-on ang pahinumdom samtang abli ang Dahon.") : t("This browser did not allow notifications. Use the calendar file instead.", "Hindi pinayagan ng browser ang notification. Gamitin na lang ang calendar file.", "Wala motugot ang browser sa notification. Gamita na lang ang calendar file."));
    if (route.name === "rx") { render({ focus: false }); $("[data-do=remind]")?.focus(); }
  },
  // privacy
  lockNow: () => lock(t("Locked.", "Naka-lock na.", "Naka-lock na.")),
  async backup() { download(await seal(S, ui.key), "dahon-backup.dahon", "application/json"); toast(t("Encrypted backup requested. It opens with the same passphrase.", "Hiniling ang encrypted backup. Mabubuksan ito gamit ang parehong passphrase.", "Gihangyo ang encrypted backup. Maablihan kini sa parehong passphrase.")); },
  erase: () => act.reset(),
  reset() {
    ask(h`<div class="stack"><h2 id="dlg">${t("Clear everything and start fresh?", "Burahin ang lahat at magsimula muli?", "Papason ang tanan ug mosugod pag-usab?")}</h2><p>${t("Your answers, chosen place, medicines, history and notes will be deleted from this device. This cannot be undone.", "Mabubura sa device na ito ang mga sagot, napiling lugar, gamot, kasaysayan at tala mo. Hindi na ito maibabalik.", "Mapapas niining device ang imong mga tubag, napiling lugar, tambal, kasaysayan ug nota. Dili na kini mabawi.")}</p><p class="soft">${t("Files you exported stay where you saved them.", "Mananatili ang mga na-export mong file kung saan mo na-save.", "Magpabilin ang imong gi-export nga mga file kon asa nimo gi-save.")}</p></div>`, [btn("confirm", t("Clear everything", "Burahin ang lahat", "Papasa ang tanan"), "danger", "trash")], () => {
      freshStart(); toast(t("Cleared. You have a fresh start.", "Nabura na. Bagong simula ito.", "Napapas na. Bag-ong sugod ni."));
    });
  },
};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-do]");
  if (!el || el.disabled) return;
  if (el.hash === "#main") e.preventDefault();
  const [name, ...args] = el.dataset.do.split(":");
  act[name](...args);
  play(actSound[name] ?? "tap");
});

document.addEventListener("toggle", (e) => { if (e.target.matches?.("details") && e.target.open && ui.ready && Date.now() - pressed < 400) play("open"); }, true);
let pressed = 0; // folds also open when a page is drawn, which should be silent
document.addEventListener("pointerdown", () => { pressed = Date.now(); }, true); document.addEventListener("keydown", () => { pressed = Date.now(); }, true);
document.addEventListener("change", (e) => {
  if (e.target.id === "sounds") { soundOn = e.target.checked; try { localStorage.setItem(SOUND, soundOn ? "1" : "0"); } catch {} play("good"); }
  else if (e.target.matches("input[type=radio], input[type=checkbox], select")) play("pick");
});

// ---- Input
let seek = 0; // the map follows a search once typing pauses
document.addEventListener("input", ({ target: e }) => {
  if (e.id === "lang") afterMenu(() => act.lang(e.value));
  else if (e.id === "q") { ui.q = e.value; $("#plants").innerHTML = put(plantList()); }
  else if (e.id === "mq") { ui.map.q = e.value; ui.map.n = 25; picked = ""; if (!wide() && $(".sheet").dataset.snap === "peek") snap("half"); paintPanel(); paintPins(); clearTimeout(seek); seek = setTimeout(() => { if (route.name === "map" && !picked && ui.map.q.trim().length > 2) fitPlaces(); }, 450); }
  else if (e.id === "area" || e.id === "start") afterMenu(() => act.area(e.value));
  else if (e.id === "city") afterMenu(() => act.area(ui.map.area.split("|")[0] + (e.value ? "|" + e.value : ""), "city"));
  else if (e.id === "symptom") {
    ui.symptom = e.value;
    $("#symptom-result").innerHTML = put(symptomCard(e.value));
  }
  else if (e.id === "topic") afterMenu(() => act.topic(e.value));
  else if (e.dataset.field) {
    const s = steps[+route.id], a = S.visit[s.id];
    if (s.list) { readField(e, s, ui.item.values); if (["none", "unknown", "skip"].includes(a.s) && filled(s, ui.item.values)) a.s = ""; }
    else { readField(e, s, a.v); a.s = filled(s, a.v) ? "yes" : ""; S.seen = false; save(); }
    if (e.dataset.field === "spots") view.querySelectorAll(".bodymap [data-spot]").forEach((g) => g.classList.toggle("on", a.v.spots.includes(+g.dataset.spot)));
    refreshStep();
  } else if (e.dataset.rx) ui.form[e.dataset.rx] = e.value;
  else if (e.dataset.flag) ui.form.flags[e.dataset.flag] = +e.value;
  else if (e.dataset.time) ui.sched.times[+e.dataset.time] = e.value;
  else if (e.dataset.week) ui.sched.week = [...view.querySelectorAll("[data-week]:checked")].map((x) => +x.dataset.week);
  else if (e.dataset.sched) { ui.sched[e.dataset.sched] = e.value; if (e.dataset.sched === "mode") { render({ focus: false }); $(`[data-sched=mode][value=${e.value}]`).focus(); } }
  else if (["start", "end"].includes(e.id) && ui.sched) ui.sched[e.id] = e.value;
  else if (e.id === "every") ui.sched.every = +e.value;
  else if (e.id === "sure") ui.sched.sure = e.checked;
});
// Phone keyboards cover half the screen, so fixed bars step aside while typing.
const typing = (e) => e.matches?.("input:not([type=radio]):not([type=checkbox]):not([type=file]), textarea");
addEventListener("focusin", (e) => { if (matchMedia("(pointer: coarse)").matches) document.body.classList.toggle("typing", typing(e.target) && route.name !== "map"); });
addEventListener("focusout", () => setTimeout(() => { if (!typing(document.activeElement)) document.body.classList.remove("typing"); }, 80));

const firstError = () => { play("wrong"); render({ focus: false }); const el = view.querySelector("[aria-invalid=true]") ?? [...view.querySelectorAll(".err")].find((x) => x.textContent)?.parentElement.querySelector("input"); el?.focus(); };
const forms = {
  item() { const s = steps[+route.id]; if (!filled(s, ui.item.values)) { ui.errors = { [s.fields[0].k]: t("Write something first, or choose an answer below.", "Magsulat muna, o pumili ng sagot sa ibaba.", "Pagsulat una, o pagpili og tubag sa ubos.") }; return firstError(); } if (!commitItem()) return; save(); render({ focus: false }); $("[data-do=itemNew]").focus(); toast(t("Added.", "Naidagdag.", "Nadugang.")); },
  rx() {
    const f = ui.form, e = (ui.errors = {});
    for (const k of rxFields) f[k] = clip(f[k], k === "directions" ? 600 : 200);
    if (!f.name.trim() && !f.flags.name) e.name = t("Copy the name, or mark it as not written or unclear.", "Kopyahin ang pangalan, o markahan bilang walang nakasulat o malabo.", "Kopyaha ang ngalan, o markahi nga wala masulat o dili klaro.");
    if (!f.directions.trim() && !f.flags.directions) e.directions = t("Copy the directions, or mark them as not written or unclear.", "Kopyahin ang paraan ng paggamit, o markahan bilang walang nakasulat o malabo.", "Kopyaha ang paagi sa paggamit, o markahi nga wala masulat o dili klaro.");
    for (const k of rxFields) if (f[k].trim() && f.flags[k] === 1) e[k] = t("You wrote something but marked it as not written.", "May isinulat ka pero minarkahang walang nakasulat.", "May gisulat ka apan gimarkahan nga wala masulat.");
    if (Object.keys(e).length) return firstError();
    const now = localStamp();
    if (f.id) {
      const r = S.rx.find((x) => x.id === f.id), changed = rxFields.some((k) => r[k] !== f[k] || r.flags[k] !== f.flags[k]);
      Object.assign(r, { ...f, sched: r.sched });
      if (changed && active(r)) { setSchedule(r, null, now); toast(t("Saved. The prescription changed, so confirm the times again.", "Na-save. Nagbago ang reseta kaya kumpirmahin muli ang mga oras.", "Na-save. Nausab ang reseta, busa kumpirmaha pag-usab ang mga oras.")); }
      else toast(t("Saved.", "Na-save.", "Na-save."));
      ui.form = null; return go("rxview", r.id, { replace: true });
    }
    const r = { ...f, id: newId(), sched: [] };
    S.rx.push(r); ui.form = null; go("rxview", r.id, { replace: true });
    toast(t("Medicine saved.", "Na-save ang gamot.", "Na-save ang tambal."));
  },
  sched() {
    const s = ui.sched, bad = checkSchedule(s), e = (ui.errors = {});
    if (bad.times) e.times = bad.times === 2 ? t("The same time appears twice.", "Dalawang beses lumitaw ang parehong oras.", "Kaduha migawas ang parehong oras.") : t("Fill in every time, or remove the empty ones.", "Punan ang bawat oras, o alisin ang mga walang laman.", "Sulati ang matag oras, o tangtanga ang walay sulod.");
    if (bad.start) e.start = t("Choose the first day.", "Piliin ang unang araw.", "Pilia ang unang adlaw.");
    if (bad.end) e.end = t("The last day cannot be before the first day.", "Hindi puwedeng mauna ang huling araw sa unang araw.", "Dili pwede mag-una ang katapusang adlaw sa unang adlaw.");
    if (bad.every) e.every = t("Enter a number from 2 to 90.", "Maglagay ng numero mula 2 hanggang 90.", "Pagbutang og numero gikan 2 hangtod 90.");
    if (bad.week) e.week = t("Choose at least one day.", "Pumili ng kahit isang araw.", "Pagpili og bisan usa ka adlaw.");
    if (bad.source) e.source = t("Choose who confirmed the times. If nobody did, ask first.", "Piliin kung sino ang nagkumpirma. Kung wala, magtanong muna.", "Pilia kon kinsay nagkumpirma sa mga oras. Kon wala, pangutana una.");
    if (bad.sure) e.sure = t("Check the times and tick this box.", "Suriin ang mga oras at lagyan ng tsek ang kahon.", "Susiha ang mga oras ug i-tsek kining kahon.");
    if (Object.keys(e).length) return firstError();
    const r = S.rx.find((x) => x.id === route.id);
    if (flagsOf(r)) return go("rxview", r.id, { replace: true });
    setSchedule(r, { times: [...s.times].sort(), mode: s.mode, every: s.mode === "days" ? s.every : 1, week: s.mode === "week" ? s.week : [], start: s.start, end: s.end, source: s.source, sure: true, tz: zone() }, localStamp());
    ui.date = ""; go("rx", "today", { replace: true }); toast(t("Times saved.", "Na-save ang mga oras.", "Na-save ang mga oras."));
  },
  follow() {
    const e = (ui.errors = {}), date = $("#fd").value, time = $("#ft").value, what = clip($("#fw").value, 200).trim();
    if (!isDate(date) || date < localDate()) e.fdate = t("Choose today or a later date.", "Pumili ng petsa ngayon o sa susunod.", "Pilia ang karong adlawa o sunod nga petsa.");
    if (!$("#fs").checked) e.fsure = t("Add only a date the clinic confirmed.", "Petsang kinumpirma ng klinika lang ang ilagay.", "Ibutang ra ang petsa nga gikumpirma sa klinika.");
    if (Object.keys(e).length) { document.querySelector("#e-fdate").innerHTML = put(e.fdate ? h`${ic("alert")}${e.fdate}` : ""); document.querySelector("#e-fsure").innerHTML = put(e.fsure ? h`${ic("alert")}${e.fsure}` : ""); return (e.fdate ? $("#fd") : $("#fs")).focus(); }
    S.follows.push({ id: newId(), date, time: isTime(time) ? time : "", what: what || t("Follow-up visit", "Balik sa doktor", "Balik sa doktor"), sure: true });
    ui.follow = null; save(); render({ focus: false }); $("[data-do=followNew]").focus(); toast(t("Date saved.", "Na-save ang petsa.", "Na-save ang petsa."));
  },
  note() { const text = clip($("#nt").value).trim(); if (!text) { $("#e-note").innerHTML = put(h`${ic("alert")}${t("Write a note first.", "Magsulat muna ng tala.", "Pagsulat una og nota.")}`); return $("#nt").focus(); } S.notes.push({ id: newId(), at: localStamp(), text }); save(); render({ focus: false }); $("#nt").focus(); toast(t("Note added.", "Naidagdag ang tala.", "Nadugang ang nota.")); },
  async unlock(form) {
    const key = await busy(form, () => unseal(stored(), $("#pass").value).catch(() => null));
    if (!key) { ui.errors = { pass: t("That passphrase did not open it.", "Hindi nito nabuksan ang plano.", "Wala kini maablihi sa maong passphrase.") }; render({ focus: false }); return $("#pass").focus(); }
    adopt(key);
  },
  async vault(form) {
    const pass = $("#p1").value, e = (ui.errors = {});
    if (pass.length < 10) e.p1 = t("Use at least 10 characters.", "Gumamit ng hindi bababa sa 10 karakter.", "Gamit og dili moubos sa 10 ka karakter.");
    else if (pass !== $("#p2").value) e.p2 = t("The two entries do not match.", "Hindi magkatugma ang dalawa.", "Dili pareho ang duha.");
    if (Object.keys(e).length) return firstError();
    const make = async () => {
      const key = await busy($("[data-form=vault]"), () => newKey(pass));
      const old = ui.key; ui.key = key; // from here an unfinished automatic save cannot land on top
      try { localStorage.setItem(VAULT, await seal(S, key)); } catch { ui.key = old; return toast(t("This browser blocked saving.", "Hinarang ng browser ang pag-save.", "Gibabagan sa browser ang pag-save.")); }
      ui.locked = false; dropDeviceKey(); render(); toast(t("Saved in encrypted form.", "Na-save nang naka-encrypt.", "Na-save nga naka-encrypt."));
    };
    if (stored() && !isAuto(stored())) ask(h`<h2 id="dlg">${t("Replace the locked copy?", "Palitan ang naka-lock na kopya?", "Ilisan ang naka-lock nga kopya?")}</h2><p>${t("The plan already saved in this browser will be lost.", "Mawawala ang planong naka-save na sa browser na ito.", "Mawala ang plano nga na-save na niining browser.")}</p>`, [btn("confirm", t("Replace", "Palitan", "Ilisi"), "danger")], make); else await make();
  },
  async restore(form) {
    const file = $("#file").files[0], bad = (m) => { ui.errors = { rp: m }; $("#e-rp").innerHTML = put(h`${ic("alert")}${m}`); $("#rp").focus(); };
    if (!file) return bad(t("Choose a file first.", "Pumili muna ng file.", "Pagpili una og file."));
    if (file.size > 8e6) return bad(t("This file is too large to be a Dahon backup.", "Masyadong malaki ang file para maging backup ng Dahon.", "Dako ra kaayo ang file para mahimong backup sa Dahon."));
    const text = await file.text(), pass = $("#rp").value;
    const box = await busy(form, () => unseal(text, pass).then((b) => ({ ...b, data: clean(b.data) })).catch(() => null));
    if (!box) return bad(t("The file or passphrase is not correct.", "Hindi tama ang file o passphrase.", "Dili sakto ang file o passphrase."));
    ask(h`<h2 id="dlg">${t("Open this backup?", "Buksan ang backup na ito?", "Ablihan kining backup?")}</h2><p>${t("It replaces the notes that are here now.", "Papalitan nito ang mga talang narito ngayon.", "Pulihan niini ang mga nota nga naa dinhi karon.")}</p>`, [btn("confirm", t("Open", "Buksan", "Ablihi"), "primary")], () => { if (!ui.key?.auto) { ui.key = null; ui.locked = !!stored(); } forget(); S = box.data; go("home", "", { replace: true }); toast(t("Backup opened.", "Nabuksan ang backup.", "Naablihan ang backup.")); });
  },
};
function adopt(box) {
  let data; try { data = clean(box.data); } catch { return toast(t("This copy is damaged.", "Sira ang kopyang ito.", "Guba kining kopyaha.")); }
  forget(); S = data; ui.key = { key: box.key, salt: box.salt }; ui.locked = false; go("home", "", { replace: true }); toast(t("Unlocked.", "Nabuksan na.", "Naablihan na."));
}
async function busy(form, fn) {
  const b = form.querySelector("button.btn"), was = b.innerHTML;
  b.disabled = true; b.setAttribute("aria-busy", "true"); b.textContent = t("Working…", "Sandali lang…", "Kadiyot lang…");
  try { return await fn(); } finally { b.disabled = false; b.removeAttribute("aria-busy"); b.innerHTML = was; }
}
document.addEventListener("submit", (e) => { e.preventDefault(); const n = Object.keys(ui.errors).length; forms[e.target.dataset.form]?.(e.target); if (!Object.keys(ui.errors).length || n) play(Object.keys(ui.errors).length ? "" : "good"); });

// Reminders name no medicine and run only while this page is open.
let reminded = localStamp();
setInterval(() => {
  const now = localStamp();
  if (!ui.remind || now <= reminded) return;
  const due = eventsOn(S, now.slice(0, 10)).some((e) => !e.status && e.at > reminded && e.at <= now);
  reminded = now;
  if (due) try { new Notification("Dahon", { body: t("Open your plan.", "Buksan ang iyong plano.", "Ablihi ang imong plano."), tag: "dahon" }); } catch { ui.remind = false; }
}, 15000);
addEventListener("resize", () => { if (route.name === "map") gl?.resize(); });
addEventListener("online", () => { if (route.name === "map" && mapState === "fail") act.mapRetry(); });

dragSheet($(".grip"));
$(".sheet .body").addEventListener("focusin", openOnFocus);
(async () => {
  try { const saved = localStorage.getItem("dahon-lang"); if (/^[012]$/.test(saved)) lang = +saved; } catch {}
  route = history.state?.name ? { name: history.state.name, id: history.state.id } : { name: location.hash.slice(1) || "home" };
  ui.locked = !!stored() && !isAuto(stored());
  if (!ui.locked && vaultReady()) await adoptAuto(); else { route = valid(route); enter(route); }
  history.replaceState({ ...route, depth: history.state?.depth ?? 0 }, "", "#" + route.name);
  ui.ready = true; render({ focus: false });
  (window.requestIdleCallback ?? setTimeout)(() => setTimeout(() => loadPlaces().catch(() => {}), 1500));
})();
