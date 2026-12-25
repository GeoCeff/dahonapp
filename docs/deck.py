"""Rebuild docs/Dahon.pdf from the current app: python build.py && python docs/deck.py"""
import sys
from base64 import b64encode
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
APP = (ROOT / "dist/dahon-offline.html").as_uri()
SITE = "dahonapp.vercel.app"
uri = lambda b, kind: f"data:{kind};base64,{b64encode(b).decode()}"
font = lambda n: uri((ROOT / f"src/assets/{n}.woff2").read_bytes(), "font/woff2")
plate = uri((ROOT / "src/assets/lagundi.webp").read_bytes(), "image/webp")
CSS = f"""@font-face{{font-family:S;src:url({font('serif')});font-weight:200 900}}@font-face{{font-family:N;src:url({font('sans')});font-weight:200 900}}
@page{{size:1280px 720px;margin:0}}*{{box-sizing:border-box;margin:0}}body{{font:400 25px/1.45 N;color:#102d24}}
section{{width:1280px;height:720px;padding:64px 76px;display:grid;grid-template-columns:1fr auto;gap:64px;align-items:center;break-after:page;background:#f7faf6;overflow:hidden;position:relative}}
section:last-child{{break-after:auto}}.dark{{background:#103e31;color:#fff}}h1{{font:400 84px/1.05 S;letter-spacing:-.02em}}h2{{font:400 50px/1.12 S;letter-spacing:-.015em;margin-bottom:26px}}
p+p{{margin-top:18px}}.dark p{{color:#dcebe2}}small{{position:absolute;left:76px;bottom:30px;font-size:16px;color:#47635a}}.dark small{{color:#b9d2c5}}
.phones{{display:flex;gap:24px}}.phones img{{height:560px;border-radius:26px;border:7px solid #102d24}}.plate{{height:720px;margin:-64px -76px;background:#c9e8d6;padding:40px;width:440px}}.plate img{{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}}
ul{{padding-left:26px}}li+li{{margin-top:12px}}b{{color:#14593f}}.dark b{{color:#f7db80}}"""

def shoot(browser):
    shots = {}
    plan = dict(home=[], step=["mika", "go:step:8"], plant=["go:plant:lagundi"], use=["go:plant:lagundi", "jump:use"], safe=["go:plant:lagundi", "jump:safe"], map=["go:map", "pick:H1299"], doctor=["mika", "go:doctor"], rx=["mikaRx"], unclear=["mikaRx", "go:rxview:mika-b"], ceb=["lang:2", "mika", "go:step:3"])
    for name, acts in plan.items():
        page = browser.new_page(viewport=dict(width=390, height=800), device_scale_factor=2, timezone_id="Asia/Manila")
        page.goto(APP); page.wait_for_function("ui.ready")
        for a in acts if name == "ceb" else ["lang:0", *acts]:
            page.evaluate("k=>{const [n,...a]=k.split(':');act[n](...a)}", a)
        if name == "use":  # stop at the first pictured step
            page.wait_for_timeout(1200)
            page.evaluate("()=>document.querySelector('#p-use img').scrollIntoView({block:'center',behavior:'instant'})")
        page.evaluate("()=>{toastBox.innerHTML='';document.activeElement.blur()}")
        page.wait_for_timeout(5000 if name == "map" else 1500)
        shots[name] = uri(page.screenshot(type="jpeg", quality=82), "image/jpeg")
        page.close()
    return shots

def slides(s):
    ph = lambda *names: '<div class="phones">' + "".join(f'<img alt="Dahon screen" src="{s[n]}">' for n in names) + "</div>"
    return [
        f'<section class="dark"><div><h1>Dahon</h1><p style="font:400 32px/1.3 S;margin-top:24px">“Giubo ka? Sulayi daw ang lagundi.”</p><p>A companion for one clinic visit, in Filipino, Cebuano and English.</p></div><div class="plate"><img alt="" src="{plate}"></div><small>Geo and Jay Loyd · E-Konsulta Christmas Hackathon 2026</small></section>',
        f'<section><div><h2>A few minutes, and a lot to remember</h2><p>Mika has coughed for three days. She took a medicine but forgot its name. Her aunt gave her boiled leaves.</p><p>Dahon asks one question at a time. <b>“I don’t know” is a real answer</b>, and nothing is guessed.</p></div>{ph("home", "step")}<small>Mika is invented.</small></section>',
        f'<section><div><h2>What is known about a plant, and what isn’t</h2><p>34 Philippine medicinal plants and 30 home remedies, with what to prepare, pictured steps and cited studies.</p><p>A question goes to the doctor’s list. <b>Reading about a plant is never recorded as taking it.</b></p></div>{ph("plant", "use")}<small>Study notes come from abstracts. Clinician review is not yet done.</small></section>',
        f'<section><div><h2>Safety gets as much room as the steps</h2><ul><li>Side effects, and who should ask a doctor first</li><li>Danger signs, with 911 on every screen</li><li>If a source gives no amount, the page <b>says so</b></li><li>If we found no good human study, it <b>says that too</b></li></ul></div>{ph("safe")}<small>Written by students from published sources. A clinician must review it before real use.</small></section>',
        f'<section><div><h2>Somewhere to go</h2><p>5,247 PhilHealth-listed hospitals and Yakap clinics across the Philippines, with search, calling and directions.</p><p>If the map fails, <b>the list still works</b>.</p></div>{ph("map")}<small>PhilHealth lists, September and November 2026. Map © OpenStreetMap contributors. Call first.</small></section>',
        f'<section><div><h2>Before and after the doctor</h2><p>One page in the patient’s own words to show, hide or print.</p><p>Then the prescription, copied exactly. <b>Unclear text can’t become a schedule</b> until someone confirms it.</p></div>{ph("doctor", "rx")}<small>No diagnosis, prescribing or interaction checks.</small></section>',
        f'<section><div><h2>Private by default, in your language</h2><ul><li>No account, tracking or server for health notes</li><li>Notes save on the device, encrypted, and clear in one tap</li><li>Works offline, except the map picture</li><li>Filipino, Cebuano and English</li></ul></div>{ph("ceb")}</section>',
        f'<section style="grid-template-columns:1fr 1fr;align-items:start;padding-top:90px"><div><h2>Small enough to keep running</h2><p>Dahon is a set of plain web files. With no accounts and no health database, there is <b>little to host and no patient records to guard</b>.</p><p>A clinic could share it as a link or QR code, with nothing to connect.</p></div><div><h2>What it still needs</h2><ul><li>A clinician to review every plant and remedy page</li><li>Fluent Filipino and Cebuano readers</li><li>A privacy and legal review</li><li>Someone to refresh the clinic list</li></ul></div><small>Plain JavaScript, MapLibre, OpenFreeMap and Python tests. AI helped write the code and draw the step pictures. No AI runs in the app.</small></section>',
        f'<section class="dark"><div><h2>What we want to learn next</h2><p style="max-width:660px">Does a short note help people remember more? We would compare matched invented cases with and without Dahon.</p><p style="max-width:660px">First come clinical, privacy and language reviews. <b>We make no claim yet about time saved or health outcomes.</b></p><p style="font:600 36px S;margin-top:40px">{SITE}</p><p style="font-size:20px;margin-top:8px">github.com/GeoCeff/dahonapp</p></div><div class="plate"><img alt="" src="{plate}"></div><small>Geo and Jay Loyd · Daghang salamat</small></section>',
    ]

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport=dict(width=1280, height=720))
    page.set_content(f'<html lang="en"><title>Dahon</title><style>{CSS}</style>' + "".join(slides(shoot(browser))))
    page.wait_for_timeout(500)
    page.pdf(path=ROOT / "docs/Dahon.pdf", width="1280px", height="720px", print_background=True)
    if len(sys.argv) > 1: page.screenshot(path=sys.argv[1], full_page=True)
    browser.close()
