"""Build dist/ from src/.

dist/                      the hosted site, where map code and pictures load only when needed
dist/dahon-offline.html    the same app in one file for a double-click demo (map tiles need internet)
"""
import json
import re
import sys
import webbrowser
from base64 import b64encode
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, DIST = ROOT / "src", ROOT / "dist"
JS = ["icons.js", "data.js", "remedies.js", "more.js", "look.js", "guide.js", "cites.js", "credits.js", "sound.js", "model.js", "vault.js", "capsule.js", "views.js", "map.js", "app.js"]
MAP = "https://tiles.openfreemap.org"
FONTS = [("Dahon Serif", "serif"), ("Dahon Sans", "sans")]

def read(name):
    # Normalize newlines so CSP hashes match on every platform.
    return (SRC / name).read_text(encoding="utf8")

def face(url):
    return "".join(f'@font-face{{font-family:"{n}";src:url({url(f)}) format("woff2");font-weight:200 900;font-display:swap}}' for n, f in FONTS)

def data_uri(path, kind):
    return f"data:{kind};base64," + b64encode((SRC / path).read_bytes()).decode()

def csp(script, style, extra):
    return (f"default-src 'none'; script-src {script}; style-src {style}; img-src {extra} data: blob:; font-src {extra} data:; "
            f"connect-src {MAP}; worker-src blob:; child-src blob:; form-action 'none'; base-uri 'none'; object-src 'none'")

def fill(head, scripts, policy):
    page = read("shell.html")
    for key, value in (("__HEAD__", head), ("__SCRIPTS__", scripts), ("__CSP__", policy)):
        page = page.replace(key, value)
    return page.encode("utf8")

def build():
    pictures = sorted((SRC / "assets").glob("*.webp"))
    # One file
    css = [face(lambda f: data_uri(f"assets/{f}.woff2", "font/woff2")) + read("style.css"), read("vendor/maplibre-gl.css")]
    art = "const ART=" + json.dumps({p.stem: data_uri(f"assets/{p.name}", "image/webp") for p in pictures}) + ";"
    js = [read("vendor/maplibre-gl.js"), art] + [read(f) for f in JS] + [read("places.js")]
    assert not any("</script" in s or "</style" in s for s in css + js)
    pin = lambda parts: " ".join("'sha256-" + b64encode(sha256(s.encode()).digest()).decode() + "'" for s in parts)
    out = {"dahon-offline.html": fill("".join(f"<style>{s}</style>" for s in css), "".join(f"<script>{s}</script>" for s in js), csp(pin(js), pin(css), ""))}
    # Hosted folder. A content hash in each name keeps stale caches from mixing versions.
    def hosted(name, text):
        body = text.encode("utf8")
        path = name.replace(".", "." + sha256(body).hexdigest()[:8] + ".")
        out[path] = body
        return path
    fonts = {f: f"assets/{f}.{sha256((SRC / 'assets' / (f + '.woff2')).read_bytes()).hexdigest()[:8]}.woff2" for _, f in FONTS}
    style = hosted("app.css", face(fonts.get) + read("style.css"))
    places = hosted("places.js", read("places.js"))
    script = hosted("app.js", "\n".join(read(f) for f in JS))
    head = f'<link rel="preload" href="assets/lagundi.webp" as="image"><link rel="prefetch" id="places" as="script" href="{places}">{"".join(f'<link rel="preload" href="{u}" as="font" type="font/woff2" crossorigin>' for u in fonts.values())}<link rel="stylesheet" href="{style}">'
    out["index.html"] = fill(head, f'<script src="{script}" defer></script>', csp("'self'", "'self'", "'self'"))
    for p in pictures:
        out["assets/" + p.name] = p.read_bytes()
    for f, path in fonts.items():
        out[path] = (SRC / "assets" / (f + ".woff2")).read_bytes()
    for p in (SRC / "vendor").iterdir():
        out["vendor/" + p.name] = p.read_bytes()
    out["LICENSES.md"] = (ROOT / "LICENSES.md").read_bytes()
    out[".nojekyll"] = b""  # GitHub Pages
    out["vercel.json"] = read("vercel.json").encode("utf8")  # security headers
    assert b"unsafe-inline" not in out["dahon-offline.html"] and not re.search(rb"__[A-Z]+__", out["index.html"])
    return out

if __name__ == "__main__":
    files = build()
    for old in DIST.rglob("*"):
        if old.is_file() and ".vercel" not in old.parts and old.relative_to(DIST).as_posix() not in files:
            old.unlink()
    for name, body in files.items():
        (DIST / name).parent.mkdir(parents=True, exist_ok=True)
        (DIST / name).write_bytes(body)
    print(f"dist/ {len(files)} files, offline copy {len(files['dahon-offline.html']) // 1024} KB")
    if "--open" in sys.argv:
        webbrowser.open((DIST / "dahon-offline.html").as_uri())
