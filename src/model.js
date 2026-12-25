"use strict";
// Pure rules. No DOM, storage or network. Pairs are [English, Filipino].
const nodeSide = typeof module !== "undefined" && typeof window === "undefined";
const DATA = nodeSide ? require("./data.js") : { plants, facilities, topics };

const chapters = [
  ["What you feel", "Ang nararamdaman", "Ang imong gibati"],
  ["Daily life", "Epekto sa araw-araw", "Adlaw-adlaw nga kinabuhi"],
  ["Medicines and history", "Gamot at kasaysayan", "Tambal ug kasaysayan"],
  ["For the doctor", "Para sa doktor", "Para sa doktor"],
];
// A step holds one state plus either values (v) or repeated items.
// none: is "none" a meaningful answer here?
const steps = [
  { id: "concern", ch: 0, q: ["What would you like to talk about?", "Ano ang gusto mong ikonsulta?", "Unsay gusto nimong ikonsulta?"],
    hint: ["Use your own words. One sentence is enough.", "Sa sarili mong salita. Sapat na ang isang pangungusap.", "Sa imong kaugalingong pulong. Igo na ang usa ka sentence."],
    title: ["Main concern", "Pangunahing dahilan", "Panguna nga hinungdan"],
    fields: [{ k: "text", type: "area", l: ["Your concern", "Ang gusto mong sabihin", "Ang gusto nimong isulti"], ex: ["Example: something new, something that worries you, a follow-up", "Halimbawa: bagong nararamdaman, ikinababahala, o follow-up", "Pananglitan: bag-ong gibati, gikabalak-an, o follow-up"] }] },
  { id: "onset", ch: 0, q: ["When did you first notice it?", "Kailan mo ito unang napansin?", "Kanus-a nimo ni unang namatikdan?"],
    hint: ["An estimate is fine. Write it the way you remember it.", "Puwedeng tantiya. Isulat ayon sa naaalala mo.", "Pwede ra ang tantiya. Isulat sumala sa imong nahinumdoman."],
    title: ["When it started", "Kailan nagsimula", "Kanus-a nagsugod"],
    fields: [
      { k: "text", type: "text", l: ["In your own words", "Sa sarili mong salita", "Sa imong kaugalingong pulong"], ex: ["Example: after a trip, last week, years ago", "Halimbawa: pagkagaling sa biyahe, noong isang linggo, matagal na", "Pananglitan: pagkahuman sa biyahe, miaging semana, dugay na"] },
      { k: "date", type: "date", l: ["Date, if you know it", "Petsa, kung alam mo", "Petsa, kon nahibaloan"] },
      { k: "now", type: "choice", l: ["Is it still happening?", "Nararamdaman pa ba ngayon?", "Gibati pa ba nimo karon?"], opts: [["Yes", "Oo", "Oo"], ["No, it stopped", "Hindi na", "Wala na"], ["Not sure", "Hindi sigurado", "Dili sigurado"]] }] },
  { id: "where", ch: 0, q: ["Where do you feel it?", "Saan mo ito nararamdaman?", "Asa nimo ni gibati?"], none: ["No particular place", "Walang tiyak na bahagi", "Walay piho nga parte"],
    hint: ["Tap the body or use the list. Choose as many as you need.", "Pindutin ang katawan o gamitin ang listahan. Pumili ng ilan man.", "Pislita ang lawas o gamita ang listahan. Pagpili og pila man."],
    title: ["Where", "Saan", "Asa"],
    fields: [
      { k: "spots", type: "multi", body: true, l: ["Parts of the body", "Mga bahagi ng katawan", "Mga parte sa lawas"], s: ["Part of the body", "Bahagi ng katawan", "Parte sa lawas"], opts: [["Head", "Ulo", "Ulo"], ["Neck or throat", "Leeg o lalamunan", "Liog o tutunlan"], ["Chest", "Dibdib", "Dughan"], ["Belly", "Tiyan", "Tiyan"], ["Upper back", "Itaas ng likod", "Ibabaw sa likod"], ["Lower back", "Ibaba ng likod", "Ubos sa likod"], ["Arms", "Braso", "Bukton"], ["Hands", "Kamay", "Kamot"], ["Legs", "Binti at hita", "Paa ug bitiis"], ["Feet", "Paa", "Tiil"]] },
      { k: "text", type: "text", l: ["In your own words", "Sa sarili mong salita", "Sa imong kaugalingong pulong"], ex: ["Example: left side only, or it moves around", "Halimbawa: sa kaliwa lang, o lumilipat-lipat", "Pananglitan: sa wala ra, o mobalhin-balhin"] }] },
  { id: "severity", ch: 0, q: ["How strong does it feel to you?", "Gaano ito katindi para sa iyo?", "Unsa kini ka grabe para nimo?"],
    hint: ["This is only your own description. It does not measure how serious a condition is.", "Sarili mo lang itong paglalarawan. Hindi nito sinusukat kung gaano kaseryoso ang kondisyon.", "Imo ra ning kaugalingong paghulagway. Dili kini sukod kon unsa ka seryoso ang kondisyon."],
    title: ["How strong it feels", "Gaano katindi", "Unsa ka grabe"],
    fields: [
      { k: "n", type: "scale", l: ["0 is not felt, 10 is the strongest you can imagine", "0 kung hindi ramdam, 10 kung pinakamatindi para sa iyo", "0 kon dili mabati, 10 kon pinakagrabe para nimo"], s: ["Own rating", "Sariling marka", "Kaugalingong marka"] },
      { k: "text", type: "text", l: ["Describe it", "Ilarawan", "Ihulagway"] }] },
  { id: "pattern", ch: 0, q: ["How has it changed?", "Paano ito nagbabago?", "Giunsa kini pagkausab?"],
    hint: ["Choose the closest one, then add details if you want.", "Piliin ang pinakamalapit, saka magdagdag ng detalye kung gusto mo.", "Pilia ang pinakaduol, dayon dugangi og detalye kon gusto ka."],
    title: ["Pattern", "Takbo", "Dagan"],
    fields: [
      { k: "kind", type: "choice", l: ["Pattern", "Takbo", "Dagan"], opts: [["Comes and goes", "Pawala-wala", "Mobalik-balik"], ["Always there", "Tuloy-tuloy", "Kanunay naa"], ["Getting stronger", "Tumitindi", "Nagkagrabe"], ["Getting better", "Bumubuti", "Nagkaayo"], ["About the same", "Halos pareho lang", "Halos pareho ra"]] },
      { k: "text", type: "text", l: ["When does it change?", "Kailan ito nagbabago?", "Kanus-a kini mausab?"], ex: ["Example: time of day, activity, food", "Halimbawa: oras, ginagawa, pagkain", "Pananglitan: oras, gibuhat, pagkaon"] }] },
  { id: "other", ch: 0, list: true, q: ["Anything else you noticed?", "May iba ka pa bang napansin?", "Aduna pa bay lain nga imong namatikdan?"], none: ["Nothing else", "Wala na", "Wala na"],
    hint: ["Add one at a time, even if it seems unrelated.", "Isa-isang idagdag, kahit parang walang kaugnayan.", "Idugang og tagsa-tagsa, bisan morag walay kalabotan."],
    title: ["Other experiences", "Iba pang napansin", "Uban pang namatikdan"],
    fields: [{ k: "text", type: "text", l: ["What you noticed", "Napansin mo", "Imong namatikdan"] }, { k: "when", type: "text", l: ["When", "Kailan", "Kanus-a"] }] },
  { id: "impact", ch: 1, q: ["What has become harder to do?", "Ano ang nahirapan kang gawin?", "Unsay lisod na nimong buhaton?"], none: ["Nothing has changed", "Walang nagbago", "Walay nausab"],
    hint: ["Choose any that apply.", "Pumili ng lahat ng tugma.", "Pilia ang tanang angay."],
    title: ["Effect on daily life", "Epekto sa araw-araw", "Epekto sa adlaw-adlaw"],
    fields: [
      { k: "kinds", type: "multi", l: ["Affected", "Apektado", "Naapektohan"], opts: [["Sleep", "Pagtulog", "Pagkatulog"], ["Work or school", "Trabaho o pag-aaral", "Trabaho o pagtungha"], ["Eating", "Pagkain", "Pagkaon"], ["Moving around", "Pagkilos", "Paglihok"], ["Caring for family", "Pag-aalaga sa pamilya", "Pag-atiman sa pamilya"]] },
      { k: "text", type: "text", l: ["Tell us more", "Dagdag na detalye", "Dugang detalye"] }] },
  { id: "tried", ch: 1, q: ["What have you tried so far?", "Ano na ang sinubukan mo?", "Unsa na ang imong nasulayan?"], none: ["Nothing yet", "Wala pa", "Wala pa"],
    hint: ["Rest, food, a check-up, anything. Medicines and herbs come next.", "Pahinga, pagkain, pagpapatingin, kahit ano. Susunod ang gamot at halaman.", "Pahuway, pagkaon, pagpatan-aw, bisan unsa. Sunod na ang tambal ug tanom."],
    title: ["What was tried", "Mga nasubukan", "Mga nasulayan"],
    fields: [{ k: "text", type: "area", l: ["What you did and what happened", "Ginawa mo at ang nangyari", "Unsay imong gibuhat ug unsay nahitabo"] }] },
  { id: "products", ch: 2, list: true, q: ["Which medicines, supplements or herbs have you taken?", "Anong gamot, supplement o halaman ang nainom o nagamit mo?", "Unsa nga tambal, supplement o tanom ang imong nainom o nagamit?"], none: ["None", "Wala", "Wala"],
    hint: ["Copy the name from the package if you have it. If you don’t know the name, describe it.", "Kopyahin ang pangalan sa pakete kung nasa iyo. Kung hindi alam, ilarawan na lang.", "Kopyaha ang ngalan sa pakete kon naa nimo. Kon wala ka kahibalo, ihulagway lang."],
    title: ["Medicines, supplements and herbs used", "Mga gamot, supplement at halamang ginamit", "Mga tambal, supplement ug tanom nga nagamit"],
    fields: [
      { k: "name", type: "text", l: ["Name or description", "Pangalan o paglalarawan", "Ngalan o paghulagway"] },
      { k: "kind", type: "choice", l: ["Type", "Uri", "Klase"], opts: [["Medicine", "Gamot", "Tambal"], ["Supplement or vitamins", "Supplement o bitamina", "Supplement o bitamina"], ["Herb or home remedy", "Halaman o lunas sa bahay", "Tanom o tambal sa balay"], ["Not sure", "Hindi sigurado", "Dili sigurado"]] },
      { k: "amount", type: "text", l: ["Amount you took", "Gaano karami ang ininom o ginamit", "Pila ang nainom o nagamit"] },
      { k: "when", type: "text", l: ["When and how often", "Kailan at gaano kadalas", "Kanus-a ug unsa kasubsob"] }] },
  { id: "allergies", ch: 2, list: true, q: ["Do you have any allergies or bad reactions?", "May allergy ka ba o naging masamang reaksiyon?", "Aduna ka bay allergy o dili maayong reaksiyon?"], none: ["None that I know of", "Wala akong alam", "Wala koy nahibaloan"],
    hint: ["Food, medicine, plants or anything else.", "Pagkain, gamot, halaman o iba pa.", "Pagkaon, tambal, tanom o uban pa."],
    title: ["Allergies and reactions", "Allergy at reaksiyon", "Allergy ug reaksiyon"],
    fields: [{ k: "name", type: "text", l: ["Allergic to", "Allergy sa", "Allergy sa"] }, { k: "text", type: "text", l: ["What happened", "Ano ang nangyari", "Unsay nahitabo"] }] },
  { id: "history", ch: 2, list: true, q: ["What past or ongoing conditions should the doctor know about?", "Anong naging sakit o operasyon ang dapat malaman ng doktor?", "Unsang sakit o operasyon kaniadto o karon ang angay mahibaloan sa doktor?"], none: ["None that I know of", "Wala akong alam", "Wala koy nahibaloan"],
    hint: ["Include pregnancy, operations and long-term conditions.", "Isama ang pagbubuntis, operasyon at pangmatagalang kondisyon.", "Iapil ang pagmabdos, operasyon ug dugay na nga kondisyon."],
    title: ["Health history", "Kasaysayan ng kalusugan", "Kasaysayan sa panglawas"],
    fields: [{ k: "name", type: "text", l: ["Condition or operation", "Kondisyon o operasyon", "Kondisyon o operasyon"] }, { k: "when", type: "text", l: ["When", "Kailan", "Kanus-a"] }] },
  { id: "questions", ch: 3, list: true, q: ["What do you want to ask the doctor?", "Ano ang gusto mong itanong sa doktor?", "Unsay gusto nimong ipangutana sa doktor?"], none: ["No questions for now", "Wala pang tanong", "Wala pay pangutana"],
    hint: ["Write them now so you don’t forget them later.", "Isulat na ngayon para hindi makalimutan.", "Isulat na karon aron dili makalimtan."],
    title: ["Questions for the doctor", "Mga tanong sa doktor", "Mga pangutana sa doktor"],
    fields: [{ k: "text", type: "text", l: ["Question", "Tanong", "Pangutana"] }] },
];
const states = {
  "": ["Not answered", "Hindi pa nasagutan", "Wala pa matubag"],
  skip: ["Skipped", "Nilaktawan", "Gilaktawan"],
  unknown: ["I don’t know", "Hindi ko alam", "Wala ko kahibalo"],
};
const LIMIT = 600;
const clip = (s, n = LIMIT) => String(s ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028-\u202e\u2066-\u2069]/g, " ").slice(0, n);
const blank = () => ({
  v: 2, ok: false, mika: false, seen: false, place: "", passed: {},
  visit: Object.fromEntries(steps.map((s) => [s.id, { s: "", v: {}, items: [] }])),
  rx: [], logs: [], follows: [], notes: [],
});
const has = (f, v) => (f.type === "multi" ? Array.isArray(v) && v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "");
const filled = (step, values) => step.fields.some((f) => has(f, values[f.k]));
const answered = (a) => a.s !== "";
const progress = (visit) => steps.filter((s) => answered(visit[s.id])).length;

function fieldText(f, v, l) {
  if (!has(f, v)) return "";
  if (f.type === "choice") return f.opts[v]?.[l] ?? "";
  if (f.type === "multi") return v.map((k) => f.opts[k][l]).join(", ");
  if (f.type === "scale") return v + " / 10";
  return clip(v).trim();
}
// Rows of [label, value]. Repeated items come back as one group each.
function groupsFor(step, a, l) {
  const rows = (values) => step.fields.map((f) => [(f.s ?? f.l)[l], fieldText(f, values[f.k], l)]);
  if (a.s !== "yes") return [];
  if (!step.list) return [rows(a.v).filter(([, v]) => v)];
  // Missing details in a named item stay visible as unknown.
  return a.items.map((it) => rows(it).map(([k, v]) => [k, v || ["not stated", "hindi nasabi", "wala masulti"][l]]));
}
const stateText = (step, a, l) => (a.s === "none" ? step.none?.[l] ?? ["None", "Wala", "Wala"][l] : states[a.s]?.[l] ?? "");

function summary(state, l, when) {
  const out = [
    ["Dahon · Notes for my visit", "Dahon · Tala para sa konsultasyon", "Dahon · Mga nota para sa konsulta"][l],
    (state.mika ? ["Mika is an invented patient. ", "Imbentong pasyente si Mika. ", "Hinimo-himo nga pasyente si Mika. "][l] : "") + ["Reported by the patient, not verified.", "Ayon sa pasyente, hindi beripikado.", "Sumala sa pasyente, wala mapamatud-i."][l],
    ["Prepared: ", "Inihanda: ", "Giandam: "][l] + when,
  ];
  for (const step of steps) {
    const a = state.visit[step.id];
    const body = a.s === "yes"
      ? groupsFor(step, a, l).map((g) => (step.list ? "- " : "") + g.map(([k, v]) => (step.fields.length > 1 ? k + ": " : "") + v.replace(/\n/g, "\n  ")).join(step.list ? "; " : "\n")).join("\n")
      : stateText(step, a, l);
    out.push(step.title[l].toUpperCase() + "\n" + body);
  }
  return out.join("\n\n") + "\n";
}

const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
function findPlants(q, topic = "", list = DATA.plants) {
  const words = fold(q).split(" ").filter(Boolean);
  return list.filter((p) => {
    const text = fold([p.name, p.latin, p.also].flat().join(" "));
    const tight = text.replace(/ /g, "");
    return (!topic || p.topics.includes(topic)) && words.every((w) => text.includes(w) || tight.includes(w));
  }).sort((a, b) => [a.name].flat()[0].localeCompare([b.name].flat()[0]));
}
// area is "City Cebu City" style id: city, or city|barangay.
// area: "Province" or "Province|City"
function findPlaces({ q = "", cat = "", area = "" } = {}) {
  const words = fold(q).split(" ").filter((w) => w && w !== "city");
  const [province, city] = area.split("|");
  return DATA.facilities.filter((f) => {
    if (cat && f.cat !== cat && !(cat === "yakap" && (f.list === "Y" || f.yakap))) return false;
    if ((province && f.province !== province) || (city && f.city !== city)) return false;
    f.text ??= fold([f.name, f.street, f.brgy, f.city, f.province].join(" "));
    return words.every((w) => f.text.includes(w));
  });
}
function kilometres(a, b) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const dial = (phone) => (phone.match(/\(0\d+\)\s*\d{3,4}[- ]?\d{4}/)?.[0] ?? "").replace(/\D/g, "");

// ---- Prescription schedule. All dates and times are the wall clock the
// person confirmed. Date maths runs in UTC so daylight saving cannot shift it.
const pad = (n) => String(n).padStart(2, "0");
const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const localStamp = (d = new Date()) => `${localDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const dayNo = (s) => Date.parse(s + "T00:00:00Z") / 864e5;
const addDays = (s, n) => new Date((dayNo(s) + n) * 864e5).toISOString().slice(0, 10);
const weekday = (s) => new Date(s + "T00:00:00Z").getUTCDay();
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(dayNo(s)) && addDays(s, 0) === s;
const isTime = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const flagsOf = (rx) => Object.values(rx.flags).some(Boolean);
const active = (rx) => rx.sched.find((s) => !s.until);

function checkSchedule(s) {
  const e = {};
  if (!s.times.length || !s.times.every(isTime)) e.times = 1;
  else if (new Set(s.times).size !== s.times.length) e.times = 2;
  if (!isDate(s.start)) e.start = 1;
  if (s.end && (!isDate(s.end) || dayNo(s.end) < dayNo(s.start))) e.end = 1;
  if (s.mode === "days" && !(Number.isInteger(s.every) && s.every >= 2 && s.every <= 90)) e.every = 1;
  if (s.mode === "week" && !s.week.length) e.week = 1;
  if (!["prescriber", "pharmacist", "label"].includes(s.source)) e.source = 1;
  if (!s.sure) e.sure = 1;
  return e;
}
function onDay(s, date) {
  if (dayNo(date) < dayNo(s.start) || (s.end && dayNo(date) > dayNo(s.end))) return false;
  if (s.mode === "days") return (dayNo(date) - dayNo(s.start)) % s.every === 0;
  if (s.mode === "week") return s.week.includes(weekday(date));
  return true;
}
// Slots come only from confirmed schedules. A changed schedule keeps its old
// slots up to the moment of the change and never rewrites recorded entries.
function eventsOn(state, date) {
  const out = [];
  for (const rx of state.rx)
    for (const s of rx.sched)
      if (onDay(s, date))
        for (const time of s.times) {
          const at = date + "T" + time;
          if ((s.from && at < s.from) || (s.until && at >= s.until)) continue;
          const key = rx.id + "@" + at;
          if (out.some((e) => e.key === key)) continue;
          const log = state.logs.find((x) => x.key === key);
          out.push({ key, rx, date, time, at, tz: s.tz, status: log?.status ?? "", log });
        }
  for (const log of state.logs)
    if (log.date === date && !out.some((e) => e.key === log.key))
      out.push({ key: log.key, rx: state.rx.find((r) => r.id === log.rx), name: log.name, date, time: log.time, at: date + "T" + log.time, tz: log.tz, status: log.status, log, extra: true });
  return out.sort((a, b) => (a.at + a.key < b.at + b.key ? -1 : 1));
}
function nextEvent(state, stamp, days = 60) {
  for (let i = 0, d = stamp.slice(0, 10); i <= days; i++, d = addDays(d, 1)) {
    const hit = eventsOn(state, d).find((e) => !e.extra && !e.status && e.at >= stamp);
    if (hit) return hit;
  }
  return null;
}
function setSchedule(rx, sched, stamp) {
  const old = active(rx);
  if (old) old.until = stamp;
  if (sched) rx.sched.push({ ...sched, from: rx.sched.length ? stamp : "", until: "" });
}

// Generic text only: a calendar may sync or show on a lock screen.
const icsDate = (at) => at.replace(/[-:]/g, "") + "00";
function ics(items, l, uid = () => Math.random().toString(36).slice(2)) {
  const text = ["Dahon: open your plan", "Dahon: buksan ang iyong plano", "Dahon: ablihi ang imong plano"][l];
  const now = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const body = items.flatMap(({ at, rule }) => [
    "BEGIN:VEVENT", "UID:" + uid() + "@dahon.local", "DTSTAMP:" + now, "DTSTART:" + icsDate(at), "DURATION:PT5M",
    ...(rule ? ["RRULE:" + rule] : []), "SUMMARY:" + text, "CLASS:PRIVATE",
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + text, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT",
  ]);
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Dahon//Practice//EN", "CALSCALE:GREGORIAN", ...body, "END:VCALENDAR", ""].join("\r\n");
}
function calendarItems(s, stamp) {
  const until = s.end ? ";UNTIL=" + s.end.replace(/-/g, "") + "T235959" : "";
  const rule = (s.mode === "days" ? "FREQ=DAILY;INTERVAL=" + s.every
    : s.mode === "week" ? "FREQ=WEEKLY;BYDAY=" + [...s.week].sort().map((d) => ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][d]).join(",")
      : "FREQ=DAILY") + until;
  return s.times.flatMap((time) => {
    // First occurrence that has not passed, so the rule never starts off pattern.
    let d = dayNo(stamp.slice(0, 10)) > dayNo(s.start) ? stamp.slice(0, 10) : s.start;
    for (let i = 0; i < 100; i++, d = addDays(d, 1))
      if (onDay(s, d) && d + "T" + time >= stamp) return [{ at: d + "T" + time, rule }];
    return [];
  });
}

// ---- Trust boundary. Backups come from files, so rebuild every field.
function clean(raw) {
  if (!raw || typeof raw !== "object" || raw.v !== 2) throw new Error("format");
  const s = blank(), arr = (x, n) => (Array.isArray(x) ? x.slice(0, n).filter((y) => y && typeof y === "object") : []);
  const id = (x) => { if (!/^[\w-]{1,40}$/.test(x ?? "")) throw new Error("format"); return x; };
  const day = (x) => (isDate(x ?? "") ? x : ""), stamp = (x) => (/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(x ?? "") && isDate(x.slice(0, 10)) && isTime(x.slice(11)) ? x : "");
  s.ok = !!raw.ok; s.mika = !!raw.mika; s.seen = !!raw.seen;
  s.place = /^[HY]\d{1,4}$/.test(raw.place) ? raw.place : "";
  for (const k of ["visit", "plants", "map", "summary", "rx"]) if (raw.passed?.[k] === true) s.passed[k] = true;
  const values = (step, v) => {
    const o = {};
    for (const f of step.fields) {
      const x = v?.[f.k];
      if (f.type === "choice" && Number.isInteger(x) && f.opts[x]) o[f.k] = x;
      else if (f.type === "scale" && Number.isInteger(x) && x >= 0 && x <= 10) o[f.k] = x;
      else if (f.type === "multi" && Array.isArray(x)) o[f.k] = [...new Set(x.filter((n) => Number.isInteger(n) && f.opts[n]))];
      else if (f.type === "date" && day(x)) o[f.k] = x;
      else if (["text", "area"].includes(f.type) && typeof x === "string" && x.trim()) o[f.k] = clip(x);
    }
    return o;
  };
  for (const step of steps) {
    const a = raw.visit?.[step.id], to = s.visit[step.id];
    if (!a) continue;
    to.v = values(step, a.v);
    to.items = arr(a.items, 40).map((x) => values(step, x)).filter((x) => filled(step, x));
    to.s = (step.list ? to.items.length : filled(step, to.v)) ? "yes"
      : a.s === "none" && step.none ? "none" : ["skip", "unknown"].includes(a.s) ? a.s : "";
  }
  s.rx = arr(raw.rx, 60).map((r) => ({
    id: id(r.id), name: clip(r.name, 200), strength: clip(r.strength, 200), form: clip(r.form, 200), directions: clip(r.directions), date: day(r.date), prescriber: clip(r.prescriber, 200),
    flags: Object.fromEntries(rxFields.map((k) => [k, [0, 1, 2].includes(r.flags?.[k]) ? r.flags[k] : 0])),
    sched: arr(r.sched, 60).map((c) => ({
      times: Array.isArray(c.times) ? c.times.slice(0, 12) : [], mode: ["daily", "days", "week"].includes(c.mode) ? c.mode : "daily", every: c.every,
      week: Array.isArray(c.week) ? c.week.filter((n) => Number.isInteger(n) && n >= 0 && n < 7) : [], start: c.start ?? "", end: c.end ?? "",
      source: c.source, sure: c.sure === true, tz: clip(c.tz, 60), from: stamp(c.from), until: stamp(c.until),
    })).filter((c) => !Object.keys(checkSchedule(c)).length),
  }));
  s.logs = arr(raw.logs, 5000).filter((x) => day(x.date) && isTime(x.time ?? "") && ["taken", "skipped", "unknown"].includes(x.status))
    .map((x) => ({ key: clip(x.key, 90), rx: id(x.rx), name: clip(x.name, 200), date: x.date, time: x.time, status: x.status, at: stamp(x.at), tz: clip(x.tz, 60) }));
  s.follows = arr(raw.follows, 100).filter((x) => day(x.date)).map((x) => ({ id: id(x.id), date: x.date, time: isTime(x.time ?? "") ? x.time : "", what: clip(x.what, 200), sure: x.sure === true }));
  s.notes = arr(raw.notes, 300).map((x) => ({ id: id(x.id), at: stamp(x.at), text: clip(x.text) }));
  return s;
}
const rxFields = ["name", "strength", "form", "directions"];

// Mika is invented. Medicine names are placeholders on purpose.
function mikaVisit(state, l) {
  const v = state.visit, w = (...text) => text[l];
  const set = (id, x) => (v[id] = { s: "yes", v: {}, items: [], ...x });
  set("concern", { v: { text: w("A cough that keeps me up at night.", "Ubo na gumigising sa akin sa gabi.", "Ubo nga makapamata nako sa gabii.") } });
  set("onset", { v: { text: w("Three days ago, after a boat trip to Bohol.", "Tatlong araw na, pagkagaling sa biyahe sa barko papuntang Bohol.", "Tulo na ka adlaw, pagkahuman sa biyahe sa barko padulong Bohol."), now: 0 } });
  set("where", { v: { spots: [1, 2], text: w("It starts in my throat.", "Nagsisimula sa lalamunan ko.", "Magsugod sa akong tutunlan.") } });
  set("severity", { v: { n: 4, text: w("Tiring more than painful.", "Mas nakakapagod kaysa masakit.", "Mas makapakapoy kaysa sakit.") } });
  set("pattern", { v: { kind: 0, text: w("More at night.", "Mas madalas sa gabi.", "Mas kasagaran sa gabii.") } });
  v.other = { s: "unknown", v: {}, items: [] };
  set("impact", { v: { kinds: [0, 1] } });
  set("tried", { v: { text: w("Rested and drank warm water.", "Nagpahinga at uminom ng maligamgam na tubig.", "Nagpahuway ug nag-inom og init-init nga tubig.") } });
  set("products", { items: [
    { name: w("Cough medicine from the sari-sari store, name forgotten", "Gamot sa ubo mula sa tindahan, nakalimutan ang pangalan", "Tambal sa ubo gikan sa sari-sari store, nakalimtan ang ngalan"), kind: 0, when: w("Last night", "Kagabi", "Gabii") },
    { name: w("Boiled leaves from my aunt. She called it lagundi.", "Pinakuluang dahon mula sa tita ko. Lagundi raw.", "Pinabukalang dahon gikan sa akong tiya. Lagundi kuno."), kind: 2, amount: w("One cup", "Isang tasa", "Usa ka tasa"), when: w("Yesterday morning", "Kahapon ng umaga", "Gahapon sa buntag") }] });
  v.allergies = { s: "none", v: {}, items: [] };
  v.history = { s: "skip", v: {}, items: [] };
  state.ok = state.mika = true;
}
function mikaRx(state, l, today, tz) {
  const w = (...text) => text[l], flags = { name: 0, strength: 0, form: 0, directions: 0 };
  const start = addDays(today, -1);
  state.rx.push(
    { id: "mika-a", name: "Halimbawa A", strength: "000 mg", form: w("tablet", "tableta", "tableta"), directions: w("1 tablet at 8 AM and 8 PM for 5 days, after food", "1 tableta tuwing 8 AM at 8 PM, 5 araw, pagkatapos kumain", "1 ka tableta sa 8 AM ug 8 PM, 5 ka adlaw, human mokaon"), date: start, prescriber: w("Dr. Sample", "Dr. Halimbawa", "Dr. Pananglitan"), flags: { ...flags },
      sched: [{ times: ["08:00", "20:00"], mode: "daily", every: 1, week: [], start, end: addDays(start, 4), source: "pharmacist", sure: true, tz, from: "", until: "" }] },
    { id: "mika-b", name: "Halimbawa B", strength: "", form: w("syrup", "syrup", "syrup"), directions: "5 mL q?h prn", date: start, prescriber: w("Dr. Sample", "Dr. Halimbawa", "Dr. Pananglitan"), flags: { ...flags, strength: 1, directions: 2 }, sched: [] });
  for (const time of ["08:00", "20:00"])
    state.logs.push({ key: `mika-a@${start}T${time}`, rx: "mika-a", name: "Halimbawa A", date: start, time, status: "taken", at: start + "T" + time, tz });
  state.follows.push({ id: "mika-f", date: addDays(today, 6), time: "09:00", what: w("Return visit", "Balik sa doktor", "Balik sa doktor"), sure: true });
}

const model = { steps, chapters, states, blank, has, filled, progress, groupsFor, stateText, summary, fold, findPlants, findPlaces, kilometres, dial, localDate, localStamp, addDays, weekday, isDate, isTime, flagsOf, active, checkSchedule, onDay, eventsOn, nextEvent, setSchedule, ics, calendarItems, clean, rxFields, mikaVisit, mikaRx, clip };
if (nodeSide) module.exports = model;
