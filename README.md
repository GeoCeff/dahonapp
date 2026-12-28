# Dahon

A companion for one clinic visit, in Filipino, Cebuano and English: tell your story, read about a plant, find a place, show a summary, then keep the prescription straight. Built by Geo and Jay Loyd for the E-Konsulta Christmas Hackathon 2026.

**[Open the live site](https://dahonapp.vercel.app/)** · [Slides](docs/Dahon.pdf) · [Sources](docs/SOURCES.md)

| Home | Cough warnings | For the doctor | Map |
|---|---|---|---|
| ![Home screen](docs/screens/home.jpg) | ![Cough warning signs and find care](docs/screens/symptoms.jpg) | ![One-page summary for an invented patient](docs/screens/doctor.jpg) | ![Map of clinics and hospitals](docs/screens/map.jpg) |

**Dahon helps people prepare for a visit. It does not diagnose or prescribe.** It is a student project: no clinician, lawyer or privacy officer has approved it for real patients.

## The problem

A clinic visit is short, and part of it goes to remembering: which cough medicine was it, when did this start, did you also take the leaves your aunt boiled? Dahon lets a patient put that together beforehand, in their own words and language, and keep the prescription straight afterward.

We have not measured whether it saves time or improves care. That is what we want to test next.

## Try it in two minutes

1. Open the site and tap **Try Mika's example**. Mika is invented.
2. Open **Remedies** and select **Cough**. Read the warning, then open **Five-leaved chaste tree / Lagundi** to review studies and safety.
3. Open the summary and show it as the doctor would see it. Switch the language at the top.
4. Open **Medicines** and use Mika's prescription. The unclear one cannot become a schedule.

Please use invented details only while judging.

## What it does

1. **Visit** asks 12 short questions. Skip, "don't know", edit, undo.
2. **Remedies** starts with 30 symptom and condition topics in three languages. Each shows warning signs, a route to care and a source. Compare the evidence where a plant is mentioned, or try suspected dengue to see why a topic can stand alone. Browse 34 plant profiles and 30 home remedies separately. Reading never records a medicine as taken. Plant preparation and dose instructions are hidden pending review.
3. **Map** covers the whole Philippines: 5,247 places from PhilHealth's hospital and Yakap lists, about 1,350 with a confident map position. It asks for your province first. Search, filter, call, directions. The list works without the map.
4. **Summary** turns answers into one page to show, print, copy or save.
5. **Medicines** copies a prescription word for word. Unclear text cannot become a schedule. Times need a named source and a confirmation. Doses are recorded, never scored.

## Privacy

- Notes save automatically in the visitor's browser, AES-256-GCM encrypted. The browser holds the key and will not reveal it, but anyone using that same browser can open Dahon and read them. **Clear and start fresh** deletes the notes and the key. An optional passphrase (PBKDF2-SHA-256, 600,000 rounds) adds a lock after five idle minutes and cannot be recovered.
- There is no account, analytics, health-data server or AI model. The host, Vercel, sees visitor IP addresses.
- Only the map contacts another service. OpenFreeMap sees the internet address and the map area viewed. Map code never reads answers or medicines.
- Location is asked for only after an explanation, kept in memory, and shared in directions only if ticked.
- Exports, printouts and the clipboard leave the app's control. Calendar files name no medicine. Someone with the unlocked device, or a malicious browser extension, can read what is on screen.

## Repository

| Path | What |
|---|---|
| `src/` | The app. `symptoms.js` for the topic guide, `data.js`, `remedies.js` and `more.js` plants, remedies and places, `look.js` appearance, `guide.js` ingredients, amounts and safety, `cites.js` citations, `credits.js` picture credits, `sound.js` sounds, `model.js` rules, `vault.js` encryption, `views.js` screens, `capsule.js` the live capsule render, `places.js` the national list, `icons.js` Phosphor icons, `map.js`, `app.js` actions |
| `tests/` | Rule tests and browser tests |
| `build.py` | Writes `dist/`: the hosted site and one offline file |
| `tools/` | `cites.py` checks studies against PubMed, `licenses.py` writes the picture list, `sources.py` writes the source list, `places.py` the facility list |
| `docs/` | Slides, sources, screenshots |

Text is written as `t("English", "Filipino", "Cebuano")`. Plain JavaScript, no framework.

## Work on it

Python 3.10+ and Node 20+.

    python build.py --open       # build and open the offline copy

    pip install -r tests/requirements.txt && python -m playwright install chromium
    npm ci --ignore-scripts
    npm test
    npm run e2e                  # 19 parts, four at a time, about a minute
    python tests/test_app.py live   # real map tiles, needs internet

`dist/` is plain static files, so any static host can serve it.

## Limits

- No clinician has reviewed the plant, remedy or safety text. Study notes come from abstracts, not full papers.
- Filipino and Cebuano still need fluent readers.
- Tested in Chromium only, not on a physical phone, Safari or Firefox.
- Reminders work only while the page is open. The calendar file is the dependable route.
- Clinic details come from PhilHealth lists dated 30 September and 30 November 2026. Call before going.

## Tools

Plain JavaScript, HTML and CSS, MapLibre GL JS, OpenFreeMap, Python and Playwright, hosted on Vercel. The preparation steps were drawn with an AI image tool, credited in [LICENSES.md](LICENSES.md). Plant pictures are old botanical plates, real photos, or drawings software traced from real photos. No AI runs in the app.

## License

Our original code is under the [MIT License](LICENSE). Pictures, fonts, map data and libraries keep their own licenses, including CC BY, CC BY-SA, OFL and ODbL: see [LICENSES.md](LICENSES.md).
