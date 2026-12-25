const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const { plants, facilities, addPlaces } = require("../src/data.js");
const { refs, routes, groups, remedies } = require("../src/remedies.js"); require("../src/more.js");
const { look, lookParts } = require("../src/look.js"), g = require("../src/guide.js"), { cites } = require("../src/cites.js"), c = require("../src/credits.js"), sound = require("../src/sound.js");
const all = [...plants, ...remedies], three = (s) => s.split("|"), picture = (f) => fs.existsSync(`${__dirname}/../src/assets/${f}.webp`);
globalThis.addPlaces = addPlaces; require("../src/places.js"); // the national list
const m = require("../src/model.js");
const v = require("../src/vault.js");
const tz = "Asia/Manila";
const rx = (over = {}) => ({ id: "a", name: "Sample", strength: "", form: "", directions: "as told", date: "", prescriber: "", flags: { name: 0, strength: 0, form: 0, directions: 0 }, sched: [], ...over });
const plan = (over = {}) => ({ times: ["08:00", "20:00"], mode: "daily", every: 1, week: [], start: "2026-12-24", end: "2026-12-28", source: "pharmacist", sure: true, tz, ...over });
const fill = (s, id, v) => Object.assign(s.visit[id], { s: "yes", v });

test("Plants match by local, Latin and other names, never by guessing from symptoms", () => {
  for (const p of plants) {
    assert.equal(m.findPlants(p.latin)[0], p);
    for (const [l, name] of p.name.entries()) assert.equal(m.findPlants(name.toUpperCase(), "", undefined, l)[0], p, name);
    assert.ok(p.studies.every((x) => x[3] === undefined || /^(10\.|pmid:)/.test(x[3])), p.id);
    for (const x of p.studies) assert.equal(new Set(x.slice(4).map((t) => t.length)).size, 1, p.id);
  }
  assert.equal(m.findPlants("bawang")[0].name[0], "Garlic");
  assert.equal(m.findPlants("tsaang gubat")[0].name[1], "Tsaang-gubat");
  assert.equal(m.findPlants("cough").length, 0); // topics are an explicit filter
  assert.ok(m.findPlants("", "cough").length);
});
test("Every plant and remedy has a full procedure, looks, safety and sources", () => {
  assert.equal(plants.length, 34); assert.equal(remedies.length, 30); assert.equal(new Set(all.map((p) => p.id)).size, all.length);
  for (const p of all) {
    assert.ok(p.how.length, p.id); assert.equal(g.kit[p.id].length, p.how.length, p.id);
    p.how.forEach(([what, route, from, steps], i) => {
      assert.ok(what.length === 3 && routes[route] && refs[from] && steps.length, `${p.id} ${i}`);
      for (const x of g.kit[p.id][i].split("; ")) { const [thing, amount] = x.split("="); assert.ok(g.things[thing], `${p.id} ${thing}`); if (amount) assert.ok(g.units[amount.split(" ")[1]], amount); }
      for (const x of steps) { assert.equal(x.length, 3, `${p.id} ${x[0]}`); assert.ok(picture("step-" + g.stepPic(x)), `${p.id}: ${x[0]}`); }
    });
    const [effects, askers] = g.risks[p.id].split("|"); assert.ok(askers.trim(), p.id);
    for (const x of effects.split(" ").filter(Boolean)) assert.ok(g.side[x], x);
    for (const x of askers.split(" ").filter(Boolean)) assert.ok(g.who[x], x);
    for (const x of p.topics) assert.ok(g.danger[x], x);
    assert.equal(p.safety.length, 3, p.id); assert.ok(!p.studies.length || g.gist[p.id], p.id + " needs a plain summary");
    for (const x of p.studies) { assert.ok(cites[x[3]], x[3]); assert.ok(g.kindHelp[x[0]], x[0]); }
    if (p.latin) for (const k of ["leaf", "stem"]) assert.ok(look[p.id]?.[k] || p.id === "bawang" || p.id === "sibuyas", `${p.id} ${k}`);
  }
  for (const k of remedies) assert.ok(groups.some((x) => x[0] === k.group), k.id);
  for (const k in g.howMuch) { const [id, n] = k.split("."); assert.ok(all.find((p) => p.id === id).how[n], k); }
  for (const p in look) for (const k in look[p]) assert.ok(lookParts[k] && look[p][k].length === 3, p + k);
  for (const set of [g.things, g.howMuch, g.side, g.who, g.danger, g.kindHelp, g.gist]) for (const k in set) assert.ok(three(set[k]).length === 3 && three(set[k]).every(Boolean), k);
  for (const [text, url] of [...g.herbRules, ...g.skinRules, g.poison]) assert.ok(three(text).length === 3 && url.startsWith("https://"), text);
  for (const id in cites) assert.ok(cites[id].slice(0, 4).every(Boolean), id);
});

test("Every picture is linked to its source with a license we may use", () => {
  const files = fs.readdirSync(`${__dirname}/../src/assets`).filter((f) => f.endsWith(".webp")).map((f) => f.slice(0, -5)), licenses = fs.readFileSync(`${__dirname}/../LICENSES.md`, "utf8");
  for (const f of files) {
    if (f.startsWith("step-")) continue; // made for Dahon
    assert.ok(c.credits[f], f + " has no credit");
    const [, title, by, page, license, change] = c.credits[f];
    assert.ok(title && by && change && /^https:\/\/(commons\.wikimedia\.org|www\.inaturalist\.org)\//.test(page), f);
    assert.ok(c.licenseUrl[license] && !/NC|ND/.test(license), f + " " + license);
    assert.ok(licenses.includes(`| \`${f}\` |`) && licenses.includes(page), f + " is missing from LICENSES.md");
  }
  for (const f in c.credits) assert.ok(picture(f), f);
  for (const p of all) assert.ok(c.credits[p.id] || picture("step-" + c.remedyArt[p.id]), p.id + " has no picture");
});

test("Sounds are short and quiet, and the emergency button is silent", () => {
  for (const [k, notes] of Object.entries(sound.tones)) for (const [hz, at, len, loud] of notes) assert.ok(hz < 1000 && at + len < .5 && loud <= .05, k);
  assert.equal(sound.actSound.help, ""); for (const k of Object.values(sound.actSound)) assert.ok(!k || sound.tones[k], k);
});

test("Blank answers stay blank and categories never mix", () => {
  const s = m.blank();
  assert.ok(!m.summary(s, 0).includes("Lagundi"));
  s.visit.allergies.s = "none"; s.visit.other.s = "unknown"; s.visit.history.s = "skip";
  s.visit.questions = { s: "yes", v: {}, items: [{ text: "Lagundi?" }] };
  const en = m.summary(s, 0, "today"), fil = m.summary(s, 1, "ngayon");
  assert.match(en, /None/); assert.match(en, /don’t know/); assert.match(en, /Skipped/);
  assert.match(fil, /Wala/); assert.match(fil, /Hindi ko alam/); assert.match(fil, /Nilaktawan/);
  assert.ok(en.indexOf("Lagundi?") > en.indexOf("Questions"));
  assert.equal(s.visit.products.items.length, 0);
});
test("Repeated entries keep order, words and unknowns", () => {
  const s = m.blank(), k = m.steps.find((x) => x.id === "products").fields.map((f) => f.k);
  s.visit.products = { s: "yes", v: {}, items: [{ [k[0]]: "First <b>" }, { [k[0]]: "Second", [k[2]]: "half" }] };
  const out = m.summary(s, 0);
  assert.ok(out.indexOf("First <b>") < out.indexOf("Second"));
  assert.match(out, /First <b>[\s\S]*not stated[\s\S]*Second[\s\S]*half/i);
});
test("Facilities: unique, sourced, filterable, and unpinned when unconfirmed", () => {
  assert.equal(new Set(facilities.map((f) => f.id)).size, facilities.length);
  for (const f of facilities) {
    assert.ok(f.no && f.name && f.city && ["H", "Y"].includes(f.list), f.id);
    if (f.lat) assert.ok(f.lat > 4.5 && f.lat < 21.5 && f.lon > 116.5 && f.lon < 127 && /^(node|way|relation)\/\d+$/.test(f.osm), f.id);
    else assert.ok(!f.lon && !f.osm, f.id);
  }
  const all = { q: "", cat: "", area: "" };
  assert.equal(m.findPlaces(all).length, facilities.length);
  assert.ok(m.findPlaces({ ...all, q: "vicente sotto" }).some((f) => f.id === "H1299"));
  assert.ok(m.findPlaces({ ...all, area: "Cebu|Cebu City", cat: "hospital" }).every((f) => f.city === "Cebu City" && f.cat === "hospital"));
  assert.ok(m.findPlaces({ ...all, area: "Bohol" }).every((f) => f.province === "Bohol"));
  // Every place sits under a province the app can offer, and Metro Manila is well covered.
  const offered = require("node:fs").readFileSync(require("node:path").join(__dirname, "../src/map.js"), "utf8").match(/const ISLANDS = (.*?);\n/)[1];
  assert.ok(facilities.length > 5000 && new Set(facilities.map((f) => f.province)).size === 83);
  for (const p of new Set(facilities.map((f) => f.province))) assert.ok(offered.includes(p), p);
  assert.ok(m.findPlaces({ ...all, area: "Metro Manila", cat: "hospital" }).length > 100);
  const sotto = facilities.filter((f) => /Vicente Sotto Memorial/.test(f.name)); assert.equal(sotto.length, 1); // on both lists, shown once
  assert.equal(m.dial("(02) 8123-4567"), "0281234567"); assert.equal(m.dial("123 loc 4"), "");
  assert.equal(m.findPlaces({ ...all, q: "<zzqx>" }).length, 0);
  assert.ok(Math.abs(m.kilometres({ lat: 10, lon: 124 }, { lat: 11, lon: 124 }) - 111.2) < 0.5);
});
test("Schedules need a source and confirmation, and nothing is assumed", () => {
  assert.ok(!Object.keys(m.checkSchedule(plan())).length);
  for (const bad of [{ times: [] }, { times: [""] }, { times: ["08:00", "08:00"] }, { times: ["25:00"] }, { start: "" }, { start: "2026-02-30" }, { end: "2026-12-01" }, { mode: "days", every: 1 }, { mode: "week", week: [] }, { source: "" }, { sure: false }])
    assert.ok(Object.keys(m.checkSchedule(plan(bad))).length, JSON.stringify(bad));
  const s = m.blank(); s.rx.push(rx());
  assert.equal(m.eventsOn(s, "2026-12-25").length, 0);
  m.setSchedule(s.rx[0], plan(), "2026-12-24T07:00");
  assert.deepEqual(m.eventsOn(s, "2026-12-25").map((e) => e.time), ["08:00", "20:00"]);
  assert.equal(m.eventsOn(s, "2026-12-29").length, 0);
  assert.equal(m.eventsOn(s, "2026-12-23").length, 0);
});
test("Intervals and weekdays cross months, years and leap days", () => {
  assert.ok(m.onDay(plan({ mode: "days", every: 2, start: "2026-12-30", end: "" }), "2027-01-01"));
  assert.ok(!m.onDay(plan({ mode: "days", every: 2, start: "2026-12-30", end: "" }), "2026-12-31"));
  assert.equal(m.addDays("2028-02-28", 1), "2028-02-29");
  assert.ok(m.onDay(plan({ mode: "week", week: [m.weekday("2026-12-25")], end: "" }), "2027-01-01"));
  assert.ok(!m.onDay(plan({ mode: "week", week: [m.weekday("2026-12-25")], end: "" }), "2026-12-26"));
});
test("Changing times keeps the past as it was", () => {
  const s = m.blank(); s.rx.push(rx());
  m.setSchedule(s.rx[0], plan(), "2026-12-24T07:00");
  s.logs.push({ key: "a@2026-12-24T08:00", rx: "a", name: "Sample", date: "2026-12-24", time: "08:00", status: "taken", at: "2026-12-24T08:05", tz });
  m.setSchedule(s.rx[0], plan({ times: ["09:00"] }), "2026-12-25T12:00");
  assert.deepEqual(m.eventsOn(s, "2026-12-24").map((e) => [e.time, e.status]), [["08:00", "taken"], ["20:00", ""]]);
  assert.deepEqual(m.eventsOn(s, "2026-12-26").map((e) => e.time), ["09:00"]);
  m.setSchedule(s.rx[0], null, "2026-12-26T12:00");
  assert.equal(m.eventsOn(s, "2026-12-27").length, 0);
  assert.equal(m.eventsOn(s, "2026-12-24")[0].status, "taken");
});
test("Calendar files hold no health detail", () => {
  const s = m.blank(); m.mikaRx(s, 0, "2026-12-25", tz);
  const file = m.ics(m.calendarItems(m.active(s.rx[0]), "2026-12-25T07:00"), 0);
  assert.match(file, /BEGIN:VCALENDAR\r\n[\s\S]*BEGIN:VEVENT[\s\S]*END:VCALENDAR\r\n$/);
  assert.ok(!/Halimbawa|tablet|mg/i.test(file));
  assert.ok(!file.replace(/\r\n/g, "").includes("\n"));
});
test("Imported backups are rebuilt field by field", () => {
  const s = m.blank(); m.mikaVisit(s, 1); m.mikaRx(s, 1, "2026-12-25", tz);
  const copy = JSON.parse(JSON.stringify(s));
  assert.deepEqual(m.clean(copy), s);
  for (const junk of [null, [], {}, { v: 1 }, "x"]) assert.throws(() => m.clean(junk));
  const evil = JSON.parse(JSON.stringify(s));
  evil.extra = 1; evil.visit.concern.v.constructor = "x"; evil.place = "nowhere"; evil.rx[0].sched[0].times = ["99:99"]; evil.logs.push({ status: "cured" });
  const safe = m.clean(evil);
  assert.ok(!("extra" in safe) && safe.place === "" && !safe.logs.some((x) => x.status === "cured"));
  assert.ok(!JSON.stringify(safe).includes("99:99"));
});
test("The saved copy is unreadable, tamper evident and fresh each time", async () => {
  const s = m.blank(); m.mikaVisit(s, 0);
  const key = await v.newKey("correct horse battery");
  const one = await v.seal(s, key), two = await v.seal(s, key);
  assert.ok(!one.includes("Mika") && !one.includes("concern") && one !== two);
  assert.deepEqual((await v.unseal(one, "correct horse battery")).data, JSON.parse(JSON.stringify(s)));
  await assert.rejects(v.unseal(one, "wrong horse battery"));
  const box = JSON.parse(one), name = Object.keys(box).find((k) => typeof box[k] === "string" && box[k].length > 200);
  box[name] = (box[name][0] === "A" ? "B" : "A") + box[name].slice(1);
  await assert.rejects(v.unseal(JSON.stringify(box), "correct horse battery"));
  assert.ok(v.ROUNDS >= 600000);
});
test("Every text has English, Filipino and Cebuano", () => {
  const seen = [];
  const walk = (x) => {
    if (Array.isArray(x)) {
      if (x.length > 1 && x.every((y) => typeof y === "string") && / /.test(x[0])) seen.push(x);
      x.forEach(walk);
    } else if (x && typeof x === "object") Object.values(x).forEach(walk);
  };
  walk(plants); walk(remedies); walk(m.steps); walk(m.states); walk(m.chapters);
  assert.ok(seen.length > 100);
  for (const x of seen) assert.ok(x.length === 3 && x.every(Boolean), JSON.stringify(x).slice(0, 120));
  const s = m.blank(); m.mikaVisit(s, 2);
  const out = m.summary(s, 2, "Disyembre 25");
  assert.match(out, /Mga nota para sa konsulta[\s\S]*Ubo nga makapamata/);
  assert.ok(!out.includes("undefined"));
});
