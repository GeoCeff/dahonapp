"""Rebuild src/places.js from PhilHealth's two national lists and OpenStreetMap.

    python tools/places.py FOLDER

FOLDER holds rows.json (every table row of HOSP_093026.pdf and YAKAP.pdf),
towns.json (OSM place=city|town nodes) and health_facilities.geojson
(HOT export of OSM health facilities, ODbL). A pin is kept only when the same
town has one place with the same name. Everything else is listed without a pin.
"""
import json, re, sys, unicodedata
from collections import Counter, defaultdict
from math import cos, hypot, radians
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1])
ISLANDS = {
    "Luzon": "Metro Manila|Abra|Albay|Apayao|Aurora|Bataan|Batanes|Batangas|Benguet|Bulacan|Cagayan|Camarines Norte|Camarines Sur|Catanduanes|Cavite|Ifugao|Ilocos Norte|Ilocos Sur|Isabela|Kalinga|La Union|Laguna|Marinduque|Masbate|Mountain Province|Nueva Ecija|Nueva Vizcaya|Occidental Mindoro|Oriental Mindoro|Palawan|Pampanga|Pangasinan|Quezon|Quirino|Rizal|Romblon|Sorsogon|Tarlac|Zambales",
    "Visayas": "Aklan|Antique|Biliran|Bohol|Capiz|Cebu|Eastern Samar|Guimaras|Iloilo|Leyte|Negros Occidental|Negros Oriental|Northern Samar|Siquijor|Southern Leyte|Western Samar",
    "Mindanao": "Agusan del Norte|Agusan del Sur|Basilan|Bukidnon|Camiguin|Davao de Oro|Davao del Norte|Davao del Sur|Davao Occidental|Davao Oriental|Dinagat Islands|Lanao del Norte|Lanao del Sur|Maguindanao del Norte|Maguindanao del Sur|Misamis Occidental|Misamis Oriental|North Cotabato|Sarangani|South Cotabato|Sultan Kudarat|Sulu|Surigao del Norte|Surigao del Sur|Tawi-Tawi|Zamboanga del Norte|Zamboanga del Sur|Zamboanga Sibugay",
}
PROVINCES = {p.upper(): p for v in ISLANDS.values() for p in v.split("|")}
CITIES = {"BAGUIO": "Benguet", "DAGUPAN": "Pangasinan", "SANTIAGO": "Isabela", "ANGELES": "Pampanga", "OLONGAPO": "Zambales", "LUCENA": "Quezon", "PUERTO PRINCESA": "Palawan", "NAGA": "Camarines Sur", "BACOLOD": "Negros Occidental", "ILOILO": "Iloilo", "CEBU": "Cebu", "LAPU-LAPU": "Cebu", "MANDAUE": "Cebu", "ORMOC": "Leyte", "TACLOBAN": "Leyte", "ZAMBOANGA": "Zamboanga del Sur", "CAGAYAN DE ORO": "Misamis Oriental", "ILIGAN": "Lanao del Norte", "DAVAO": "Davao del Sur", "COTABATO": "Maguindanao del Norte"}
NCR = {"CALOOCAN", "MANILA", "LAS PIÑAS", "MAKATI", "MALABON", "MANDALUYONG", "MARIKINA", "MUNTINLUPA", "NAVOTAS", "PARAÑAQUE", "PASAY", "PASIG", "PATEROS", "QUEZON", "SAN JUAN", "TAGUIG", "VALENZUELA"}

NCR_GROUPS = {n + " CITY" for n in NCR} | {"PATEROS", "CITY OF MANILA", "PROVINCE OF RIZAL"}
plain = lambda s: unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().upper()
ROMAN = dict(zip("I II III IV V VI VII VIII IX X XI XII".split(), map(str, range(1, 13))))
WORDS = {"STA": "SANTA", "STO": "SANTO", "ST": "SAINT", "GEN": "GENERAL", "DRA": "DR", "DOCTOR": "DR", "HOSP": "HOSPITAL", "CTR": "CENTER", "CENTRE": "CENTER", "MED": "MEDICAL", "MEM": "MEMORIAL", "PROV": "PROVINCIAL", "GOV": "GOVERNOR", "BRGY": "BARANGAY", "CLINICS": "CLINIC", "HOSPITALS": "HOSPITAL"}
STOP = set("THE OF AND INC OPC CORP CORPORATION CO LTD INCORPORATED DE DEL LA & A".split())
TYPES = set("HOSPITAL MEDICAL CENTER GENERAL CLINIC INFIRMARY".split())

def words(name):
    s = plain(name).replace("ALLIED CARE EXPERTS (ACE)", "ACE").replace("ALLIED CARE EXPERTS", "ACE").replace("'", "")
    s = re.sub(r"\bRHU\b", "RURAL HEALTH UNIT", re.sub(r"\bCHO\b", "CITY HEALTH OFFICE", re.sub(r"\bMHO\b", "MUNICIPAL HEALTH OFFICE", s)))
    s = re.sub(r"(UNIT|RHU)-?(\d)", r"\1 \2", s)
    out = [WORDS.get(w, ROMAN.get(w, w)) for w in re.findall(r"[A-Z0-9]+", s)]
    return frozenset(w for w in out if w not in STOP and len(w) > (0 if w.isdigit() else 1))

def town_key(s):
    s = re.sub(r"\(.*?\)|\bCITY OF\b|\bCITY\b|\bPOB\b", " ", plain(s))
    s = re.sub(r"\bSTA\b\.?", "SANTA", re.sub(r"\bSTO\b\.?", "SANTO", s)).replace("PRES.", "PRESIDENT").replace("GEN.", "GENERAL")
    return re.sub(r"[^A-Z0-9]", "", s)

SMALL = {"of", "the", "and", "de", "del", "la", "sa", "ng", "at", "for", "in", "y"}
CAPS = set("ACE II III IV VI VII VIII IX XI XII RHU CHO MHO UP UST AFP PNP DOH OFW OPC JP SM MCU MMG CPG BHS TB HIV NMMC VRP UERM AMOSUP IMAP FEU NRMF DLSU SLU JR SR CDO GMA QC LGU PGH OLFU HMO SLMC KM NCR AUF WVSU MSU ADELA".split()) - {"ADELA"}
def nice(s):
    def one(m):
        w = m.group(0); low = w.lower()
        if w.upper() in CAPS and w.upper() not in {"JR", "SR"}: return w.upper()
        if low in SMALL and m.start() and s[m.start() - 1] == " ": return low
        if re.fullmatch(r"(?:[IVX]+)", w.upper()) and w.upper() in ROMAN: return w.upper()
        return w[0].upper() + low[1:]
    s = re.sub(r"\s+", " ", s.replace("Ã‘", "Ñ").replace("Ã±", "ñ")).strip(" ,;")
    out = re.sub(r"[^\W\d_]+(?:['’][^\W\d_]+)?", one, s)
    return re.sub(r",? (Inc|Corp|Opc|OPC)\b\.?$", "", out).replace("'", "’").replace(" - ", " – ").replace("( ", "(").strip(" ,.")

def phone(raw, metro=False):
    """First listed number, only when its shape is certain. Lists drop leading zeros."""
    first = re.split(r"[/;,]| to |loc|or ", raw, flags=re.I)[0]; d = re.sub(r"\D", "", first)
    if re.fullmatch(r"0?9\d{9}", d): d = d.zfill(11); return f"({d[:4]}) {d[4:7]}-{d[7:]}"
    if re.fullmatch(r"(?:0?2)[2-8]\d{7}", d): d = d[-8:]; return f"(02) {d[:4]}-{d[4:]}"
    if re.fullmatch(r"0?[3-8]\d[2-9]\d{6}", d): d = d.zfill(10); return f"({d[:3]}) {d[3:6]}-{d[6:]}"
    if metro and re.fullmatch(r"8\d{7}|[57]\d{7}", d): return f"(02) {d[:4]}-{d[4:]}"
    return raw.strip()[:60] if d else ""  # shown as listed, without a call button

def km(a, b):
    return hypot(a[0] - b[0], (a[1] - b[1]) * cos(radians(a[0]))) * 111.2

# --- PhilHealth
rows, stats = [], Counter()
for lst, data in json.load(open(SRC / "rows.json", encoding="utf8")).items():
    group = ""
    for r in data:
        if not r[1].isdigit():
            head = " ".join(c for c in r[1:] if c)
            if not head.startswith("NAME OF"): group = head
            continue
        no, name, raw, street, town, sector = (r[1], r[2], r[5], r[7], r[8], r[10]) if lst == "HOSP" else (r[1], r[2], r[3], r[5], r[6], r[8])
        g = re.sub(r"^CITY OF | CITY$|^PROVINCE OF | PROVINCE$", "", group) if group != "MOUNTAIN PROVINCE" else group
        city = group.endswith(" CITY") or group.startswith("CITY OF") or group == "PATEROS"
        province = "Metro Manila" if city and g in NCR else CITIES[g] if city else PROVINCES[g]
        rows.append(dict(list=lst[0], no=int(no), raw=name, name=nice(name), street=nice(street), phone=phone(raw, group in NCR_GROUPS), sector=sector, level={"INF/DISP": "Infirmary"}.get(r[4], nice(r[4])) if lst == "HOSP" else "",
                         province=province, town=(g if city else town).strip() or town, part=nice(town.split(",")[0]) if g == "MANILA" and "," in town else ""))

# --- OpenStreetMap, grouped by province and town
osm = defaultdict(list); centers = defaultdict(list); alias = {"SAMAR": "WESTERNSAMAR", "COTABATO": "NORTHCOTABATO", "COMPOSTELAVALLEY": "DAVAODEORO"}
def prov_key(p):
    k = re.sub(r"[^A-Z]", "", plain(p)); return "METROMANILA" if "MANILA" in k or "NCR" in k else alias.get(k, k)
def points(g):
    c = g["coordinates"]
    while isinstance(c[0], list) and isinstance(c[0][0], list): c = c[0]
    return c if isinstance(c[0], list) else [c]
for f in json.load(open(SRC / "hdx/health_facilities.geojson", encoding="utf8"))["features"]:
    p = f["properties"]
    if not p["adm3_name"]: continue
    pts = points(f["geometry"]); lat = sum(x[1] for x in pts) / len(pts); lon = sum(x[0] for x in pts) / len(pts)
    pk = prov_key(p["adm2_name"]); tk = "MANILA" if pk == "METROMANILA" and re.search("First|City of Manila", p["adm2_name"]) else town_key(p["adm3_name"])
    centers[pk, tk].append((lat, lon))
    kind = f'{p["amenity"]} {p["healthcare"]}'
    if p["name"] and not re.search("dentist|pharmacy|veterinary|laboratory|optometrist|blood", kind): osm[pk, tk].append((words(p["name"]), kind, p["id"], round(lat, 6), round(lon, 6), p["name"]))
nodes = defaultdict(list); is_city = set()
for t in json.load(open(SRC / "towns.json", encoding="utf8"))["elements"]: nodes[town_key(t["tags"]["name"])].append((t["lat"], t["lon"])); is_city |= {(t["lat"], t["lon"])} if t["tags"]["place"] == "city" else set()

def center(pk, tk):
    near = centers.get((pk, tk)); opts = nodes.get(tk, [])
    if near:
        mid = tuple(sorted(v)[len(v) // 2] for v in zip(*near))
        best = min(opts, key=lambda o: km(o, mid), default=None)
        return best if best and km(best, mid) < 25 else mid
    if len(opts) == 1: return opts[0]
    # Several towns share the name: accept one only if it alone is near the province.
    around = [c for (p, _), v in centers.items() if p == pk for c in v[:3]]
    opts = [o for o in opts if any(km(o, c) < 30 for c in around)]
    return opts[0] if len(opts) == 1 else None

def match(r):
    pk, tk = prov_key(r["province"]), town_key(r["town"]); have = osm.get((pk, tk), [])
    local = words(r["town"]) | words(r["province"]) | {"CITY", "MUNICIPAL", "PHILIPPINES"}
    want = words(r["raw"]); core = want - local
    hits = [o for o in have if o[0] == want] or [o for o in have if core and o[0] - local == core and len(core - TYPES) > 0]
    if not hits and r["list"] == "H" and len(core - TYPES) > 1:
        hits = [o for o in have if o[0] - local - TYPES == core - TYPES and "hospital" in o[1]]
    if hits and max(km(a[3:5], b[3:5]) for a in hits for b in hits) > 0.4: stats["ambiguous"] += 1; return None
    return min(hits, key=lambda o: ("hospital" not in o[1], o[2][0] == "n")) if hits else None

# A clinic brand with several branches cannot be told apart by name, so it gets no pin.
branches = Counter(words(r["raw"]) - TYPES for r in rows if r["list"] == "Y" and r["sector"] == "P")
mapped = Counter(o[0] - TYPES for v in osm.values() for o in v)
def chain(r):
    k = words(r["raw"]) - TYPES
    return r["list"] == "Y" and r["sector"] == "P" and (branches[k] > 1 or mapped[k] > 1)
for r in rows: r["osm"] = None if chain(r) else match(r)
used = Counter((r["list"], r["osm"][2]) for r in rows if r["osm"])
for r in rows:
    if r["osm"] and used[r["list"], r["osm"][2]] > 1: stats["shared"] += 1; r["osm"] = None

# A hospital on both lists is one place. It keeps its hospital row and gains the Yakap number.
hosp = defaultdict(list)
for r in rows:
    if r["list"] == "H": hosp[r["province"], town_key(r["town"]), words(r["raw"])].append(r)
keep = []
for r in rows:
    twin = hosp.get((r["province"], town_key(r["town"]), words(r["raw"]))) if r["list"] == "Y" else None
    if twin and len(twin) == 1 and not twin[0].get("yakap"): twin[0]["yakap"] = r["no"]
    else: keep.append(r)

if __name__ == "__main__":
    def kind(r):
        n = plain(r["raw"])
        if r["list"] == "H" or re.search("HOSPITAL|INFIRMARY", n): return "hospital"
        return "primary" if re.search(r"HEALTH (UNIT|CENTER|OFFICE|DEPARTMENT|STATION|SERVICE)|\bRHU|\bCHO\b|\bMHO\b", n) else "clinic"
    towns, out = {}, []
    for r in keep:
        tk = (r["province"], town_key(r["town"]))
        if tk not in towns:
            c = center(prov_key(r["province"]), tk[1]); stats["town without center"] += not c
            name = nice(re.sub(r"\(.*?\)", "", r["town"])); 
            if (c in is_city or re.search(r"\bCITY\b", r["town"])) and not name.endswith("City") and name != "Manila": name += " City"
            towns[tk] = [len(towns), name, r["province"], *([round(c[0], 4), round(c[1], 4)] if c else [0, 0])]
        o = r["osm"]
        out.append([r["list"], r["no"], "hcp"["hospital clinic primary".split().index(kind(r))], r["name"], r["street"], r["part"], towns[tk][0], r["phone"], r["level"], r.get("yakap", 0), r["sector"], *(["".join((o[2][0], o[2].split("/")[1])), o[3], o[4]] if o else [])])
    print(dict(stats), "rows", len(rows), "kept", len(out), "pinned", sum(len(x) > 11 for x in out), "H pinned", sum(len(x) > 11 and x[0] == "H" for x in out), "phones", sum(bool(x[7]) for x in out), "towns", len(towns))
    dump = lambda v: "[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in v) + "\n]"
    text = f"""// Generated by tools/places.py. Do not edit by hand.
// PhilHealth hospital list (30 Sep 2026) and Yakap list (30 Nov 2026).
// Positions: OpenStreetMap, 1 Dec 2026 export, ODbL. No position means no confident match.
// towns: [name, province, lat, lon of the town itself]
// places: [list, no, kind, name, street, district, town, phone, level, Yakap no, sector, osm, lat, lon]
addPlaces({dump([v[1:] for v in towns.values()])}, {dump(out)});
"""
    (ROOT / "src/places.js").write_text(text, encoding="utf8", newline="\n"); print(len(text.encode()) // 1024, "KB")
