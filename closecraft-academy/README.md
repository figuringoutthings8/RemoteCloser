# CloseCraft Academy

A complete, self-contained static training platform for **Remote & High-Ticket Closing** ($1,500–$25,000+ offers across coaching, retainers, and B2B services). No backend, no build step, no dependencies — all progress persists in `localStorage`.

**Tech:** Vanilla HTML/CSS/JS · zero dependencies · zero backend · all state in `localStorage`.

## Run it

```bash
cd closecraft-academy
python3 -m http.server 8080
# open http://localhost:8080
```

Or simply open `index.html` in a browser (works over `file://` too).

## What's inside

| File | Purpose |
|---|---|
| `index.html` | App shell: sidebar + topbar + view container |
| `styles.css` | Design system — executive dark/light themes, responsive |
| `content.js` | Curriculum (8 modules), Career track (3 units), 14 simulator scenarios, question bank, objection cards, starter scripts, 56 sample conversations, arcade question sets (5 games + 16 guided drills), glossary, seed data |
| `app.js` | Hash router, localStorage persistence, simulator engine, playbook builder, analytics |

## Features

1. **Curriculum** — 8 modules / 27 lessons, from landscape and pay structures to advanced mechanics: cold-call openers, DM/async selling, multi-stakeholder closes, and refund prevention. Takeaways, "Top closers vs. rookie mistakes," completion checkboxes, per-lesson notes.
2. **Career Track** — 3 units / 11 lessons on the business side: where remote closing jobs are hired, vetting employers & spotting scams, auditioning, reading commission agreements (clawbacks, collected-vs-invoiced), CRM & pipeline discipline, recording consent, time-zone schedules, and adjacent paths (setter → closer, SDR → AE, specialization).
3. **Call Simulator** — 14 branching scenarios including an audition mock-close, a refund-save conversation, a DM-to-booked-call thread, and a committee-joins-mid-call deal; 4 typed responses per turn (Diagnostic / Empathetic / Premature / Defensive), live Call Readiness Score + Estimated Close Probability, keyboard `1–4`, runs saved to history.
4. **Playbook** — discovery question bank (filter + search + copy), Validate→Isolate→Reframe→Confirm objection cards with custom add/edit/delete, script builder with `[variable]` live preview, JSON export and reset.
5. **Analytics** — KPI cards, SVG score-trend chart, dimension averages, self-audit scorecard (5 sliders → letter grade + history), custom drill tracker with rep counts, **weekly plan targets**, practice session log, streak engine, and a **weak-spots panel** that tracks which objections you keep missing in drills and jumps you straight to a rep for them.
6. **Rep Lab** — free-response practice (type your actual reply to an objection or scenario turn, self-score against a 4-point rubric, compare with model answers), **two spaced-repetition flashcard decks** (objection cards + conversation takeaways; Leitner boxes: Again/Hard/Good/Easy), a **Drill Arcade** (5 games — Objection Speed Round, Expert-or-Rookie phrase judge, Question Master, Scenario Chains, Cost-of-Inaction math sprint — score, streak, and instant coaching per answer) with a **guided drill library** (16 structured drills across objection handling, discovery, close mechanics, async selling, and more, each with rep targets that count toward your streak), and a **roleplay brief generator** (build, randomize, copy, or print a partner card with hidden pain). **The arcade feeds the SRS**: a wrong answer on a tagged question pulls the related objection card back to due-today, so drilling and retention stay connected.
7. **Run replay** — every completed simulator run stores your exact choices; replay any run as a transcript from the simulator's run-history table.
8. **Full audit mode** — one guided flow that chains a simulator run → self-audit scorecard → drill reps, then logs the whole session to your practice history. Start from the Dashboard or Analytics.
9. **Readiness Portfolio** — a printable one-page report of your training evidence: lessons completed, best score per scenario, scorecard grades, drill reps, streak. Print it or save as PDF from Analytics → 📄 Readiness portfolio (route `#/portfolio`). Training evidence only — not client experience.
10. **Quick jump** — press `K` (or `Ctrl/⌘+K`, or the ⌘K button) to search-and-jump to any page, lesson, career lesson, or scenario from anywhere.
11. **Persistence & backup** — everything saves to `localStorage`; seeded with realistic sample history on first run. Export/import a full JSON backup from Analytics → Data & backup; "Reset everything" restores demo state. Stored records are validated on every read, and a render error degrades to a recovery card instead of a blank page. All 38 lessons and 14 scenarios are unlocked from day one — nothing is gated.
12. **Glossary** — 26 industry terms (ICP, clawback, speed-to-lead, VIRC…) searchable in the Playbook's Glossary tab.
13. **Sample conversations** — 56 annotated real-world dialogues in the Playbook → Sample conversations tab: full calls (enterprise sign-off, comparisons, referrals, first-time buyers, greenfield), objection moments (info requests, think-over decomposition, vendor guilt, happy-with-current), **objection chains** (the second objection after the first — price-then-timing, trust-then-authority, stall-then-budget, failure-guilt-then-authority, and more), DM & async (inbound DMs, boundary pushback, follow-ups, post-call emails), career & job (salary counter-offers, skill-gap rejections, relocation saves, reference checks), post-close (early-result pressure, quiet upsells, renewals), and the setter desk (hot-lead booking, cold-warm re-engagement, handoff briefing). Filter by category, search, copy any thread, study per-line coach notes and takeaways — or run **Shadow mode**: each prospect line appears, you improvise your reply aloud, then reveal the model closer line (active recall, no partner needed).
14. **Conversation takeaways in SRS** — every conversation's coach takeaway becomes a flashcard in the second SRS deck, so reading a dialogue and remembering its lesson are two separate, tested events.

## Keyboard shortcuts

- `1–4` — pick a simulator response
- `K` or `Ctrl/⌘+K` — quick jump to any lesson/scenario/page
- `/` — focus the current playbook search
- `T` — toggle theme
- `↑ ↓ / Enter / Esc` — navigate the quick-jump list

## Deploy to GitHub Pages

The app is fully static — no build step. Two ways to put it online:

**GitHub Pages (recommended):**
1. Push this folder to a GitHub repo.
2. In the repo → Settings → Pages → set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

**Any static host** (Netlify, Vercel, Cloudflare Pages, S3, etc.): upload the folder contents as-is. No configuration needed.

## Project structure

```
closecraft-academy/
├── index.html      # App shell: sidebar + topbar + view container
├── styles.css      # Design system — executive dark/light themes, responsive
├── app.js          # Hash router, localStorage, simulator engine, analytics
├── content.js      # Curriculum, conversations, arcade data, glossary, seed
├── README.md       # This file
├── LICENSE         # MIT
└── .gitignore
```

## License

MIT — free to use, modify, and distribute. See [LICENSE](LICENSE).
