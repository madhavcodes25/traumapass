# TraumaPass

Emergency crash triage, capability-based hospital routing, and a printable ER pre-arrival handoff pass built for the **Road Safety Hackathon 2027** (Theme: *Emergency Care that Saves Crash Victims*).

Zero backend, zero build step, zero frameworks — three plain files (`index.html`, `style.css`, `script.js`).

## Run Locally

Open `index.html` directly in a modern browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Keep `index.html`, `style.css`, and `script.js` in the same directory when sharing or zipping.

## How It Works (3 Steps)

1. **What happened?** — Tap observed injuries (`Unconscious`, `Heavy Bleeding`, `Head Injury`, `Trapped`, `Burns`), set victim count (`1`–`6+`), and capture GPS (with instant fallback to NH-48 Manor Phata sample coordinates) plus an optional landmark note.
2. **Best Hospital** — Ranks 5 mock NH-48 corridor hospitals by **capability match first** and road-adjusted distance second. Shows one plain-language recommendation card, an interactive **offline HTML5 Canvas NH-48 corridor map** (draggable crash pin, dashed route polyline, `Zoom / Reset`, and collision-offset `#1`–`#5` pins), and a collapsed **Compare all 5 hospitals** table.
3. **ER Pass** — Generates a printable (`@media print`) ER pre-arrival card with a Pass ID, timestamp, urgency label, interactive ER readiness checklist, scannable QR code (`qrcode.js` with JSON fallback), **Copy Summary**, **Download JSON**, and a Good Samaritan protection note.

Use **Load Rural Demo** in the top bar for a 2-minute walkthrough: preloads `Unconscious`, `Heavy Bleeding`, and `Head Injury` (2 victims on NH-48) to demonstrate bypassing closer clinics (`Manor PHC`, `Kasa CHC`) that lack ICU, CT scan, blood bank, or neurosurgery readiness.

## Files

- `index.html` — Page structure, 3-step workflow markup, and `qrcode.js` / font CDN links.
- `style.css` — Off-white and slate layout, active injury states, responsive rules, and `@media print` card styling.
- `script.js` — Triage logic, facility ranking, offline Canvas corridor map, QR payload generation, checklist, and export helpers.

## PoC Limits & Data Note

- **Mock data only:** All 5 hospitals, coordinates, bed counts, capabilities, and phone numbers are simulated NH-48 corridor records, not live hospital inventory.
- **No external map tiles:** The corridor map renders locally on HTML5 Canvas; `qrcode.js` and Google Fonts load via CDN with graceful offline fallbacks.
- **Production requirements:** Real deployment needs live hospital bed/diversion APIs, EMS CAD integration, verified national registries, and offline SMS/queue fallbacks.
- **Not a medical device:** Road distances and ETAs are simplified estimates; poor cell signal and GPS drift under flyovers or forests are unverified in field trials. **In a real emergency, call `112` or `108`.**
