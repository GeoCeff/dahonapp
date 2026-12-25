"""Write the picture list in LICENSES.md from src/credits.js.  Run after changing any picture:  python tools/licenses.py"""
import json, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
d = json.loads(subprocess.run(["node", "-e", "const c=require('./src/credits.js');console.log(JSON.stringify(c))"], cwd=ROOT, capture_output=True, text=True, encoding="utf8", check=True).stdout)
f = ROOT / "LICENSES.md"
top = f.read_text(encoding="utf8").split("\n## Pictures\n")[0]
cell = lambda s: str(s).replace("|", "\\|")
rows = "\n".join(f"| `{k}` | [{cell(t)}]({page}) | {cell(by)} | [{lic}]({d['licenseUrl'][lic]}) | {cell(change)} |" for k, (_, t, by, page, lic, change) in sorted(d["credits"].items()))
steps = sorted(p.stem for p in (ROOT / "src/assets").glob("step-*.webp"))
f.write_text(f"""{top}
## Pictures

{len(d['credits'])} plant and remedy pictures. Each row gives the title with a link to its source page, the author, the license with a link, and what was changed. All were converted to WebP. Our adapted versions of CC BY-SA pictures are shared under the same license as the original.

| File | Title and source | Author | License | Changes |
|---|---|---|---|---|
{rows}

## Step drawings

{len(steps)} drawings of kitchen tools, ingredients and steps (`step-*.webp`) were made for Dahon with {d['MADE']}, an AI image tool, on {d['MADE_ON']}. Google does not claim ownership of what users generate ([Google Terms of Service](https://policies.google.com/terms)). They illustrate a step and must not be used to identify a plant.
""", encoding="utf8", newline="\n")
print(len(d["credits"]), "credits,", len(steps), "step drawings")
