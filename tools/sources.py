"""Write the plant and remedy part of docs/SOURCES.md from the app.  Run after changing content:  python tools/sources.py"""
import json, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
JS = """const {plants}=require('./src/data.js'),{refs,remedies}=require('./src/remedies.js');require('./src/more.js');const {cites}=require('./src/cites.js'),{lookRef}=require('./src/look.js'),g=require('./src/guide.js');
console.log(JSON.stringify({items:[plants,remedies].map(l=>l.map(p=>({id:p.id,name:Array.isArray(p.name)?p.name[0]:p.name,latin:p.latin,safetyId:p.safetyId,look:lookRef[p.id],how:p.how.map(h=>[h[0][0],refs[h[2]]]),studies:p.studies.map(s=>[s[0],s[3],s[6][0]])}))),cites,rules:[...g.herbRules,...g.skinRules,g.poison]}))"""
d = json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, encoding="utf8", check=True).stdout)
def url(i): return "https://pitahc.gov.ph/herbs-directory/" if i == "pitahc" else i if i.startswith("https") else f"https://pubmed.ncbi.nlm.nih.gov/{i[5:]}/" if i.startswith("pmid:") else "https://doi.org/" + i
def apa(i):
    if i not in d["cites"]: return f"<{url(i)}>"
    who, year, title, journal, vol, pages = d["cites"][i][:6]; n, _, issue = vol.partition("(")
    return f"{who} ({year}). {title} *{journal}{', ' + n if n else ''}*{'(' + issue if issue else ''}{', ' + pages if pages else ''}. <{url(i)}>"
out = []
for title, items in zip(("Plants", "Home remedies"), d["items"]):
    out.append(f"## {title}\n")
    for p in items:
        out.append(f"### {p['name']}" + (f" (*{p['latin']}*)" if p.get("latin") else "") + "\n")
        for what, (link, label) in p["how"]: out.append(f"- Steps, {what.lower()}: " + (f"[{label}]({link})" if link else label[0]))
        for kind, i, limit in p["studies"]: out.append(f"- Study ({kind}): {apa(i)} Limit: {limit}")
        if p.get("safetyId"): out.append(f"- Safety: {apa(p['safetyId'])}")
        if p.get("look"): out.append(f"- Appearance: [StuartXchange]({p['look']})")
        out.append("")
out += ["## Safety rules shown on the pages\n"] + [f"- {t.split('|')[0]} [{who}]({link})" for t, link, who in d["rules"]] + [""]
f = ROOT / "docs/SOURCES.md"; s = f.read_text(encoding="utf8")
f.write_text(s[:s.index("## Plants\n")] + "\n".join(out) + "\n" + s[s.index("## Facilities\n"):], encoding="utf8", newline="\n")
print(sum(len(x) for x in d["items"]), "items,", len(d["cites"]), "citations")
