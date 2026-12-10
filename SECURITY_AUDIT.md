# CloseCraft Academy — Security Vulnerability Audit

**Date:** 2026-12-04 · **App version:** content.js v6 · assets `?v=14` · **Scope:** full static client-side app (`index.html`, `styles.css`, `content.js`, `app.js`)

## 1. Scope & threat model

CloseCraft Academy is a **fully static, backend-free** training platform. All state lives in the browser's `localStorage`. There is no server, no network calls, no authentication, and no third-party code. The realistic threat model for such an app is therefore:

1. **XSS / HTML injection** — user-entered or stored text rendered into the page.
2. **DOM attribute injection** — stored identifiers written into HTML attributes, breakable by a quote character.
3. **Unsafe deserialization** — `localStorage` data or an imported backup applied without validation.
4. **Dangerous API misuse** — `eval`, `Function`, `document.write`, etc.
5. **Supply-chain / external-script risk** — CDN or third-party scripts.

## 2. Methodology

- **Static code scan** of all four source files for dangerous APIs, injection sinks (`innerHTML`), and unescaped interpolations.
- **Data-flow tracing** of every user/localStorage-controlled string to its render sink.
- **Attribute-context analysis** — isolated every `data-*="${...}"` interpolation and checked whether the value was HTML-escaped.
- **Live exploit verification** in a real browser (Chromium) with a crafted payload injected into `localStorage` to simulate a tampered or maliciously imported backup.
- **Post-fix verification** — re-ran the exploit to confirm neutralization, plus functional E2E to confirm no regression in `dataset.*` lookups.

## 3. Findings

### ✅ No dangerous APIs
- `eval`, `new Function`, `document.write`, `insertAdjacentHTML`, `outerHTML`: **none present** in any file.
- No `document.cookie`, `postMessage`, `window.open`, or `location` assignment to untrusted values.

### ✅ No external / supply-chain surface
- `index.html` loads only local assets (`styles.css`, `content.js`, `app.js`). No CDNs, no external fonts/images/scripts, no inline event handlers, no inline `<script>`. The favicon is a `data:` URI. Zero network egress from the app.

### ✅ All dynamic text is HTML-escaped
Every user/stored string rendered into the page is passed through the `esc()` sanitizer (`& < > " '` → entities) before interpolation, including: objection labels/fields (`esc(o.label)`, `esc(o.objection)`, `esc(o.v/i/r/c)`), script names/bodies (`esc(s.name)`, `esc(bodyVal)` in the live preview), session/run/scorecard notes, lesson notes, conversation lines/notes/takeaways/do/dont/drill, drill notes, and all search inputs (`value="${esc(...)}"`).

### ✅ Input validation on every read
Every `localStorage` record is validated through type-checking sanitizers before use: `sanRuns`, `sanScs`, `sanScripts`, `sanObjs`, `sanDrills`, `sanSessions`, `sanSettings`, `sanMisses`, `sanProgress`, `sanReps`, `sanSrs`. `JSON.parse` is wrapped in `try/catch` (falls back to defaults). Malformed data never reaches the render layer.

### ✅ Guarded operations
`exportAll`, `importBackup`, and `resetAll` are all `try/catch`-guarded. The import path validates `d.app === "CloseCraft Academy"` and runs every array through its sanitizer before persisting.

### ✅ Render isolation
The hash router renders each view inside `try/catch` and degrades to a recovery card (`errorCard`) on failure. A broken view never produces a blank page or an uncaught exception.

### ⚠️ FINDING (fixed): DOM attribute injection via unescaped stored IDs — **Medium**

**Description:** Identifiers read from `localStorage` — objection, script, drill, session, run, and scorecard IDs — were interpolated **unescaped** into double-quoted `data-*` attributes (e.g. `data-id="${o.id}"`, `data-script="${x.id}"`). The sanitizers (`sanObjs`, `sanScripts`, `sanDrills`, …) validate that an ID is a non-empty string but do **not** make it quote-safe. A stored ID containing a `"` can therefore break out of the attribute and inject arbitrary HTML/script.

**Reachability:** The **backup-import** path (`importBackup`) accepts a user-uploaded JSON file and persists its `objections`/`scripts`/`drills`/`sessions`/`runs`/`scorecards` arrays after type validation. A malicious backup can carry an ID like `x"><img src=x onerror="...">`, which is stored verbatim and rendered unescaped on the next view render. This is a reachable **stored/DOM XSS** vector (the user must import the file, but backup import is a normal, encouraged feature).

**Live exploit proof (pre-fix):** A payload injected into a stored objection ID produced:
- The Edit/Delete buttons rendering as `">Edit` / `">Delete` — the `">` broke out of the `data-id` attribute and leaked into the button's text content, proving HTML injection.
- An isolated `innerHTML` test with the identical payload executed the `onerror` handler (changed the page title), confirming script execution via the same render mechanism the app uses.

**Fix applied:** All **31** ID-bearing attribute interpolations across the app are now wrapped in `esc()`:
`data-id` (objections, scripts, drills, sessions, scorecards, lesson-toggle), `data-script`, `data-sc`, `data-conv-toggle`, `data-conv` (`data-cv`), `data-shadow-start`, `data-drill`, `data-weak`, `data-weak-drill`, `data-lesson`, `data-check`, `data-lesson-note`, and all `data-go` route values.

Escaping is **safe and behavior-preserving** for legitimate data: the browser decodes HTML entities back when reading `element.dataset.*`, so `find(x => x.id === el.dataset.id)` lookups still match. For normal IDs (uid-generated like `obj-…`, or content.js internal IDs like `m1l1`/`cv1`/`sc1`), `esc()` is a no-op because they contain none of `& < > " '`.

**Post-fix verification:** Re-ran the identical exploit payload:
- The Edit/Delete buttons now render as clean `Edit` / `Delete` (no `">` leak).
- No script execution (page title unchanged).
- The malicious ID is fully neutralized as a harmless attribute value.

### ✅ No regression
Functional E2E after the fix confirms escaped `dataset.*` lookups still resolve for legitimate data:
- **Objections:** add → save → delete (with confirm dialog) — all PASS.
- **Lesson toggle:** mark complete / mark incomplete — PASS.
- `node --check app.js` — SYNTAX_OK.
- Re-scan: **zero** remaining unescaped ID-bearing attributes.

## 4. Residual notes (informational, not defects)

- **`localStorage` is same-origin.** An attacker who already has same-origin script execution (i.e., already has XSS) can read/modify storage directly — but with this audit's escaping, storage tampering cannot escalate to script execution through the app's render path.
- **No Content-Security-Policy meta tag.** The app has no external dependencies and escapes all dynamic content, so a CSP is not required for safety. Adding a restrictive CSP (e.g. `default-src 'self'`) would be a harmless hardening addition if desired.
- **`resetAll` uses `confirm()` dialogs** (native browser confirm) — acceptable for a local-only app; no sensitive data is at risk.

## 5. Summary

| Check | Result |
|---|---|
| Dangerous APIs (eval/Function/write/outerHTML) | ✅ None |
| External/supply-chain surface | ✅ None (all local) |
| Dynamic-text HTML escaping | ✅ Complete |
| localStorage input validation | ✅ Complete (type-check sanitizers + try/catch) |
| DOM attribute injection (stored IDs) | ⚠️ Found → **Fixed** (31 sites escaped) |
| Exploit verified blocked | ✅ Live browser test |
| Regression check | ✅ No regression |
| Syntax | ✅ `node --check` clean |

**Outcome:** One real, reachable vulnerability (DOM attribute injection / stored XSS via imported backup) was identified, proven exploitable, fixed, and verified neutralized with no regression. The app is otherwise clean across the full audit scope.
