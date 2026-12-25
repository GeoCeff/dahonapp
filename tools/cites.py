"""Check every study in the app against PubMed and write src/cites.js with an APA 7 citation for each.

Run after adding a study:  python tools/cites.py
Stops with an error if a paper is missing, retracted, or its year or first author does not match the app.
"""
import json, re, subprocess, time, urllib.parse, urllib.request, sys, html
import xml.etree.ElementTree as ET
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
API = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
JS = """const {plants}=require('./src/data.js');const r=require('./src/remedies.js');require('./src/more.js');const o={};
for(const p of [...plants,...r.remedies]){for(const s of p.studies)(o[s[3]]??={year:s[1],who:s[2],kind:s[0],in:[]}).in.push(p.id);if(p.safetyId&&!/^http|^pitahc/.test(p.safetyId))(o[p.safetyId]??={year:0,who:'',kind:'',in:[]}).in.push(p.id)}
console.log(JSON.stringify(o))"""

def get(path, **q):
    for wait in (0, 2, 5, 9):
        time.sleep(wait + .36)
        try: return urllib.request.urlopen(API + path + "?" + urllib.parse.urlencode(q), timeout=30).read()
        except OSError as e: err = e
    raise err

SMALL = {"a", "an", "and", "as", "at", "by", "de", "for", "in", "of", "on", "or", "the", "to", "und", "with"}
def title_case(name):   # APA writes journal names in title case. PubMed often does not.
    name = name.split(" = ")[0].replace("PloS one", "PLOS ONE").replace("PloS One", "PLOS ONE")
    return " ".join(w if i and w in SMALL else "-".join(x[:1].upper() + x[1:] for x in w.split("-")) for i, w in enumerate(name.split()))

def main():
    used = json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True, encoding="utf8").stdout)
    pm = {}
    for i in used:
        if i.startswith("pmid:"): pm[i] = i[5:]
    dois = [i for i in used if not i.startswith("pmid:")]
    for n in range(0, len(dois), 12):   # one search for a dozen DOIs
        some = dois[n:n + 12]
        ids = json.loads(get("esearch.fcgi", db="pubmed", retmode="json", retmax=60, term=" OR ".join(f'"{d}"[doi]' for d in some)))["esearchresult"]["idlist"]
        for d in some: pm.setdefault(d, None)
        pm["_" + str(n)] = ",".join(ids)
    ids = sorted({x for v in pm.values() if v for x in v.split(",")})
    root = ET.fromstring(get("efetch.fcgi", db="pubmed", retmode="xml", id=",".join(ids)))
    out, bad = {}, []
    for a in root.iter("PubmedArticle"):
        t = lambda p, n=a: "".join(n.find(p).itertext()).strip() if n.find(p) is not None else ""
        doi = next((x.text for x in a.find("PubmedData/ArticleIdList") if x.get("IdType") == "doi"), "") or t(".//ELocationID[@EIdType='doi']")
        pid = t(".//PMID")
        key = next((k for k in used if k.lower() == doi.lower() or k == "pmid:" + pid), None)
        if not key: continue
        names = []
        for x in a.findall(".//AuthorList/Author"):
            last, ini = t("LastName", x), t("Initials", x)
            names.append(f"{last}, {' '.join(c + '.' for c in ini)}" if last else t("CollectiveName", x))
        who = names[0] if len(names) == 1 else (", ".join(names[:-1]) + ", & " + names[-1] if len(names) <= 20 else ", ".join(names[:19]) + ", . . . " + names[-1])
        j = a.find(".//Journal"); year = t("JournalIssue/PubDate/Year", j) or t("JournalIssue/PubDate/MedlineDate", j)[:4]
        epub = t(".//ArticleDate/Year"); vol, iss = t("JournalIssue/Volume", j), t("JournalIssue/Issue", j); pages = t(".//MedlinePgn")
        m = re.fullmatch(r"([A-Za-z]*)(\d+)-(\d+)", pages)
        if m: pages = f"{m[1]}{m[2]}–{m[1]}{m[2][:-len(m[3])] + m[3] if len(m[3]) < len(m[2]) else m[3]}"
        title = t(".//ArticleTitle").rstrip("."); title += "" if title.endswith("?") else "."
        jour = title_case(re.sub(r" \(.*?\)$", "", t("Title", j)).split(" : ")[0])
        types = [x.text for x in a.iter("PublicationType")]; links = [x.get("RefType") for x in a.iter("CommentsCorrections")]
        if "Retracted Publication" in types or "RetractionIn" in links: bad.append((key, "RETRACTED"))
        if "ExpressionOfConcernIn" in links: bad.append((key, "EXPRESSION OF CONCERN"))
        u = used[key]
        if u["year"] and str(u["year"]) not in (year, epub): bad.append((key, "year", u["year"], year, epub, title))
        first = re.sub(r"[^a-z]", "", re.split(r"[ ,]", u["who"])[0].lower()); real = re.sub(r"[^a-z]", "", html.unescape(names[0].lower())) if names else ""
        if u["who"] and first[:4] not in real: bad.append((key, "author", u["who"], names[:1], title))
        out[key] = [who, year, title, jour, (vol + (f"({iss})" if iss else "")), pages, pid, "review" if {"Systematic Review", "Meta-Analysis"} & set(types) else "trial" if "Randomized Controlled Trial" in types else ""]
    miss = [k for k in used if k not in out]
    print(len(out), "of", len(used), "found in PubMed")
    for m in miss: print("NOT IN PUBMED", m, used[m]["who"], used[m]["in"])
    for b in bad: print("PROBLEM", *b)
    return used, out, miss, bad

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf8")
    used, out, miss, bad = main()
    # Papers that PubMed does not index are written by hand here.
    extra = json.loads((ROOT / "tools/cites-extra.json").read_text(encoding="utf8")) if (ROOT / "tools/cites-extra.json").exists() else {}
    out.update({k: v for k, v in extra.items() if k in used})
    body = '"use strict";\n// Made by tools/cites.py from PubMed. Do not edit by hand.\n// id: [authors, year, title, journal, volume(issue), pages, PubMed id, design]\nconst cites = ' + json.dumps(dict(sorted(out.items())), ensure_ascii=False, indent=0) + ';\nif (typeof module !== "undefined") module.exports = { cites };\n'
    (ROOT / "src/cites.js").write_text(body, encoding="utf8")
    sys.exit(1 if bad or [m for m in miss if m not in extra] else 0)
