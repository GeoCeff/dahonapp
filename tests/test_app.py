"""Browser checks on the built files. Invented inputs only.

python tests/test_app.py            run every part in parallel
python tests/test_app.py journey    run one part
Map tiles are stubbed, so results do not depend on the network. `live` checks the real map.
"""
import json
import os
import subprocess
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
AXE = Path(os.getenv("AXE_PATH", ROOT / "node_modules/axe-core/axe.min.js"))
FILE = (ROOT / "dist/dahon-offline.html").as_uri()
SHOTS = os.getenv("CAPTURE")
BAD = "<img src=x onerror=window.pwned=1>&\"'"

class App:
    def __init__(self, browser, width=390, height=844, url=FILE, tiles="stub", **options):
        self.width, self.errors, self.requests = width, [], []
        self.context = browser.new_context(viewport=dict(width=width, height=height), accept_downloads=True, timezone_id=options.pop("tz", "Asia/Manila"), **options)
        self.context.set_default_timeout(6000)
        self.context.route("https://**/*", self.route)
        self.tiles = tiles
        # The app opens in English. These journeys are written in Filipino, as if chosen on an earlier visit.
        self.context.add_init_script("try{localStorage.getItem('dahon-lang')??localStorage.setItem('dahon-lang','1')}catch{}")
        self.p = self.context.new_page()
        self.watch(self.p)
        self.p.goto(url); self.wait("ui.ready")
    def watch(self, page):
        # Headless Chromium resets its software GPU on first use. MapLibre recovers, and `wait` proves it.
        page.on("pageerror", lambda e: None if str(e).strip() == "Could not compile fragment shader:" else self.errors.append(str(e)))
        page.on("console", lambda m: self.errors.append(m.text) if m.type == "error" and "ERR_" not in m.text else None)
        page.on("request", lambda r: self.requests.append(r.url) if r.url.startswith("http") else None)
    def route(self, route):
        url = route.request.url
        if self.tiles == "live": route.continue_()
        elif self.tiles == "stub" and "openfreemap" in url:
            if url.endswith("/planet"):
                route.fulfill(json=dict(tilejson="3.0.0", tiles=["https://tiles.openfreemap.org/t/{z}/{x}/{y}.pbf"], minzoom=0, maxzoom=14, vector_layers=[dict(id=x, fields={}) for x in 'landcover park landuse water waterway building transportation transportation_name place'.split()]), headers={"access-control-allow-origin": "*"})
            else: route.fulfill(body=b"", headers={"access-control-allow-origin": "*"})
        else: route.abort()
    def at(self, key): return self.p.locator(f'[data-do="{key}"]:visible').first
    def tap(self, key): self.at(key).click()
    def do(self, key): self.p.evaluate("k=>{const [n,...a]=k.split(':');act[n](...a)}", key)
    def speak(self, lang): self.p.locator("#lang").select_option(str(lang)); self.wait("l=>lang===l", arg=int(lang))
    def text(self, where="main"): return self.p.locator(where).inner_text()
    def js(self, code): return self.p.evaluate(code)
    def wait(self, code, timeout=6000, arg=None):
        """Playwright's own wait uses eval inside the page, which the app's CSP blocks."""
        for _ in range(timeout // 50):
            if self.p.evaluate(code, arg): return
            self.p.wait_for_timeout(50)
        raise AssertionError("Timed out: " + code)
    def has(self, *words, where="main"):
        text = self.text(where)
        for w in words: assert w in text, (w, text[:900])
    def hasnt(self, *words, where="body"):
        text = self.text(where)
        for w in words: assert w not in text, w
    def look(self, label):
        """Overflow, single heading, WCAG A/AA."""
        p = self.p
        if not self.js("!!window.axe"): p.evaluate(AXE.read_text(encoding="utf8"))
        p.wait_for_timeout(320)
        assert "undefined" not in self.text("body"), label
        wide = self.js("[document.documentElement.scrollWidth, innerWidth, [...document.querySelectorAll('main *')].filter(e=>e.getClientRects().length && !e.closest('.chips,.filters,.strip,.vh,#map,.plate,.shelf') && e.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(e=>e.outerHTML.slice(0,120))]")
        assert wide[0] <= wide[1] and not wide[2], (label, self.width, wide)
        assert p.locator("h1:visible").count() == 1, (label, "h1")
        if SHOTS: p.screenshot(path=f"{SHOTS}/{label}-{self.width}.png", full_page=True)
        found = p.evaluate("""async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])""")
        assert not found, (label, self.width, found)
    def close(self):
        assert not self.errors, self.errors[:3]
        assert not self.js("window.pwned"), "markup ran"
        assert all("openfreemap.org" in u or u.startswith("http://127.0.0.1") for u in self.requests), self.requests
        self.context.close()

def journey(b):
    """Interview, edits, summary and exports, with taps and typing only."""
    a = App(b); p = a.p
    a.tap("start"); a.has("Bago ka magsulat"); a.tap("agree")
    p.locator("[data-field]").first.fill(BAD)
    a.speak(2); a.has("Unsay gusto"); assert p.locator("[data-field]").first.input_value() == BAD; a.speak(1)
    a.tap("next"); a.tap("back"); assert p.locator("[data-field]").first.input_value() == BAD
    p.go_forward()
    a.tap("next")  # nothing written: skipped, not blocked
    for i in range(20):  # answer unknown until the medicine list
        if a.js("steps[+route.id].id") == "products": break
        a.tap("alt:unknown"); a.tap("next")
    first = p.locator("form [data-field]").first
    first.fill("Boteng asul"); p.locator("form[data-form=item] button.btn").first.click(); a.has("Boteng asul")
    a.tap("itemNew"); p.locator("form [data-field]").first.fill("Draft lang")
    a.tap("next"); a.tap("back"); a.has("Boteng asul", "Draft lang")  # unfinished entry was kept
    a.tap("itemEdit:1"); p.locator("form [data-field]").first.fill("Binago"); p.locator("form[data-form=item] button.btn").first.click(); a.has("Binago"); a.hasnt("Draft lang")
    a.tap("itemDrop:1"); a.hasnt("Binago", where="main"); a.tap("undo"); a.has("Binago")
    a.tap("alt:none"); a.hasnt("Boteng asul", where="main"); a.tap("undo"); a.has("Boteng asul")
    a.do("go:summary"); a.has(BAD, "Boteng asul", "Hindi ko alam", "Nilaktawan")
    assert p.locator("main .paper img").count() == 0
    a.tap("go:doctor"); a.has(BAD); a.tap("hide"); a.hasnt("Boteng asul", BAD)
    a.do("go:summary")
    a.tap("export:text")
    with p.expect_download() as d: a.tap("confirm")
    saved = d.value.path().read_text(encoding="utf8"); assert BAD in saved and "Boteng asul" in saved and d.value.suggested_filename == "dahon-tala.txt"
    a.js("()=>{navigator.clipboard.writeText=async s=>{window.copied=s}}"); a.tap("export:copy"); a.tap("confirm")
    a.wait("window.copied"); assert a.js("window.copied").replace("\r\n", "\n") == saved.replace("\r\n", "\n")
    a.js("()=>{navigator.clipboard.writeText=()=>Promise.reject()}"); a.tap("export:copy"); a.tap("confirm"); p.get_by_text("Naka-block ang pagkopya").wait_for()
    a.js("()=>{window.print=()=>{window.printed=1}}"); a.tap("export:print"); a.tap("confirm"); a.wait("window.printed")
    p.emulate_media(media="print"); assert not p.locator("header.top").is_visible() and not p.locator("#nav").is_visible() and p.locator(".paper").is_visible(); p.emulate_media(media="screen")
    a.do("go:more"); a.tap("reset"); a.tap("close"); assert a.js("progress(S.visit)") > 0
    a.tap("reset"); a.tap("confirm"); assert a.js("progress(S.visit)") == 0 and a.js("!S.ok")
    assert a.js("!stored() && !sessionStorage.length && !document.cookie") and not a.requests
    a.close()

def guided(b):
    """Home offers one next step, and every stage hands over to the one after it."""
    a = App(b); p = a.p
    a.tap("mika"); a.has("Hakbang 2 sa 5"); assert p.locator(".now").count() == 1
    a.tap("pass:plants"); a.has("Hakbang 3 sa 5"); a.do("mika"); a.tap("confirm") if a.at("confirm").count() else None
    p.locator(".now .primary").click(); assert a.js("route.name") == "plants"
    a.tap("pass:plants"); assert a.js("route.name") == "map"
    a.do("pick:H1299"); a.tap("choose:H1299"); a.tap("pass:map"); assert a.js("route.name") == "summary"
    a.tap("pass:summary"); assert a.js("route.name") == "rx"
    assert a.js("[...document.querySelectorAll('.link')].every(e=>getComputedStyle(e).textDecorationLine==='none')")
    a.close()

def english(b):
    """A first visit opens in English."""
    c = b.new_context(); p = c.new_page(); p.goto(FILE); p.locator("h1").wait_for(); p.wait_for_timeout(300)
    assert "How are" in p.locator("h1").inner_text() and p.locator("html").get_attribute("lang") == "en"; c.close()

def dialogs(b):
    """A dialog opened as another closes keeps its own action."""
    a = App(b); a.do("mika"); a.js("()=>{act.reset();act.confirm();S.visit.concern.s='skip';act.reset()}"); a.p.wait_for_timeout(400)
    assert a.js("!!onConfirm"); a.tap("confirm"); assert a.js("!S.visit.concern.s"); a.close()

def backdrop(b):
    """Text stays readable over the darkest leaf in the page background. axe cannot judge text on pictures."""
    from io import BytesIO
    from PIL import Image
    lum = lambda c: sum(w * (v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for w, v in zip((.2126, .7152, .0722), (x / 255 for x in c)))
    for width in (390, 768, 1440):
        a = App(b, width=width, height=900); a.wait("[...document.querySelectorAll('#garden img')].filter(i=>i.getClientRects().length).every(i=>i.naturalWidth)")
        a.p.evaluate("Promise.all([...document.querySelectorAll('#garden img')].filter(i=>i.getClientRects().length).map(i=>i.decode()))"); a.p.wait_for_timeout(300)
        a.js("()=>document.querySelectorAll('body > :not(#garden)').forEach(e=>e.hidden=true)")
        darkest = min(lum(c) for _, c in Image.open(BytesIO(a.p.screenshot())).convert("RGB").getcolors(2 ** 24))
        for name in ("--soft", "--emerald", "--alert"):
            ink = a.js(f"getComputedStyle(document.documentElement).getPropertyValue('{name}').trim()")
            ratio = (darkest + .05) / (lum(bytes.fromhex(ink[1:])) + .05); assert ratio >= 4.5, (width, name, round(ratio, 2))
            print(width, name, round(ratio, 2))
        a.close()

def plants(b):
    a = App(b); p = a.p
    a.do("go:plants"); assert p.locator("#plants .grid > *").count() == 34 and p.locator("#plants img").count() == 68
    assert a.js("symptoms.length === 30 && new Set(symptoms.map(s=>s.source)).size === 30 && symptoms.every(s=>[s.name,s.warning,s.care].every(x=>x.length===3 && x.every(Boolean)) && Object.keys(s.references).every(id=>id==='basil'||plants.some(p=>p.id===id)))")
    for lang in (0, 2, 1):
        a.speak(lang)
        for key in a.js("symptoms.map(s=>s.source)"):
            p.locator("#symptom").select_option(key)
            assert "911" in p.locator("#symptom-result").inner_text()
            assert a.js("document.documentElement.scrollWidth <= innerWidth")
        p.locator("#symptom").select_option("conditions/dengue")
        assert not p.locator('#symptom-result [data-do^="go:plant"]').count()
        assert "ibuprofen" in p.locator("#symptom-result").inner_text()
    p.locator("#symptom").select_option("")
    a.tap("shelf:home"); assert p.locator("#plants .grid > *").count() == 30; a.tap("shelf:plants")
    p.locator("#q").fill("ubo"); assert p.locator("#plants .grid > *").count() == 0
    p.locator("#q").fill("Vitex"); assert p.locator("#plants .grid > *").count() == 1
    p.locator("#q").fill(BAD); a.tap("clearPlants")
    p.locator("#topic").select_option("cough"); a.wait("ui.topic"); assert 0 < p.locator("#plants .grid > *").count() < 34
    p.locator("#topic").select_option("fever"); a.do("go:plant:tawatawa"); a.has("Kailangan ng doktor ang dengue"); assert "Wala ang halamang ito sa sampung" in p.locator("main").text_content()
    a.do("go:plant:lagundi"); assert "lagundi" not in p.url.lower(); a.speak(0)
    for x in ("What it looks like", "Leaves", "Stem and branches", "Herbal doses are withheld", "Alegado-Bagaoisan, D.-M.", "Possible side effects", "8524-1078", "Pregnant"): a.has(x)
    assert not p.locator(".methods").count()
    a.tap("jump:safe"); a.wait("Math.abs(document.querySelector('#p-safe').getBoundingClientRect().top) < 200")
    p.locator("#p-study summary").click(); a.speak(2); assert not a.js("document.querySelector('#p-study').open"); a.speak(1)
    assert p.locator(".gallery img").count() == 6
    a.tap("look:lagundi:3"); a.wait("document.querySelector('dialog img').naturalWidth"); a.has("Alex Abair", where="dialog"); assert p.locator("dialog a[href*='creativecommons.org']").count() == 1; a.p.locator(".flip button").last.click(); a.has("5 / 6", where="dialog"); a.has("Sun Jiao", where="dialog"); p.keyboard.press("Escape")
    # Every picture on every page has room, whatever the number of drawings and photos.
    assert not a.js("library.filter(x => { act.go('plant', x.id); return [...document.querySelectorAll('.gallery button, .pic, .mini-pic')].some((e) => { const b = e.getBoundingClientRect(); return e.offsetParent && b.width && (b.height < 60 || b.width < 60); }); }).map((x) => x.id)")
    a.do("go:plant:gargle"); a.speak(0); a.has("½ teaspoon"); a.has("salt water gargle affect"); assert p.locator(".gallery img").count() == 2
    a.do("go:more"); p.locator("#sounds").uncheck(); assert a.js("localStorage.getItem('dahon-sound')") == "0"; a.speak(1); a.do("go:plant:lagundi")
    before = a.js("JSON.stringify(S.visit.products)")
    p.locator('[data-do^="ask:lagundi"]').first.click()
    assert a.js("S.visit.questions.items.length") == 1 and a.js("JSON.stringify(S.visit.products)") == before  # reading is not taking
    p.locator('[data-do^="ask:lagundi"]').first.click(); assert a.js("S.visit.questions.items.length") == 0
    for link in p.locator("main a[href^=http]").all(): assert link.get_attribute("rel") == "noopener noreferrer" and "bagong tab" in link.text_content()
    p.reload(); a.has("Lagundi")  # detail survives through history.state only
    assert not a.requests
    a.close()

def bodymap(b):
    a = App(b); p = a.p
    a.do("mika"); a.do("go:step:2"); assert a.js("S.visit.where.v.spots.join()") == "1,2"
    p.locator('.bodymap [data-spot="0"]').first.click(); p.locator('.bodymap [data-spot="2"]').first.click()  # add the head, take the chest away
    assert a.js("S.visit.where.v.spots.join()") == "0,1" and p.locator('.bodymap .on').count() == 4  # both views
    p.locator('[data-field="spots"][value="9"]').check(force=True); assert p.locator('.bodymap [data-spot="9"].on').count() == 4  # the list drives the picture too
    a.do("go:summary"); a.has("Ulo, Leeg o lalamunan, Paa"); assert p.locator(".glance [data-do]").count() == 0
    p.reload(); a.wait("ui.ready"); a.do("go:doctor"); a.has("Ulo, Leeg o lalamunan, Paa", "4 / 10")
    a.do("go:step:2"); p.locator(".alts .chip").last.click(); a.do("go:doctor"); assert p.locator(".glance .bodymap").count() == 0  # an unknown answer shows no body part
    a.close()

def schedule(b):
    a = App(b); p = a.p
    a.do("go:rx"); a.tap("rxNew"); a.tap("agree")
    save = p.locator("form button[type=submit], form .btn.primary").last
    save.click(); assert p.locator("[aria-invalid=true]").count() >= 2
    p.locator("[data-rx=name]").fill(BAD); p.locator("[data-rx=directions]").fill("X?\nY?")
    p.locator("[data-flag=directions][value='2']").check(force=True); save.click()
    a.has(BAD, "X?"); assert p.locator('[data-do^="go:sched"]').count() == 0  # unclear text never becomes a plan
    a.js("act.go('sched', S.rx[0].id)"); p.locator("[data-time]").first.fill("08:00"); p.locator("form .btn.primary").click()
    p.locator("[data-sched=source][value=pharmacist]").check(force=True); p.locator("#sure").check(force=True); p.locator("form .btn.primary").click()
    assert not a.js("S.rx[0].sched.length")
    p.locator('[data-do^="rxEdit"]').click(); p.locator("[data-flag=directions][value='0']").check(force=True); p.locator("form .btn.primary").click()
    p.locator('[data-do^="go:sched"]').first.click()
    assert p.locator("[data-time]").input_value() == ""  # nothing guessed from the text
    p.locator("form .btn.primary").click(); assert a.js("Object.keys(ui.errors).length") >= 3
    p.locator("[data-time]").fill("00:00"); a.tap("timeAdd"); p.locator("[data-time]").nth(1).fill("23:59")
    p.locator("[data-sched=source][value=doctor], [data-sched=source][value=prescriber]").check(force=True); p.locator("#sure").check(force=True); p.locator("form .btn.primary").click()
    assert p.locator(".dose").count() == 2
    p.locator('[data-do^="log:taken"]').first.click(); assert a.js("S.logs.length") == 1
    a.tap("undo"); assert a.js("S.logs.length") == 0
    p.locator('[data-do^="log:skipped"]').first.click(); p.locator('[data-do^="unlog"]').first.click(); assert a.js("S.logs.length") == 0
    p.locator('[data-do^="log:unknown"]').first.click()
    a.tap("day:1"); assert p.locator('[data-do^="log:"]').count() == 0  # the future cannot be recorded
    a.js("act.go('rxview', S.rx[0].id)"); p.locator('[data-do^="rxCal"]').click()
    with p.expect_download() as d: a.tap("confirm")
    ics = d.value.path().read_text(encoding="utf8"); assert "BEGIN:VEVENT" in ics and "img" not in ics and "X?" not in ics
    p.locator('[data-do^="rxEdit"]').click(); p.locator("[data-rx=directions]").fill("Changed"); p.locator("form .btn.primary").click()
    assert a.js("!active(S.rx[0]) && S.logs.length === 1")  # changed text asks for new confirmation, history stays
    a.do("go:rx:today"); a.tap("followNew"); p.locator("[data-form=follow] .btn.primary").click(); assert a.js("!S.follows.length")
    p.locator("#fd").fill(a.js("addDays(localDate(),7)")); p.locator("#fs").check(force=True); p.locator("[data-form=follow] .btn.primary").click(); assert a.js("S.follows.length") == 1
    a.do("go:rx:log"); p.locator("#nt").fill(BAD); p.locator("[data-form=note] .btn").click(); a.has(BAD)
    p.locator('[data-do^="noteDrop"]').click(); a.tap("undo"); a.has(BAD)
    a.js("()=>{window.Notification=class{static requestPermission(){return Promise.resolve('denied')}}}"); a.do("go:rx:today"); a.tap("remind"); p.get_by_text("Hindi pinayagan").wait_for()
    a.close()
    # The same plan shows local wall time wherever the phone is.
    a = App(b, tz="America/New_York"); a.do("mikaRx"); a.has("8:00 AM"); a.close()

def vault(b):
    a = App(b); p = a.p; words = "tatlong berdeng dahon"
    a.do("mika"); a.do("mikaRx"); a.do("go:more")
    submit = lambda f: p.locator(f"form[data-form={f}] .btn").first.click()
    p.locator("#p1").fill("short"); submit("vault"); assert a.js("isAuto(stored())")
    p.locator("#p1").fill(words); p.locator("#p2").fill(words + "x"); submit("vault"); assert a.js("isAuto(stored())")
    p.locator("#p1").fill(words); p.locator("#p2").fill(words); submit("vault"); a.wait("!ui.key.auto")
    raw = a.js("JSON.stringify(localStorage)")
    for secret in ("gumigising", "Halimbawa", "lagundi", "concern", words): assert secret.lower() not in raw.lower(), secret
    with p.expect_download() as d: a.tap("backup")
    backup = d.value.path().read_bytes(); assert b"Halimbawa" not in backup
    a.js("act.go('step','0')"); p.locator("[data-field]").first.fill("Bagong sagot")
    a.wait("old=>JSON.stringify(localStorage)!==old", arg=raw)
    a.do("lockNow"); a.wait("ui.locked && !ui.key"); a.hasnt("Bagong sagot", "biyahe sa barko"); assert a.js("progress(S.visit)") == 0
    p.reload(); a.wait("ui.ready"); a.hasnt("Bagong sagot")
    p.locator("#pass").fill("mali ang passphrase"); submit("unlock"); p.locator("[aria-invalid=true]").wait_for()
    p.locator("#pass").fill(words); submit("unlock"); a.wait("ui.key"); assert a.js("S.visit.concern.v[steps[0].fields[0].k]") == "Bagong sagot"
    # A second tab erasing the copy closes this one without writing it back.
    q = a.context.new_page(); a.watch(q); q.goto(FILE); q.evaluate("localStorage.removeItem('dahon-vault')")
    a.wait("ui.key?.auto && !progress(S.visit)"); p.wait_for_timeout(700); assert a.js("!stored()"); q.close()
    # Idle lock
    a.do("mika"); a.do("go:more"); p.locator("#p1").fill(words); p.locator("#p2").fill(words); submit("vault"); a.wait("!ui.key.auto")
    a.js("()=>{lastTouch=Date.now()-301000}"); a.wait("ui.locked && !ui.key", timeout=9000)
    # Backup: wrong phrase, junk file, then good
    a.do("go:more"); a.js("document.querySelectorAll('main details').forEach(d=>d.open=true)"); f = dict(name="x.dahon", mimeType="application/json")
    p.locator("#file").set_input_files({**f, "buffer": b"{}"}); p.locator("#rp").fill(words); submit("restore"); p.get_by_text("Hindi tama ang file").wait_for()
    p.locator("#file").set_input_files({**f, "buffer": backup}); p.locator("#rp").fill(words); submit("restore"); a.tap("confirm"); a.wait("progress(S.visit)>5")
    assert a.js("S.rx.length") == 2 and a.js("!ui.key")  # the locked copy is not overwritten
    a.do("go:more"); a.do("erase"); a.tap("confirm"); a.wait("!stored()")
    assert not a.requests; a.close()

def saved(b):
    """Notes stay after a reload without any setup, stay encrypted, sync between tabs, and clear completely."""
    a = App(b); p = a.p; a.wait("ui.key?.auto"); assert a.js("!stored()")  # nothing is kept before there is something to keep
    a.tap("start"); a.tap("agree"); p.locator("[data-field]").first.fill("Lihim na ubo"); a.wait("!!stored()")
    p.locator("[data-field]").first.fill("Lihim na ubo at sipon"); p.reload(); a.wait("ui.ready")  # leaving at once still saves
    if a.js("S.visit.concern.v[steps[0].fields[0].k]") != "Lihim na ubo at sipon": raise AssertionError("last words lost")
    a.speak(2); a.do("mikaRx"); a.do("go:home"); a.tap("pass:plants") if p.locator('[data-do="pass:plants"]').count() else None; p.wait_for_timeout(400)
    raw = a.js("JSON.stringify(localStorage)"); assert "ubo" not in raw and "Halimbawa" not in raw
    assert a.js("async()=>{const k=(await deviceKey()).key;try{await crypto.subtle.exportKey('raw',k);return false}catch{return true}}")
    p.reload(); a.wait("ui.ready"); assert a.js("lang") == 2 and a.js("S.rx.length") == 2
    q = a.context.new_page(); a.watch(q); q.goto(FILE); q.wait_for_timeout(500); assert q.evaluate("S.rx.length") == 2
    a.do("go:home"); a.tap("reset"); a.tap("close"); assert a.js("S.rx.length") == 2
    a.tap("reset"); assert a.js("()=>{act.confirm();return !stored() && !S.rx.length}"); a.wait("ui.key?.auto")
    q.wait_for_timeout(400); assert q.evaluate("!S.rx.length && !progress(S.visit)")
    # The other tab now writes with the new key, so nothing becomes unreadable.
    q.evaluate("act.mika()"); q.wait_for_timeout(600); a.wait("progress(S.visit) > 5"); p.reload(); a.wait("ui.ready"); assert a.js("progress(S.visit)") > 5
    q.close(); assert not a.requests; a.close()

def render(b):
    """The live capsule draws, rests when out of sight and stays still under reduced motion."""
    a = App(b); p = a.p; ink = "()=>{const c=document.querySelector('canvas.capsule'),o=document.createElement('canvas');o.width=o.height=60;capsule.mount(document.querySelector('#capsule'));const x=o.getContext('2d');x.drawImage(c,0,0,60,60);return [...x.getImageData(0,0,60,60).data].filter((v,i)=>i%4===3&&v>120).length}"
    p.wait_for_timeout(1200); a.wait("!!document.querySelector('canvas.capsule')"); assert a.js(ink) > 300
    a.do("go:plants"); a.wait("!capsule.moving"); a.do("go:home"); a.wait("!!document.querySelector('canvas.capsule')")
    a.do("mikaRx"); a.do("go:rx:today"); assert p.locator(".cell[data-status=full]").count() == 2
    p.locator('[data-do^="log:taken:"]').first.click(); a.wait("document.querySelectorAll('.cell[data-status=taken]').length===1"); a.has("1 sa 2"); a.close()
    a = App(b, reduced_motion="reduce"); a.wait("!!document.querySelector('canvas.capsule')"); assert not a.js("capsule.moving") and a.js(ink) > 300; a.close()

def maps(b):
    a = App(b, permissions=["geolocation"], geolocation=dict(latitude=10.3157, longitude=123.8854)); p = a.p
    assert not a.requests
    a.do("mika"); a.js("()=>{S.visit.concern.v[steps[0].fields[0].k]='SECRETNOTE'}"); a.do("go:map")
    a.wait("mapState==='on'", timeout=15000)
    a.has("Nasaan ka?"); assert p.locator(".sheet .place").count() == 0  # one question first
    a.wait("facilities.length > 5000"); a.wait("document.querySelectorAll('#map .bunch').length > 2")
    p.locator("#start").select_option("Metro Manila"); a.wait("ui.map.area"); a.has("Metro Manila"); assert p.locator(".sheet .place").count() == 25
    a.tap("more"); assert p.locator(".sheet .place").count() == 50
    p.locator("#city").select_option("Metro Manila|Pasig City" if p.locator('#city option[value="Metro Manila|Pasig City"]').count() else "Pasig City"); a.wait("ui.map.area.includes('|')"); assert all("Pasig" in x for x in p.locator(".place small:first-of-type").all_inner_texts())
    zoom = a.js("gl.getZoom()"); a.js("()=>{act.clearMap()}"); a.wait("gl.getZoom() < 7 && document.querySelector('#map .bunch')"); p.wait_for_timeout(700); p.locator("#map .bunch").first.dispatch_event("click"); assert a.wait(f"gl.getZoom() > {a.js('gl.getZoom()') + 1}") is None
    a.js("()=>{act.area('Tawi-Tawi');pick(placesNow().find(f=>!f.lat&&f.tlat).id)}"); a.has("eksaktong lugar"); a.js("()=>{act.unpick();act.clearMap()}")
    p.locator("#mq").fill("vicente sotto memorial"); a.wait("document.querySelectorAll('#map .pin').length === 1 && !document.querySelector('#map .bunch')"); assert "Vicente Sotto Memorial" in p.locator(".sheet .place b").first.inner_text()
    p.locator(".sheet .place").first.click(); assert p.locator("#map .pin[aria-pressed=true]").count() == 1; a.has("Vicente Sotto")
    assert p.locator('a[href^="tel:"]').count() <= 1
    a.tap("choose:H1299"); assert a.js("S.place") == "H1299"
    a.tap("directions:H1299"); href = p.locator("#dirlinks a").first.get_attribute("href"); assert "origin" not in href and "SECRET" not in href and "destination=" in href
    a.tap("close"); a.tap("unpick"); a.tap("clearMap") if a.at("clearMap").count() else p.locator("#mq").fill("")
    a.js("()=>{act.area('Bohol|Panglao')}"); a.wait("document.querySelector('#map .pin')"); p.locator("#map .pin").first.dispatch_event("click"); assert p.locator(".sheet h1").inner_text() == a.js("chosen().name"); a.tap("unpick")
    a.js("()=>{ui.map.q='';paintMap(false)}"); p.locator("#area").select_option("Bohol"); a.wait("ui.map.area === 'Bohol'"); p.locator("#city").select_option("Tagbilaran City"); a.wait("ui.map.area.includes('|')"); assert all("Tagbilaran" in x for x in p.locator(".place small:first-of-type").all_inner_texts())
    p.locator("#mq").fill("zzz"); a.has("Walang tumugmang lugar"); a.tap("clearMap")
    a.tap("locate"); assert a.js("!ui.me"); a.tap("confirm"); a.wait("ui.me"); a.has("tuwid na linya")
    km = a.js("placesNow().map(f=>f.km)"); assert km == sorted(km, key=lambda x: float("inf") if x is None else x)
    a.do("pick:H1299"); a.tap("directions:H1299"); p.locator("#withme").check(force=True); assert "origin=10.31570" in p.locator("#dirlinks a").first.get_attribute("href"); a.tap("close")
    assert "10.3" not in a.js("JSON.stringify(S)")
    a.tap("unpick"); a.tap("locateOff"); assert a.js("!ui.me")
    grip = p.locator(".grip"); grip.focus(); snap = p.locator(".sheet").get_attribute("data-snap"); p.keyboard.press("Enter"); assert p.locator(".sheet").get_attribute("data-snap") != snap
    a.js("snap('peek')"); p.keyboard.press("Tab"); p.keyboard.press("Tab"); assert p.locator(".sheet").get_attribute("data-snap") == "half" and a.js("document.querySelector('#stage').scrollTop") == 0  # focus is never hidden
    a.js("snap('peek')"); a.wait("!document.querySelector('.sheet').getAnimations().length"); box = grip.bounding_box(); x, y = box["x"] + box["width"] / 2, box["y"] + 10
    p.mouse.move(x, y); p.mouse.down(); p.mouse.move(x, y - 200, steps=6); p.mouse.move(x, 90, steps=6); p.mouse.up(); got = p.locator(".sheet").get_attribute("data-snap"); assert got == "full", (got, box, a.js("document.elementFromPoint(195,"+str(y)+").outerHTML.slice(0,200)"))
    a.do("go:home"); assert a.js("!gl"); assert not any("SECRET" in u or "10.3157" in u for u in a.requests)
    a.close()
    a = App(b); p = a.p; a.do("go:map"); a.tap("locate"); a.tap("confirm"); p.get_by_text("Naka-block ang location").wait_for(); p.locator("#start").select_option("Bohol"); p.locator(".place").first.wait_for(); a.close()  # denied
    a = App(b, tiles="down"); p = a.p; a.do("go:map"); p.locator(".map-note").wait_for()
    p.locator("#mq").fill("bohol"); assert p.locator(".place").count(); a.look("map-down")
    a.tiles = "stub"; a.tap("mapRetry"); a.wait("mapState==='on'", timeout=15000); a.close()

SCREENS = ["go:home", "go:gate:visit", "mika", "go:visit", "go:step:0", "go:step:3", "go:step:8", "go:plants", "go:plant:bawang", "go:plant:oresol", "go:evidence", "go:summary", "go:doctor", "go:rx", "mikaRx", "go:rx:list", "go:rx:log", "go:rxview:mika-a", "go:rxview:mika-b", "go:sched:mika-a", "rxNew", "go:more", "go:map"]
def screens(b, width, zoom=False):
    a = App(b, width=width, height=800, reduced_motion="reduce"); p = a.p; bad = {}
    for n in (0, 1, 2):  # a fresh Home, because the shelf goes away once a visit starts
        a.speak(n); p.wait_for_timeout(500); tops = a.js("[...document.querySelectorAll('.shelf .plate')].map(e=>Math.round(e.getBoundingClientRect().top))")
        assert len(tops) == 12 and len(set(tops)) == 1, ("home shelf pictures are not level", n, tops)
    def look(label):
        try: a.look(label)
        except AssertionError as e: bad.setdefault(str(e)[-420:], label)
    for lang in ("fil", "ceb", "en"):
        a.do("go:home"); a.speak(["en", "fil", "ceb"].index(lang)); assert a.js("document.documentElement.lang") == lang
        for s in SCREENS:
            if s in ("go:gate:visit", "go:rx"): a.do(s) if lang == "fil" else None
            else: a.do(s)
            if s == "go:map": p.wait_for_timeout(300)
            if zoom: a.js("document.documentElement.style.fontSize='200%'")
            a.js("()=>{toastBox.innerHTML=''}"); look(f"{'large-' if zoom else ''}{s.replace(':', '-')}-{lang}")
        a.do("help"); look("help"); assert p.locator('dialog a[href="tel:911"]').is_visible(); p.keyboard.press("Escape")
    assert not bad, "\n".join(f"{v}: {k}" for k, v in bad.items())
    a.close()
def narrow(b): screens(b, 320)
def phone(b): screens(b, 390)
def tablet(b): screens(b, 768)
def desktop(b): screens(b, 1280)
def zoomed(b): screens(b, 390, True)

def motion(b):
    """Menus, accordions and dialogs animate, work by mouse and keyboard, and stay still on request."""
    a = App(b); p = a.p; lang = p.locator("#lang")
    lang.click(); a.wait("document.querySelector('#lang').matches(':open')"); p.locator("#lang option").nth(2).click(); a.wait("lang===2"); a.has("Kumusta")
    p.keyboard.press("Enter"); a.wait("document.querySelector('#lang').matches(':open')"); p.keyboard.press("ArrowUp"); p.keyboard.press("Enter"); a.wait("lang===1"); assert a.js("document.activeElement.id") == "lang"
    lang.click(); p.keyboard.press("Escape"); a.wait("!document.querySelector('#lang').matches(':open')"); assert a.js("lang") == 1
    a.do("go:plant:bawang"); fold = p.locator("#p-src"); fold.locator("summary").click(); assert a.js("document.getAnimations().filter(x=>x.playState===`running`).length") > 0
    a.wait("!document.getAnimations().filter(x=>x.playState===`running`).length"); assert fold.bounding_box()["height"] > 150
    a.do("help"); assert a.js("document.getAnimations().filter(x=>x.playState===`running`).length") > 0; a.tap("close"); a.wait("getComputedStyle(modal).display==='none'")
    a.do("mikaRx"); a.tap("undo") if a.at("undo").count() else None; a.do("tab:list"); assert a.js("document.getAnimations().filter(x=>x.playState===`running`).length") > 0
    a.close()
    a = App(b, reduced_motion="reduce"); a.speak(0); a.do("go:map"); a.p.locator("#area").select_option("Cebu"); assert a.js("ui.map.area") == "Cebu"; a.do("tab:list"); a.close()

def hosted(b):
    """The site folder over HTTP below a base path, keyboard use and CSP."""
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self, *_): pass
        def translate_path(self, path): return super().translate_path(path.replace("/base/path/", "/", 1))
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT / "dist"))); threading.Thread(target=server.serve_forever, daemon=True).start()
    a = App(b, width=1280, height=800, url=f"http://127.0.0.1:{server.server_port}/base/path/"); p = a.p
    assert not any("maplibre" in u for u in a.requests)  # map code waits until the map opens
    assert a.js("()=>{const s=document.createElement('script');s.textContent='window.injected=1';document.head.append(s);return !window.injected}")
    a.errors.clear()  # the blocked script above logs a CSP error on purpose
    assert "unsafe-inline" not in p.content()
    p.keyboard.press("Tab"); assert a.js("document.activeElement.className").find("skip") >= 0; p.keyboard.press("Enter"); assert a.js("document.activeElement.tagName") == "H1"
    a.at("go:map").focus(); p.keyboard.press("Enter"); a.wait("mapState==='on'", timeout=15000); a.has("Nasaan ka?"); assert p.url.endswith("/base/path/#map"); a.wait("facilities.length > 5000"); p.locator("#start").select_option("Cebu")
    row = p.locator(".place").first; row.focus(); p.keyboard.press("Enter"); assert a.js("document.activeElement.tagName") == "H1"; assert p.locator("#map .pin[aria-pressed=true]").count() == 1
    a.at("help").focus(); p.keyboard.press("Enter"); assert p.locator("dialog").is_visible(); p.keyboard.press("Escape"); assert a.js("document.activeElement.dataset.do") == "help"
    a.do("go:plants"); a.wait("[...document.querySelectorAll('.plate img')].slice(0,3).every(i=>i.naturalWidth)")
    p.go_back(); assert "/base/path/" in p.url and a.js("route.id") == ""; a.close(); server.shutdown()

def live(b):
    """Real tiles. Needs internet."""
    a = App(b, tiles="live"); a.do("go:map"); a.wait("mapState==='on'", timeout=20000); a.do("pick:H1299")  # the first view is the whole country, where streets are not drawn
    a.wait("gl.getZoom() > 12 && gl.queryRenderedFeatures({layers:['minor','first','street']}).length > 0", timeout=30000)
    a.has("OpenStreetMap"); a.close()

PARTS = dict(journey=journey, bodymap=bodymap, plants=plants, schedule=schedule, vault=vault, saved=saved, render=render, guided=guided, backdrop=backdrop, dialogs=dialogs, english=english, motion=motion, maps=maps, hosted=hosted, narrow=narrow, phone=phone, tablet=tablet, desktop=desktop, zoomed=zoomed)
if __name__ == "__main__":
    names = [x for x in sys.argv[1:] if x in PARTS or x == "live"]
    if len(names) == 1:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROME"), args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
            ({**PARTS, "live": live})[names[0]](browser); browser.close()
        print(names[0], "passed")
    else:
        subprocess.run([sys.executable, str(ROOT / "build.py")], check=True)
        queue, failed, lock = list(names or PARTS), [], threading.Lock()
        def work():
            while True:
                with lock:
                    if not queue: return
                    n = queue.pop()
                r = subprocess.run([sys.executable, "-X", "utf8", __file__, n], capture_output=True, text=True, encoding="utf8")
                print(n, "passed" if not r.returncode else "FAILED\n" + r.stderr[-2600:], flush=True)
                if r.returncode: failed.append(n)
        team = [threading.Thread(target=work) for _ in range(4)]  # four browsers at most
        [x.start() for x in team]; [x.join() for x in team]
        sys.exit("Failed: " + ", ".join(failed) if failed else 0)
