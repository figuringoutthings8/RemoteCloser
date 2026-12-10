/* ============================================================
   CloseCraft Academy — application logic
   Hash router · localStorage persistence · simulator engine
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- storage ---------------- */
  const K = {
    settings: "cc.settings.v1",
    progress: "cc.progress.v1",
    runs: "cc.runs.v1",
    scorecards: "cc.scorecards.v1",
    scripts: "cc.scripts.v1",
    objections: "cc.objections.v1",
    drills: "cc.drills.v1",
    sessions: "cc.sessions.v1",
    replab: "cc.replab.v1",
    srs: "cc.srs.v1",
    misses: "cc.misses.v1",
    sim: "cc.sim.v1",
    audit: "cc.audit.v1",
    seeded: "cc.seeded.v1"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }
  function save(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      toast("Could not save — browser storage unavailable", "err");
      return false;
    }
  }

  const defaults = {
    settings: { theme: "dark" },
    progress: { completed: {}, notes: {}, general: "" },
    runs: [],
    scorecards: [],
    scripts: null,
    objections: [],
    drills: [],
    sessions: [],
    replab: [],
    srs: {},
    misses: {}
  };

  const store = {
    settings: () => sanSettings(load(K.settings, defaults.settings)),
    progress: () => sanProgress(load(K.progress, defaults.progress)),
    runs: () => sanRuns(load(K.runs, defaults.runs)),
    scorecards: () => sanScs(load(K.scorecards, defaults.scorecards)),
    scripts: () => {
      // merge: current starters (by id, stored copy wins) + stored customs — new starters appear without a reset
      const stored = load(K.scripts, null);
      if (!stored) return CC.starterScripts.map(x => Object.assign({}, x));
      const byId = {};
      stored.forEach(s => { byId[s.id] = s; });
      const merged = CC.starterScripts.map(x => byId[x.id] || Object.assign({}, x));
      const customs = stored.filter(s => !CC.starterScripts.some(x => x.id === s.id));
      return merged.concat(customs);
    },
    objections: () => sanObjs(load(K.objections, defaults.objections)),
    drills: () => sanDrills(load(K.drills, defaults.drills)),
    sessions: () => sanSessions(load(K.sessions, defaults.sessions)),
    replab: () => sanReps(load(K.replab, defaults.replab)),
    srs: () => sanSrs(load(K.srs, defaults.srs)),
    misses: () => sanMisses(load(K.misses, defaults.misses)),
    sim: () => load(K.sim, null)
  };

  function seedOnce() {
    if (localStorage.getItem(K.seeded)) return;
    const s = CC.seed;
    save(K.progress, { completed: Object.assign({}, s.completed), notes: {}, general: "" });
    save(K.runs, s.runs);
    save(K.scorecards, s.scorecards);
    save(K.drills, s.drills);
    save(K.sessions, s.sessions);
    save(K.scripts, CC.starterScripts.map(x => Object.assign({}, x)));
    save(K.objections, []);
    localStorage.setItem(K.seeded, "1");
  }

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clamp(min, max, v) { return Math.max(min, Math.min(max, v)); }
  function uid(p) { return (p || "id") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7); }
  function dayKey(d) {
    const x = d instanceof Date ? d : new Date(d);
    return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  }
  function fmtDate(d) {
    const x = new Date(d);
    return x.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }
  function fmtWhen(d) {
    const x = new Date(d);
    const now = new Date();
    const diff = (now - x) / 1000;
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff / 60) + "m ago";
    if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
    const days = Math.floor(diff / 86400);
    if (days < 7) return days + "d ago";
    return fmtDate(d);
  }
  function gradeFor(pct) {
    if (pct >= 85) return "A";
    if (pct >= 75) return "B";
    if (pct >= 65) return "C";
    if (pct >= 55) return "D";
    return "F";
  }
  function scorecardGrade(avg) {
    if (avg >= 9) return "A";
    if (avg >= 8) return "B";
    if (avg >= 7) return "C";
    if (avg >= 6) return "D";
    return "F";
  }

  /* ---------------- toasts ---------------- */
  let toastTimer = null;
  function toast(msg, kind) {
    const wrap = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity .3s";
      setTimeout(() => el.remove(), 320);
  }, 2600);
  clearTimeout(toastTimer);
  }

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const s = store.settings();
    s.theme = theme;
    save(K.settings, s);
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
    toast("Theme: " + (cur === "dark" ? "light" : "dark"));
  }

  /* ---------------- data sanitization (bulletproofing) ---------------- */
  function isStr(v) { return typeof v === "string" && v.length > 0; }
  function isNum(v) { return typeof v === "number" && isFinite(v); }
  function sanList(a, test) { return Array.isArray(a) ? a.filter(x => x && typeof x === "object" && test(x)) : a; }
  function sanRuns(a) { return sanList(a, r => isStr(r.id) && isStr(r.date) && isNum(r.score)); }
  function sanScs(a) { return sanList(a, r => isStr(r.id) && isStr(r.date) && r.ratings && typeof r.ratings === "object" && isNum(r.avg) && isStr(r.grade)); }
  function sanScripts(a) { return sanList(a, s => isStr(s.id) && isStr(s.name) && typeof s.body === "string"); }
  function sanObjs(a) { return sanList(a, o => isStr(o.id) && isStr(o.label) && isStr(o.objection)); }
  function sanDrills(a) { return sanList(a, d => isStr(d.id) && isStr(d.name) && isNum(d.reps)); }
  function sanSessions(a) { return sanList(a, s => isStr(s.id) && isStr(s.date) && isStr(s.type)); }
  function sanSettings(o) {
    if (!o || typeof o !== "object" || Array.isArray(o)) return defaults.settings;
    const t = typeof o.theme === "string" ? o.theme : "";
    return { theme: (t === "light" || t === "dark") ? t : "dark" };
  }
  function sanMisses(m) {
    if (!m || typeof m !== "object" || Array.isArray(m)) return {};
    const out = {};
    Object.keys(m).forEach(k => {
      const v = m[k];
      if (isStr(k) && isNum(v)) out[k] = v;
    });
    return out;
  }
  function sanProgress(p) { return (p && typeof p === "object" && p.completed && typeof p.completed === "object") ? p : defaults.progress; }
  function sanReps(a) { return sanList(a, r => isStr(r.id) && isStr(r.date) && isStr(r.kind) && isNum(r.rating)); }
  function sanSrs(m) {
    if (!m || typeof m !== "object" || Array.isArray(m)) return {};
    const out = {};
    Object.keys(m).forEach(k => {
      const v = m[k];
      if (v && typeof v === "object" && isNum(v.box) && isStr(v.due)) out[k] = { box: v.box, due: v.due, seen: isStr(v.seen) ? v.seen : null };
    });
    return out;
  }

  /* ---------------- full audit mode ---------------- */
  function getAudit() { return load(K.audit, null); }
  function setAudit(a) { save(K.audit, a); }
  function startAudit() {
    setAudit({ stage: "sim", startedAt: new Date().toISOString(), runId: null, scId: null, reps: 0 });
    toast("Full audit started — step 1: run any simulator scenario");
    navigate("simulator");
  }
  function finishAudit(skipped) {
    const a = getAudit();
    if (!a) return;
    const run = a.runId ? store.runs().find(r => r.id === a.runId) : null;
    const sc = a.scId ? store.scorecards().find(r => r.id === a.scId) : null;
    const minutes = clamp(5, 240, Math.round((Date.now() - new Date(a.startedAt).getTime()) / 60000));
    const list = store.sessions();
    list.push({
      id: uid("sess"),
      date: new Date().toISOString(),
      type: "Full audit",
      focus: "Mixed",
      minutes: minutes,
      notes: (run ? "Sim " + run.score + " (" + run.grade + ")" : "Sim skipped") + " · " +
        (sc ? "self-audit " + sc.grade : "scorecard skipped") + " · " +
        (a.reps || 0) + " drill reps" + (skipped ? " (skipped)" : "")
    });
    save(K.sessions, list);
    setAudit({ stage: "done", startedAt: a.startedAt, runId: a.runId, scId: a.scId, reps: a.reps || 0, finishedAt: new Date().toISOString() });
    toast("Full audit complete — logged to practice history");
    if ((location.hash || "").indexOf("#/analytics") === 0) render(); else navigate("analytics");
  }
  function auditBanner() {
    const a = getAudit();
    if (!a || a.stage === "done") return "";
    const stageN = a.stage === "sim" ? 1 : a.stage === "scorecard" ? 2 : 3;
    const dots = ["Simulator run", "Self-audit scorecard", "Drill reps"]
      .map((s, i) => `<span class="a-step ${i + 1 < stageN ? "on" : ""}${i + 1 === stageN ? " now" : ""}">${i + 1}. ${s}</span>`).join('<span class="a-sep">→</span>');
    const note = a.stage === "sim"
      ? "Complete any scenario — the score is captured automatically."
      : a.stage === "scorecard"
        ? "Fill the self-audit form and save it."
        : "Hit +1 on your drills, then finish. " + (a.reps || 0) + " rep" + (a.reps === 1 ? "" : "s") + " counted so far.";
    const cta = a.stage === "sim"
      ? `<button class="btn btn-sm btn-primary" data-go="simulator">Run a scenario →</button>`
      : a.stage === "scorecard"
        ? `<button class="btn btn-sm btn-primary" data-go="analytics">Go to scorecard →</button>`
        : `<button class="btn btn-sm btn-primary" data-finish-audit>Finish audit ✓</button>
           <button class="btn btn-sm btn-ghost" data-skip-drills>Skip drills</button>`;
    return `
    <div class="card audit-banner mb-3">
      <div class="flex-between wrap">
        <div>
          <span class="badge amber">Full audit · step ${stageN} of 3</span>
          <div class="tiny muted a-dots">${dots}<span class="a-sep">→</span><span class="a-note">${note}</span></div>
        </div>
        <div class="flex">
          ${cta}
          <button class="btn btn-sm btn-ghost" data-cancel-audit>Cancel</button>
        </div>
      </div>
    </div>`;
  }
  function auditSummary() {
    const a = getAudit();
    if (!a || a.stage !== "done") return "";
    const run = a.runId ? store.runs().find(r => r.id === a.runId) : null;
    const sc = a.scId ? store.scorecards().find(r => r.id === a.scId) : null;
    return `
    <div class="card audit-banner done mb-3">
      <div class="flex-between wrap">
        <div>
          <span class="badge accent">Full audit complete</span>
          <div class="small a-dots" style="margin-top:6px">
            ${run ? `Simulator <strong>${run.score} (${run.grade})</strong>` : "Simulator skipped"} ·
            ${sc ? `Self-audit <strong>${sc.grade}</strong> (${Number(sc.avg).toFixed(1)}/10)` : "Scorecard skipped"} ·
            <strong>${a.reps || 0}</strong> drill rep${(a.reps || 0) === 1 ? "" : "s"} · saved to practice log
          </div>
        </div>
        <button class="btn btn-sm btn-ghost" data-clear-audit>Clear summary</button>
      </div>
    </div>`;
  }

  /* ---------------- readiness portfolio ---------------- */
  function viewPortfolio() {
    const runs = store.runs();
    const scs = store.scorecards();
    const drills = store.drills();
    const sessions = store.sessions();
    const done = completedCount();
    const lessons = lessonCount();
    const career = careerDoneCount();
    const careerTotal = careerCount();
    const streak = practiceStreak();
    const avg = avgSimScore();
    const iso = objectionsIsolated();
    const perScen = CC.scenarios.map(s => {
      const rs = runs.filter(r => r.scenarioId === s.id);
      const best = rs.length ? Math.max.apply(null, rs.map(r => r.score)) : null;
      return { name: s.name, diff: s.difficulty, best, n: rs.length };
    });
    const recentSc = scs.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    const today = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

    const moduleRows = CC.modules.concat(CC.careerUnits.map(u => ({ n: "C" + u.n, title: u.title + " (career)", lessons: u.lessons }))).map(m => {
      const c = m.lessons.filter(l => store.progress().completed[l.id]).length;
      return `<tr><td>${esc("M" + m.n)}</td><td>${esc(m.title)}</td><td><strong>${c}/${m.lessons.length}</strong></td></tr>`;
    }).join("");

    return `
    <div class="flex-between wrap mb-2 no-print">
      <div class="flex center wrap">
        <span class="badge accent">Training evidence</span>
        <span class="tiny muted">Generated ${esc(today)} · prints as a clean one-pager</span>
      </div>
      <div class="flex">
        <button class="btn btn-sm btn-primary" id="print-portfolio" type="button">🖨 Print / Save as PDF</button>
        <button class="btn btn-sm btn-ghost" data-go="analytics">← Analytics</button>
      </div>
    </div>

    <div class="card portfolio-sheet">
      <div class="flex-between wrap" style="border-bottom:2px solid var(--border);padding-bottom:12px">
        <div>
          <h2 style="margin:0;font-size:22px">CloseCraft Academy — Readiness Report</h2>
          <p class="muted small" style="margin:4px 0 0">Self-directed training evidence · generated ${esc(today)}</p>
        </div>
        <div style="text-align:right">
          <span class="badge accent" style="font-size:13px">${done}/${lessons} lessons · ${career}/${careerTotal} career</span><br/>
          <span class="tiny muted" style="display:block;margin-top:6px">${streak}-day practice streak</span>
        </div>
      </div>

      <div class="grid grid-4 mt-3">
        <div class="kpi"><span class="kpi-label">Lessons completed</span><span class="kpi-value">${done}<span style="font-size:14px;color:var(--muted)">/${lessons}</span></span></div>
        <div class="kpi"><span class="kpi-label">Avg. simulator score</span><span class="kpi-value">${avg == null ? "—" : avg}</span><span class="kpi-sub">${runs.length} recorded run${runs.length === 1 ? "" : "s"}</span></div>
        <div class="kpi"><span class="kpi-label">Objections isolated</span><span class="kpi-value">${iso}</span></div>
        <div class="kpi"><span class="kpi-label">Practice sessions logged</span><span class="kpi-value">${sessions.length}</span></div>
      </div>

      <h3 class="mt-3" style="margin-bottom:8px">Simulator performance — best score per scenario</h3>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>Scenario</th><th>Level</th><th>Attempts</th><th>Best score</th></tr></thead>
        <tbody>
          ${perScen.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.diff)}</td><td>${p.n}</td><td>${p.best == null ? "—" : "<strong>" + p.best + "</strong> / 100"}</td></tr>`).join("")}
        </tbody>
      </table></div>

      <h3 class="mt-3" style="margin-bottom:8px">Curriculum completion by module</h3>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>#</th><th>Module / unit</th><th>Done</th></tr></thead>
        <tbody>${moduleRows}</tbody>
      </table></div>

      ${recentSc.length ? `<h3 class="mt-3" style="margin-bottom:8px">Recent self-audit scorecards</h3>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>Date</th><th>Grade</th><th>Avg /10</th><th>Notes</th></tr></thead>
        <tbody>${recentSc.map(r => `<tr><td>${fmtDate(r.date)}</td><td><strong>${esc(r.grade)}</strong></td><td>${Number(r.avg).toFixed(1)}</td><td class="tiny">${esc(r.notes || "—")}</td></tr>`).join("")}</tbody>
      </table></div>` : ""}

      ${drills.length ? `<h3 class="mt-3" style="margin-bottom:8px">Drill reps completed</h3>
      <p class="small" style="margin:0">${drills.map(d => `${esc(d.name)} <strong>${d.reps}/${d.target}</strong>`).join(" · ")}</p>` : ""}

      <p class="tiny muted mt-3" style="border-top:1px solid var(--border);padding-top:10px;margin-top:16px">
        Method: scenario branching simulators scored on Discovery Depth, Tone &amp; Control, and Objection Isolation (0–100 readiness); weekly self-audit scorecards; recorded practice sessions and drills.
        This report summarizes training-platform evidence only — it is not client work experience or a verified income claim.
      </p>
    </div>`;
  }

  /* ================= REP LAB ================= */
  let replabTab = "reps";
  let replabCur = null; // {kind:"objection"|"turn"|"card", ...}
  let replabRevealed = false;

  function allObjectionCards() { return CC.objectionBank.concat(store.objections()); }
  function replabReroll(kind) {
    if (kind === "objection") {
      const cards = allObjectionCards();
      if (!cards.length) return;
      const c = cards[Math.floor(Math.random() * cards.length)];
      replabCur = { kind: "objection", cardId: c.id };
    } else if (kind === "turn") {
      const ids = CC.scenarios.map(s => s.id).filter(id => (CC.turns[id] || []).length);
      const sid = ids[Math.floor(Math.random() * ids.length)];
      const tl = CC.turns[sid];
      replabCur = { kind: "turn", scenId: sid, turnIdx: Math.floor(Math.random() * tl.length) };
    }
    replabRevealed = false;
  }
  function srsRate(cardId, grade) {
    const m = store.srs();
    const iv = [0, 1, 3, 7, 14, 30];
    const cur = m[cardId] || { box: 0 };
    let box = cur.box || 0;
    let add;
    if (grade === 0) { box = 0; add = 0; }
    else if (grade === 1) { add = Math.max(iv[Math.min(box, 5)], 1); }
    else if (grade === 2) { box = Math.min(box + 1, 5); add = iv[box]; }
    else { box = Math.min(box + 2, 5); add = iv[box]; }
    m[cardId] = { box, due: new Date(Date.now() + add * 86400000).toISOString(), seen: new Date().toISOString() };
    save(K.srs, m);
  }
  function srsDue() {
    const m = store.srs();
    const now = Date.now();
    return allObjectionCards().filter(c => { const v = m[c.id]; return !v || !v.due || new Date(v.due).getTime() <= now; });
  }
  function srsNextDue(cardId) {
    const m = store.srs();
    const v = m[cardId];
    if (!v || !v.due) return "not scheduled";
    const d = new Date(v.due);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dd = new Date(d); dd.setHours(0, 0, 0, 0);
    const diff = Math.round((dd - today) / 86400000);
    return diff <= 0 ? "due now" : "in " + diff + " day" + (diff === 1 ? "" : "s");
  }

  function replabTurnProspectLine(cur) {
    if (cur.turnIdx === 0) {
      const sc = CC.scenarios.find(s => s.id === cur.scenId);
      return sc && sc.brief ? sc.brief.opener : "";
    }
    const prev = CC.turns[cur.scenId][cur.turnIdx - 1];
    return prev && prev.choices[0] ? prev.choices[0].reply : "";
  }

  /* ================= DRILL ARCADE ================= */
  let arcade = { game: null, qs: [], idx: 0, score: 0, streak: 0, picked: null, startedAt: 0 };
  function shuf(a) { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; }
  function arcadeStart(game) {
    if (game === "speed") {
      arcade.qs = shuf(CC.speedRound || []).slice(0, 8).map(q => {
        const opts = q.o.map((t, i) => ({ t, correct: i === q.a }));
        return { kind: "speed", stem: "Prospect says: “" + q.q + "”", opts: shuf(opts), why: q.why, srs: q.srs || null };
      });
    } else if (game === "judge") {
      arcade.qs = shuf(CC.phraseJudge || []).slice(0, 10).map(p => ({
        kind: "judge", stem: "“" + p.t + "”", opts: [{ t: "✓ Expert move", correct: p.e }, { t: "✕ Rookie move", correct: !p.e }], why: p.why
      }));
    } else if (game === "master") {
      arcade.qs = shuf(CC.questionMaster || []).slice(0, 8).map(q => {
        const opts = q.o.map((t, i) => ({ t, correct: i === q.a }));
        return { kind: "master", stem: q.q, opts: shuf(opts), why: q.why, srs: q.srs || null };
      });
    } else if (game === "chain") {
      const scs = shuf(CC.scenarioChains || []).slice(0, 2);
      arcade.qs = [];
      scs.forEach(sc => (sc.steps || []).forEach(st => {
        const opts = st.picks.map((p, i) => ({ t: p.say, correct: i === 1 }));
        arcade.qs.push({ kind: "chain", stem: "“" + st.lead + "”", opts: shuf(opts), why: st.picks[1].fb + "\n\nCoach: " + st.coach, chainTitle: sc.title, chainSet: sc.set });
      }));
    } else if (game === "math") {
      arcade.qs = [];
      for (let i = 0; i < 8; i++) arcade.qs.push(mathProblem());
    }
    arcade.game = game; arcade.idx = 0; arcade.score = 0; arcade.streak = 0; arcade.picked = null;
    arcade.startedAt = Date.now();
  }
  function mathProblem() {
    const leads = (4 + Math.floor(Math.random() * 17)) * 10;           // 40–200
    const cur = 6 + Math.floor(Math.random() * 10);                    // 6–15 %
    const lift = 3 + Math.floor(Math.random() * 6);                    // +3–8 pts
    const ticket = [1500, 2500, 3500, 5000, 7500, 12000, 18000, 25000][Math.floor(Math.random() * 8)];
    const ans = Math.round(leads * lift / 100 * ticket);
    // distractors: current baseline revenue + plausible misreadings — deduped so no two options ever match
    const cands = [Math.round(leads * cur / 100 * ticket), Math.round(ans * 0.6), Math.round(ans * 1.8), Math.round(ans * 0.75), Math.round(ans * 1.3), Math.round(ans * 0.4)]
      .map(v => Math.max(100, Math.round(v / 100) * 100));
    const d = [];
    for (const v of cands) { if (v !== ans && d.indexOf(v) < 0) d.push(v); if (d.length === 3) break; }
    let fb = 1.1;
    while (d.length < 3) { const v = Math.max(100, Math.round(ans * fb / 100) * 100); if (v !== ans && d.indexOf(v) < 0) d.push(v); fb += 0.35; }
    const opts = [{ t: "$" + ans.toLocaleString(), correct: true }].concat(d.map(v => ({ t: "$" + v.toLocaleString(), correct: false })));
    return {
      kind: "math",
      stem: `A prospect runs ${leads} inbound leads a month and closes ${cur}% of them. Lifting close rate by ${lift} points at a $${ticket.toLocaleString()} ticket adds how much NEW monthly revenue?`,
      opts: shuf(opts),
      why: `Math: ${leads} leads × ${lift} extra points × $${ticket.toLocaleString()} = $${ans.toLocaleString()} per month in newly closed revenue. This is the cost-of-inaction engine — run it with their numbers, out loud, on every call.`
    };
  }
  function arcadePanel() {
    if (!arcade.game) {
      return `
      <div class="grid grid-3">
        ${[["speed", "⚡ Objection Speed Round", "8 real objections, 4 responses each — pick the expert move. Builds the reflex to isolate instead of pitch."],
          ["judge", "🎙 Expert or Rookie?", "10 closer lines — call each one instantly. Trains the ear that separates craft from cliché."],
          ["master", "🧠 Question Master", "8 practice-drill scenarios — pick the best next move. Tests the decisions behind the mechanics."],
          ["chain", "🗺 Scenario Chains", "Real multi-turn situations — a stall, a price push, a cold open, a gate. Pick the right move at every step."],
          ["math", "🧮 Cost-of-Inaction Sprint", "8 randomized revenue-math problems. Fluent numbers, spoken out loud, close high-ticket deals."]].map(g => `
        <div class="card game-card">
          <h3 style="margin:0 0 8px">${g[1]}</h3>
          <p class="small muted" style="margin:0 0 12px">${g[2]}</p>
          <button class="btn btn-primary" data-arcade-start="${g[0]}" type="button">Start round →</button>
        </div>`).join("")}
      </div>
      <p class="tiny muted mt-2" style="margin-top:14px">Games are quick by design — 60–90 seconds a round. Perfect between lessons, before calls, or any time you'd otherwise scroll your phone.</p>

      <div class="section-head mt-3" style="margin-top:24px">
        <div><h3 style="margin:0;font-size:16px">Guided drill library</h3><p class="tiny muted" style="margin:4px 0 0">Pick a drill, do the reps, tap done. Each rep counts toward your streak and your drill log.</p></div>
      </div>
      ${(CC.drillSets || []).map(d => {
        const drill = store.drills().find(x => x.name === d.name);
        const reps = drill ? drill.reps : 0;
        return `
        <div class="card game-card" style="margin-bottom:10px">
          <div class="flex-between wrap">
            <div>
              <strong>${esc(d.name)}</strong>
              <span class="badge" style="margin-left:8px">${esc(d.focus)}</span>
              <p class="tiny muted" style="margin:6px 0 0">${esc(d.tips)}</p>
            </div>
            <div class="flex center" style="gap:10px">
              <span class="tiny muted">${reps}/${d.target} reps</span>
              ${reps >= d.target ? `<span class="badge accent">✓ Done</span>` : `<button class="btn btn-sm btn-primary" data-drill-rep="${esc(d.name)}" data-drill-target="${d.target}" type="button">+1 rep</button>`}
            </div>
          </div>
        </div>`;
      }).join("")}
    `;
    }
    const q = arcade.qs[arcade.idx];
    if (!q) {
      const secs = Math.max(1, Math.round((Date.now() - arcade.startedAt) / 1000));
      const total = arcade.qs.length;
      const verdict = arcade.score >= Math.ceil(total * 0.8) ? "Sharp — that's game-speed recognition." : arcade.score >= Math.ceil(total * 0.5) ? "Solid — run another round and beat it." : "Reps needed — read the whys, then run it again.";
      return `
      <div class="card game-card" style="max-width:640px">
        <span class="badge accent">Round complete</span>
        <h2 style="margin:10px 0 4px">${arcade.score}/${total} correct</h2>
        <p class="small muted" style="margin:0 0 4px">Time: ${secs}s · best streak: ${arcade.streak}</p>
        <p class="small" style="margin:8px 0 14px">${verdict}</p>
        <div class="flex wrap">
          <button class="btn btn-primary" data-arcade-start="${arcade.game}" type="button">↻ Another round</button>
          <button class="btn btn-ghost" data-arcade-home type="button">← Arcade home</button>
        </div>
      </div>`;
    }
    const answered = arcade.picked !== null;
    const pickedOpt = answered ? q.opts[arcade.picked] : null;
    return `
    <div class="card game-card" style="max-width:720px">
      <div class="flex-between wrap mb-1">
        <span class="tiny muted">${arcade.game === "speed" ? "⚡ Speed Round" : arcade.game === "judge" ? "🎙 Expert or Rookie?" : arcade.game === "master" ? "🧠 Question Master" : arcade.game === "chain" ? "🗺 Scenario Chains" : "🧮 Math Sprint"} · question ${arcade.idx + 1}/${arcade.qs.length}</span>
        <span class="tiny muted">Score ${arcade.score} · streak ${arcade.streak}</span>
      </div>
      <p class="small" style="font-size:17px;margin:8px 0 14px">${esc(q.stem)}</p>
      <div class="grid" style="gap:8px">
        ${q.opts.map((o, i) => {
          const cls = answered ? (o.correct ? "opt correct" : (i === arcade.picked ? "opt wrong" : "opt dim")) : "opt";
          return `<button class="${cls}" data-arcade-pick="${i}" ${answered ? "disabled" : ""} type="button">${esc(o.t)}</button>`;
        }).join("")}
      </div>
      ${answered ? `
      <div class="conv-note mt-2" style="white-space:pre-line">${pickedOpt && pickedOpt.correct ? "✅ Correct." : "❌ Not this one."} ${esc(q.why)}</div>
      <div class="flex mt-2">
        <button class="btn btn-primary" data-arcade-next type="button">${arcade.idx + 1 < arcade.qs.length ? "Next →" : "Finish round"}</button>
        <button class="btn btn-ghost" data-arcade-home type="button">Quit</button>
      </div>` : ""}
    </div>`;
  }
  function bindArcade() {
    $$("[data-arcade-start]").forEach(b => b.addEventListener("click", () => { arcadeStart(b.dataset.arcadeStart); render(); }));
    $$("[data-arcade-home]").forEach(b => b.addEventListener("click", () => { arcade.game = null; render(); }));
    $$("[data-arcade-pick]").forEach(b => b.addEventListener("click", () => {
      if (arcade.picked !== null) return;
      arcade.picked = Number(b.dataset.arcadePick);
      const q = arcade.qs[arcade.idx];
      const correct = q.opts[arcade.picked].correct;
      if (correct) { arcade.score++; arcade.streak++; } else { arcade.streak = 0; }
      // feedback loop: a wrong answer on a tagged question pulls the related SRS card back to due-today
      if (!correct && q.srs) {
        const m = store.srs();
        m[q.srs] = { box: 0, due: new Date().toISOString(), seen: new Date().toISOString() };
        save(K.srs, m);
        const miss = store.misses();
        miss[q.srs] = (miss[q.srs] || 0) + 1;
        save(K.misses, miss);
        const card = allObjectionCards().find(c => c.id === q.srs);
        if (card) toast("📌 " + (card.label || "Card") + " pulled back for review", "warn");
      }
      render();
    }));
    $$("[data-arcade-next]").forEach(b => b.addEventListener("click", () => {
      arcade.idx++; arcade.picked = null;
      render();
    }));
    $$("[data-drill-rep]").forEach(b => b.addEventListener("click", () => {
      const name = b.dataset.drillRep;
      const target = Number(b.dataset.drillTarget) || 10;
      let list = store.drills();
      let d = list.find(x => x.name === name);
      if (!d) {
        d = { id: uid("drill"), name, focus: "Guided drill", target, reps: 0, notes: "", updated: new Date().toISOString() };
        list.push(d);
      }
      d.reps += 1;
      d.updated = new Date().toISOString();
      save(K.drills, list);
      const au = getAudit();
      if (au && au.stage === "drills") { au.reps = (au.reps || 0) + 1; setAudit(au); }
      toast(d.reps >= target ? "Drill complete 🎯" : "Rep logged · " + d.reps + "/" + target);
      render();
    }));
  }

  /* ---------- conversation takeaway flashcards (second SRS deck) ---------- */
  function convCards() {
    return (CC.conversations || []).map(c => ({ id: "conv-" + c.id, front: c.title + " (" + c.category + ")", back: c.take }));
  }
  function deckCards(deck) { return deck === "conv" ? convCards() : allObjectionCards(); }
  let srsDeck = "obj";
  function srsDueIn(deck) {
    const m = store.srs();
    const now = Date.now();
    return deckCards(deck).filter(c => { const v = m[c.id]; return !v || !v.due || new Date(v.due).getTime() <= now; });
  }

  function replabRepsPanel(reps, avgR) {
    const rubric = ["Acknowledged / validated before pitching", "Asked before telling — or used their numbers", "Stayed in tone for this prospect", "Ended with a clear next step"];
    let target = "";
    if (replabCur && replabCur.kind === "objection") {
      const c = allObjectionCards().find(x => x.id === replabCur.cardId);
      if (c) {
        target = `
        <div class="card mb-2">
          <span class="badge accent">Objection rep</span>
          <h3 style="margin:10px 0 6px">${esc(c.label)}</h3>
          <p class="small" style="margin:0;font-size:16px">“${esc(c.objection)}”</p>
          <p class="tiny muted" style="margin-top:8px">Respond aloud or in the box: validate → isolate → reframe → confirm, in your own words.</p>
          ${replabRevealed ? `<div class="virc mt-2"><div class="virc-step"><div class="step-k">1 · Validate</div><p>${esc(c.v)}</p></div><div class="virc-step"><div class="step-k">2 · Isolate</div><p>${esc(c.i)}</p></div><div class="virc-step"><div class="step-k">3 · Reframe</div><p>${esc(c.r)}</p></div><div class="virc-step"><div class="step-k">4 · Confirm</div><p>${esc(c.c)}</p></div></div>` : `<button class="btn btn-sm mt-2" data-rl-reveal>Reveal model answer</button>`}
        </div>`;
      }
    } else if (replabCur && replabCur.kind === "turn") {
      const sc = CC.scenarios.find(s => s.id === replabCur.scenId);
      const tl = CC.turns[replabCur.scenId];
      const turn = tl[replabCur.turnIdx];
      const line = replabTurnProspectLine(replabCur);
      target = `
      <div class="card mb-2">
        <div class="flex center wrap">
          <span class="badge blue">Scenario turn rep</span>
          <span class="badge">${esc(sc.name)} · turn ${replabCur.turnIdx + 1}/${tl.length}</span>
        </div>
        <p class="tiny muted mt-1" style="margin-bottom:6px">${esc(turn.context)}</p>
        <p class="small" style="margin:0;font-size:16px">Prospect: “${esc(line)}”</p>
        ${replabRevealed ? `<div class="mt-2">${turn.choices.map(ch => `<div style="border-left:3px solid var(--border-2);padding:6px 12px;margin-bottom:8px"><strong class="small">${esc(ch.type)}:</strong> <span class="small">${esc(ch.say)}</span><div class="tiny muted" style="margin-top:3px">${esc(ch.fb)}</div></div>`).join("")}</div>` : `<button class="btn btn-sm mt-2" data-rl-reveal>Reveal model responses</button>`}
      </div>`;
    }

    const recent = reps.slice(-5).reverse().map(r => {
      const lbl = r.kind === "objection" ? "Objection" : "Scenario turn";
      const checks = (r.checks || []).filter(Boolean).length;
      return `<tr><td>${fmtDate(r.date)}</td><td>${lbl}</td><td><strong>${r.rating}/5</strong></td><td class="tiny">${checks}/4 rubric</td></tr>`;
    }).join("");

    return `
    <div class="grid grid-2" style="align-items:start">
      <div>
        <div class="card mb-2 no-print">
          <div class="flex wrap">
            <button class="btn btn-primary" data-rl-objection type="button">🎯 New objection rep</button>
            <button class="btn" data-rl-turn type="button">🎬 New scenario turn rep</button>
          </div>
          <p class="tiny muted" style="margin-top:8px">Type what you'd actually say, score yourself against the rubric, then compare with the model. Honest self-scoring is the skill — grade like a coach, not a fan.</p>
        </div>
        ${target || `<div class="empty"><strong>No rep active</strong>Pick “New objection rep” or “New scenario turn rep” to start.</div>`}
        ${replabCur ? `
        <div class="card">
          <div class="field"><label>Your response</label><textarea id="replab-text" rows="5" placeholder="Say it exactly as you would on a live call…"></textarea></div>
          <div class="field mt-1"><label>Rubric — check what you actually did</label>
            ${rubric.map((r, i) => `<div class="flex center" style="gap:8px;margin-bottom:4px"><input type="checkbox" class="rub-check" data-i="${i}" id="rub-${i}" /><label for="rub-${i}" class="small" style="margin:0">${r}</label></div>`).join("")}
          </div>
          <div class="field mt-1"><label>Self-rating</label>
            <select id="replab-rating"><option value="">Rate yourself…</option><option value="1">1 — fumbled it</option><option value="2">2 — rough</option><option value="3">3 — workable</option><option value="4">4 — clean</option><option value="5">5 — would ship it live</option></select>
          </div>
          <div class="flex wrap mt-2 no-print">
            <button class="btn btn-primary" id="replab-log" type="button">Log this rep</button>
            <button class="btn btn-ghost" data-rl-skip type="button">Skip →</button>
          </div>
        </div>` : ""}
      </div>
      <div>
        <div class="card mb-2">
          <h3 style="margin:0 0 10px;font-size:15px">Rep stats</h3>
          <div class="flex-between"><span class="muted small">Total reps</span><strong>${reps.length}</strong></div>
          <div class="flex-between"><span class="muted small">Average self-rating</span><strong>${avgR}${reps.length ? " / 5" : ""}</strong></div>
          <div class="flex-between"><span class="muted small">Flashcards due</span><strong>${srsDue().length}</strong></div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;font-size:15px">Last 5 reps</h3>
          ${reps.length ? `<table class="data"><thead><tr><th>Date</th><th>Type</th><th>Rating</th><th>Rubric</th></tr></thead><tbody>${recent}</tbody></table>` : `<div class="empty"><strong>No reps yet</strong>Your first one is one button away.</div>`}
        </div>
      </div>
    </div>`;
  }

  function replabCardsPanel() {
    const deck = deckCards(srsDeck);
    const due = srsDueIn(srsDeck);
    const fromState = replabCur && replabCur.kind === "card" ? deck.find(c => c.id === replabCur.cardId) : null;
    const cur = fromState || due[0] || null;
    const isObj = srsDeck === "obj";
    let cardBody;
    if (!cur) {
      cardBody = `<div class="empty"><strong>Nothing due — this deck is clean 🎉</strong>Every card is scheduled ahead. Review early with the button on the right, or run the Drill arcade.</div>`;
    } else {
      const v = store.srs()[cur.id];
      const box = v ? v.box : 0;
      cardBody = `
        <div class="flex-between wrap">
          ${replabRevealed ? `<span class="badge accent">${isObj ? esc(cur.label) : "Coach's takeaway"}</span>` : `<span class="badge">${isObj ? "Objection card" : "Conversation card"}</span>`}
          <span class="tiny muted">Box ${box + 1}/6 · ${srsNextDue(cur.id)}</span>
        </div>
        ${isObj ? `
        <p class="small" style="margin:12px 0;font-size:17px">“${esc(cur.objection)}”</p>
        ${replabRevealed ? `
        <div class="virc">
          <div class="virc-step"><div class="step-k">1 · Validate</div><p>${esc(cur.v)}</p></div>
          <div class="virc-step"><div class="step-k">2 · Isolate</div><p>${esc(cur.i)}</p></div>
          <div class="virc-step"><div class="step-k">3 · Reframe</div><p>${esc(cur.r)}</p></div>
          <div class="virc-step"><div class="step-k">4 · Confirm</div><p>${esc(cur.c)}</p></div>
        </div>
        <p class="tiny muted" style="margin-top:10px">Say your V→I→R→C aloud BEFORE reading — then rate how close yours was.</p>` : ""}` : `
        <p class="small" style="margin:12px 0;font-size:17px">${esc(cur.front)}</p>
        ${replabRevealed ? `<p class="small" style="margin:0">${esc(cur.back)}</p>
        <p class="tiny muted" style="margin-top:8px">Recall the takeaway aloud before revealing — and re-read that conversation on the Conversations tab if it's fuzzy.</p>` : ""}`}
        ${replabRevealed ? `
        <div class="flex wrap mt-2">
          <button class="btn btn-sm btn-danger" data-fc-rate="0" type="button">Again</button>
          <button class="btn btn-sm" data-fc-rate="1" type="button">Hard</button>
          <button class="btn btn-sm" data-fc-rate="2" type="button">Good</button>
          <button class="btn btn-sm btn-primary" data-fc-rate="3" type="button">Easy</button>
        </div>` : `
        <button class="btn btn-primary" data-fc-show type="button">Say it aloud, then reveal</button>`}`;
    }

    return `
    <div class="flex wrap mb-2">
      <button class="chip ${srsDeck === "obj" ? "active" : ""}" data-fc-deck="obj" type="button">Objection cards · ${srsDueIn("obj").length} due</button>
      <button class="chip ${srsDeck === "conv" ? "active" : ""}" data-fc-deck="conv" type="button">Conversation takeaways · ${srsDueIn("conv").length} due</button>
    </div>
    <div class="grid grid-2" style="align-items:start">
      <div class="card flash-card">${cardBody}</div>
      <div class="card">
        <h3 style="margin:0 0 10px;font-size:15px">Deck schedule</h3>
        <div class="flex-between"><span class="muted small">Cards in deck</span><strong>${deck.length}</strong></div>
        <div class="flex-between"><span class="muted small">Due now</span><strong>${due.length}</strong></div>
        <div class="flex-between"><span class="muted small">Box 1 (fresh/again)</span><strong>${deck.filter(c => (store.srs()[c.id] || {}).box === 0).length}</strong></div>
        <div class="flex-between"><span class="muted small">Box 4+ (nearly automatic)</span><strong>${deck.filter(c => ((store.srs()[c.id] || {}).box || 0) >= 3).length}</strong></div>
        <button class="btn btn-sm mt-2" data-fc-early type="button">Review a random card early</button>
        <p class="tiny muted" style="margin-top:10px">Interval ladder: Again → today · Hard → same level · Good → next level · Easy → skip ahead. Ratings move the card; honest ratings move YOU.</p>
      </div>
    </div>`;
  }

  function replabBriefsPanel() {
    const pools = CC.rpPools || { roles: [], personalities: [], pains: [], openers: [] };
    const fields = [
      ["rp-offer", "Offer", "e.g. Momentum Coaching — 90-day operator program"],
      ["rp-price", "Price", "e.g. $6,000 (or 3 × $2,200)"],
      ["rp-role", "Prospect role", pools.roles[0] || ""],
      ["rp-persona", "Personality", pools.personalities[0] || ""],
      ["rp-goal", "Their goal", "e.g. Fill two cohorts without discounting"],
      ["rp-pain", "Hidden pain (the thing they won't say)", pools.pains[0] || ""],
      ["rp-opener", "Opener line", pools.openers[0] || ""],
      ["rp-notes", "Partner instructions", "e.g. Do NOT accept the first pitch. Push one price objection hard."]
    ];
    const vals = replabBriefState();
    return `
    <div class="grid grid-2" style="align-items:start">
      <div class="card no-print">
        <h3 style="margin:0 0 10px;font-size:15px">Build a brief for a live practice partner</h3>
        ${fields.map(f => `<div class="field"><label>${f[1]}</label><input type="text" id="${f[0]}" value="${esc(vals[f[0]] || "")}" placeholder="${esc(f[2])}" /></div>`).join("")}
        <div class="flex wrap mt-2">
          <button class="btn btn-primary" id="rp-random" type="button">🎲 Randomize persona</button>
          <button class="btn" id="rp-copy" type="button">📋 Copy brief</button>
          <button class="btn" id="rp-print" type="button">🖨 Print card</button>
          <button class="btn btn-ghost" id="rp-clear" type="button">Clear</button>
        </div>
        <p class="tiny muted" style="margin-top:8px">Hand the printed card to a partner — they play the role from the card, including the hidden pain you never say out loud. That's the whole point: the hidden pain is only revealed by good discovery.</p>
      </div>
      <div class="portfolio-sheet rp-sheet">
        <div class="card">
          <div style="border-bottom:2px solid var(--border);padding-bottom:10px;margin-bottom:10px">
            <strong>ROLEPLAY BRIEF — practice card</strong>
            <div class="tiny muted">Partner reads everything. Player sees only the personality + opener.</div>
          </div>
          <p class="small" style="margin:0 0 4px"><strong>Offer:</strong> <span data-rp-out="rp-offer">${esc(vals["rp-offer"] || "—")}</span></p>
          <p class="small" style="margin:0 0 4px"><strong>Price:</strong> <span data-rp-out="rp-price">${esc(vals["rp-price"] || "—")}</span></p>
          <p class="small" style="margin:0 0 4px"><strong>You are:</strong> <span data-rp-out="rp-role">${esc(vals["rp-role"] || "—")}</span></p>
          <p class="small" style="margin:0 0 4px"><strong>Your personality:</strong> <span data-rp-out="rp-persona">${esc(vals["rp-persona"] || "—")}</span></p>
          <p class="small" style="margin:0 0 4px"><strong>Your goal:</strong> <span data-rp-out="rp-goal">${esc(vals["rp-goal"] || "—")}</span></p>
          <p class="small" style="margin:6px 0"><strong>Hidden pain (never state it — resist good discovery):</strong> <span data-rp-out="rp-pain">${esc(vals["rp-pain"] || "—")}</span></p>
          <p class="small" style="margin:6px 0"><strong>Your opener:</strong> “<span data-rp-out="rp-opener">${esc(vals["rp-opener"] || "—")}</span>”</p>
          <p class="tiny" style="margin:6px 0 0"><strong>Partner notes:</strong> <span data-rp-out="rp-notes">${esc(vals["rp-notes"] || "—")}</span></p>
        </div>
      </div>
    </div>`;
  }
  function viewReplab() {
    const reps = store.replab();
    const avgR = reps.length ? (reps.reduce((a, r) => a + r.rating, 0) / reps.length).toFixed(1) : "—";
    const dueAll = srsDueIn("obj").length + srsDueIn("conv").length;
    const tabs = [["reps", "Free-response reps"], ["cards", "Flashcards (" + dueAll + " due)"], ["arcade", "Drill arcade"], ["briefs", "Roleplay briefs"]];
    let body = "";
    if (replabTab === "reps") body = replabRepsPanel(reps, avgR);
    else if (replabTab === "cards") body = replabCardsPanel();
    else if (replabTab === "arcade") body = arcadePanel();
    else body = replabBriefsPanel();

    return `
    <div class="section-head">
      <div><h2>Rep Lab</h2><p>Produce your own words, drill with spaced repetition and arcade games, and generate briefs for a practice partner. Multiple choice tests recognition — typing tests mastery.</p></div>
      <span class="pill">${reps.length} rep${reps.length === 1 ? "" : "s"} logged</span>
    </div>
    <div class="tabs" role="tablist">
      ${tabs.map(t => `<button class="tab ${replabTab === t[0] ? "active" : ""}" data-rl-tab="${t[0]}">${t[1]}</button>`).join("")}
    </div>
    <div id="replab-body">${body}</div>`;
  }
  let rpState = {};
  function replabBriefState() {
    // prefer live DOM values so the preview updates; fall back to remembered state
    const ids = ["rp-offer", "rp-price", "rp-role", "rp-persona", "rp-goal", "rp-pain", "rp-opener", "rp-notes"];
    const out = {};
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) rpState[id] = el.value;
      out[id] = rpState[id] || "";
    });
    return out;
  }

  function bindReplab() {
    $$("[data-rl-tab]").forEach(b => b.addEventListener("click", () => { replabTab = b.dataset.rlTab; render(); }));
    if (replabTab === "arcade") bindArcade();
    $$("[data-rl-objection]").forEach(b => b.addEventListener("click", () => { replabReroll("objection"); render(); }));
    $$("[data-rl-turn]").forEach(b => b.addEventListener("click", () => { replabReroll("turn"); render(); }));
    $$("[data-rl-reveal]").forEach(b => b.addEventListener("click", () => { replabRevealed = true; render(); }));
    $$("[data-rl-skip]").forEach(b => b.addEventListener("click", () => { replabReroll(replabCur ? replabCur.kind : "objection"); render(); }));
    const logBtn = $("#replab-log");
    if (logBtn) logBtn.addEventListener("click", () => {
      const text = ($("#replab-text") || { value: "" }).value.trim();
      const rating = Number(($("#replab-rating") || { value: "" }).value);
      if (!text) { toast("Write (or dictate) your response before logging", "warn"); return; }
      if (!rating) { toast("Pick a self-rating first", "warn"); return; }
      const checks = [0, 1, 2, 3].map(i => { const c = $("#rub-" + i); return c ? c.checked : false; });
      const list = store.replab();
      list.push({
        id: uid("rep"), date: new Date().toISOString(),
        kind: replabCur ? replabCur.kind : "objection",
        ref: replabCur ? (replabCur.cardId || replabCur.scenId || "") : "",
        rating: clamp(1, 5, rating), checks, text: text.slice(0, 2000)
      });
      save(K.replab, list);
      toast("Rep logged · " + rating + "/5 — next one");
      replabReroll(replabCur ? replabCur.kind : "objection");
      render();
    });
    // flashcards
    $$("[data-fc-deck]").forEach(b => b.addEventListener("click", () => {
      srsDeck = b.dataset.fcDeck;
      const due = srsDueIn(srsDeck);
      replabCur = due.length ? { kind: "card", cardId: due[0].id } : null;
      replabRevealed = false;
      render();
    }));
    $$("[data-fc-show]").forEach(b => b.addEventListener("click", () => { replabRevealed = true; render(); }));
    $$("[data-fc-rate]").forEach(b => b.addEventListener("click", () => {
      const dueNow = srsDueIn(srsDeck);
      if (replabCur && replabCur.kind === "card") srsRate(replabCur.cardId, Number(b.dataset.fcRate));
      else if (dueNow[0]) srsRate(dueNow[0].id, Number(b.dataset.fcRate));
      replabRevealed = false;
      const due = srsDueIn(srsDeck);
      replabCur = due.length ? { kind: "card", cardId: due[0].id } : null;
      toast(b.dataset.fcRate === "0" ? "Back in the deck — due today" : "Scheduled forward");
      render();
    }));
    $$("[data-fc-early]").forEach(b => b.addEventListener("click", () => {
      const all = deckCards(srsDeck);
      if (!all.length) return;
      const c = all[Math.floor(Math.random() * all.length)];
      replabCur = { kind: "card", cardId: c.id };
      replabRevealed = false;
      render();
    }));
    // briefs
    const briefIds = ["rp-offer", "rp-price", "rp-role", "rp-persona", "rp-goal", "rp-pain", "rp-opener", "rp-notes"];
    briefIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => {
        rpState[id] = el.value;
        const out = document.querySelector('[data-rp-out="' + id + '"]');
        if (out) out.textContent = el.value || "—";
      });
    });
    const rnd = $("#rp-random");
    if (rnd) rnd.addEventListener("click", () => {
      const p = CC.rpPools || {};
      const pick = a => (a && a.length ? a[Math.floor(Math.random() * a.length)] : "");
      const map = { "rp-role": pick(p.roles), "rp-persona": pick(p.personalities), "rp-pain": pick(p.pains), "rp-opener": pick(p.openers) };
      Object.keys(map).forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = map[id]; rpState[id] = map[id]; }
        const out = document.querySelector('[data-rp-out="' + id + '"]');
        if (out) out.textContent = map[id] || "—";
      });
      toast("Persona randomized");
    });
    const cp = $("#rp-copy");
    if (cp) cp.addEventListener("click", () => {
      const s = replabBriefState();
      const txt = "ROLEPLAY BRIEF\nOffer: " + (s["rp-offer"] || "—") + "\nPrice: " + (s["rp-price"] || "—") +
        "\nYou are: " + (s["rp-role"] || "—") + "\nPersonality: " + (s["rp-persona"] || "—") +
        "\nGoal: " + (s["rp-goal"] || "—") + "\nHidden pain (resist good discovery): " + (s["rp-pain"] || "—") +
        "\nOpener: " + (s["rp-opener"] || "—") + "\nPartner notes: " + (s["rp-notes"] || "—");
      try { navigator.clipboard.writeText(txt); toast("Brief copied to clipboard"); }
      catch (e) { toast("Copy failed — select the card text manually", "warn"); }
    });
    const pr = $("#rp-print");
    if (pr) pr.addEventListener("click", () => window.print());
    const cl = $("#rp-clear");
    if (cl) cl.addEventListener("click", () => {
      briefIds.forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; rpState[id] = ""; });
      render();
    });
  }

  /* ---------------- run replay ---------------- */
  function viewRunReview(id) {
    const run = store.runs().find(r => r.id === id);
    if (!run) {
      return `<div class="empty"><strong>Run not found</strong>It may have been removed or reset. <button class="btn btn-sm mt-2" data-go="simulator">← Scenarios</button></div>`;
    }
    const sc = CC.scenarios.find(s => s.id === run.scenarioId);
    const choices = run.choices || [];
    const transcript = choices.length ? choices.map(c => {
      const ctx = (CC.turns[run.scenarioId] || [])[c.turn];
      return `
      <div class="card mb-2">
        <div class="flex center wrap mb-1">
          <span class="badge blue">Turn ${c.turn + 1}</span>
          <span class="badge ${c.type === "Diagnostic Question" ? "accent" : c.type === "Empathetic Reframe" ? "" : c.type === "Premature Pitch" ? "amber" : "red"}">${esc(c.type || "—")}</span>
          <span class="tiny muted">Δ ${c.s.d >= 0 ? "+" : ""}${c.s.d} d / ${c.s.t >= 0 ? "+" : ""}${c.s.t} t / ${c.s.o >= 0 ? "+" : ""}${c.s.o} o</span>
        </div>
        ${ctx ? `<p class="tiny muted" style="margin:0 0 6px">${esc(ctx.context)}</p>` : ""}
        <p class="small" style="margin:0 0 6px"><strong>You:</strong> “${esc(c.say)}”</p>
        <p class="tiny" style="margin:0 0 6px;color:var(--text-2)">${esc(c.fb)}</p>
        <p class="small muted" style="margin:0">Prospect: “${esc(c.reply)}”</p>
      </div>`;
    }).join("") : `<div class="empty"><strong>Transcript not captured</strong>This run predates replay capture — new runs store every choice automatically.</div>`;

    return `
    <div class="flex-between wrap mb-2">
      <div class="flex center wrap">
        <span class="badge accent">${esc(sc ? sc.name : run.scenarioId)} · replay</span>
        <span class="badge">Score ${run.score} (${run.grade})</span>
        <span class="tiny muted">${fmtDate(run.date)}</span>
      </div>
      <button class="btn btn-sm btn-ghost" data-go="simulator">← All scenarios</button>
    </div>
    ${transcript}
    <p class="tiny muted">Replay is the simulator's tape review: re-read your choices, note the two weakest moments, and drill them in Rep Lab.</p>`;
  }

  /* ---------------- quick jump ---------------- */
  let qjOpen = false, qjSel = 0, qjItems = [];
  function buildQJIndex() {
    const items = [
      { label: "Dashboard", sub: "Page", path: "dashboard" },
      { label: "Curriculum", sub: "Page · " + CC.modules.length + " modules", path: "curriculum" },
      { label: "Career Track", sub: "Page · " + CC.careerUnits.length + " units", path: "career" },
      { label: "Call Simulator", sub: "Page · " + CC.scenarios.length + " scenarios", path: "simulator" },
      { label: "Playbook", sub: "Page · questions, objections, scripts", path: "playbook" },
      { label: "Analytics & Drills", sub: "Page · scorecards, drills, log", path: "analytics" },
    { label: "Readiness Portfolio", sub: "Page · printable evidence for applications", path: "portfolio" },
    { label: "Rep Lab", sub: "Page · free-response reps, flashcards, arcade, briefs", path: "replab" },
    { label: "Drill Arcade", sub: "Rep Lab · 5 games + guided drill library", path: "replab/arcade" },
    { label: "Sample conversations", sub: "Playbook · " + (CC.conversations || []).length + " real-world dialogues + shadow drills", path: "playbook/conversations" }
    ];
    allLessons().forEach(l => items.push({ label: l.title, sub: "Module " + l.moduleN + " · " + l.moduleTitle, path: "curriculum/" + l.id }));
    allCareerLessons().forEach(l => items.push({ label: l.title, sub: "Career unit " + l.unitN + " · " + l.unitTitle, path: "career/" + l.id }));
    CC.scenarios.forEach(s => items.push({ label: s.name, sub: "Simulator · " + s.difficulty + " · " + (s.persona || ""), path: "simulator/" + s.id }));
    (CC.conversations || []).forEach(c => items.push({ label: c.title, sub: "Conversation · " + c.category, path: "playbook/conversations" }));
    return items;
  }
  function highlightQJ() {
    $$("#qj-list .qj-item").forEach((el, i) => {
      el.classList.toggle("active", i === qjSel);
      if (i === qjSel) el.scrollIntoView({ block: "nearest" });
    });
  }
  function renderQJList() {
    const q = ($("#qj-input").value || "").trim().toLowerCase();
    qjItems = buildQJIndex().filter(i => !q || i.label.toLowerCase().indexOf(q) >= 0 || i.sub.toLowerCase().indexOf(q) >= 0);
    qjSel = 0;
    $("#qj-list").innerHTML = qjItems.length ? qjItems.map((i, n) => `
      <button class="qj-item ${n === qjSel ? "active" : ""}" data-n="${n}" type="button">
        <span class="qj-label">${esc(i.label)}</span>
        <span class="qj-sub">${esc(i.sub)}</span>
      </button>`).join("") : `<div class="qj-empty">No matches — try a different word.</div>`;
  }
  function openQJ() {
    qjOpen = true;
    $("#qj-overlay").hidden = false;
    $("#qj-input").value = "";
    renderQJList();
    setTimeout(() => $("#qj-input").focus(), 0);
  }
  function closeQJ() {
    qjOpen = false;
    $("#qj-overlay").hidden = true;
  }
  function qjGo(n) {
    const it = qjItems[n];
    if (!it) return;
    closeQJ();
    navigate(it.path);
  }

  /* ---------------- data backup & recovery ---------------- */
  function exportAll() {
    const data = {
      app: "CloseCraft Academy",
      version: (window.CC && CC.version) || 2,
      exportedAt: new Date().toISOString(),
      progress: store.progress(),
      runs: store.runs(),
      scorecards: store.scorecards(),
      scripts: store.scripts(),
      objections: store.objections(),
      drills: store.drills(),
      sessions: store.sessions(),
      settings: store.settings(),
      audit: getAudit()
    };
    try {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "closecraft-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast("Backup exported — check your downloads");
    } catch (e) {
      toast("Export failed: " + (e && e.message ? e.message : "unknown error"), "warn");
    }
  }
  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result));
        if (!d || typeof d !== "object" || d.app !== "CloseCraft Academy") throw new Error("not a CloseCraft backup file");
        if (Array.isArray(d.runs)) save(K.runs, sanRuns(d.runs));
        if (Array.isArray(d.scorecards)) save(K.scorecards, sanScs(d.scorecards));
        if (Array.isArray(d.scripts)) save(K.scripts, sanScripts(d.scripts));
        if (Array.isArray(d.objections)) save(K.objections, sanObjs(d.objections));
        if (Array.isArray(d.drills)) save(K.drills, sanDrills(d.drills));
        if (Array.isArray(d.sessions)) save(K.sessions, sanSessions(d.sessions));
        if (d.progress && typeof d.progress === "object") save(K.progress, sanProgress(d.progress));
        if (d.settings && typeof d.settings === "object") save(K.settings, sanSettings(d.settings));
        const n = Array.isArray(d.runs) ? d.runs.length : 0;
        toast("Backup imported — " + n + " run" + (n === 1 ? "" : "s") + " restored");
        render();
      } catch (e) {
        toast("Import failed: " + (e && e.message ? e.message : "invalid file"), "warn");
      }
    };
    reader.onerror = () => toast("Could not read the file", "warn");
    reader.readAsText(file);
  }
  function resetAll() {
    if (!confirm("Reset EVERYTHING? All lessons, runs, scorecards, drills, sessions, and custom playbook data will be erased and demo data restored.")) return;
    if (!confirm("This cannot be undone. Export a backup first if you want to keep anything. Continue?")) return;
    Object.values(K).forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
    seedOnce();
    toast("All data reset to demo state", "warn");
    location.hash = "#/dashboard";
    render();
  }
  function errorCard(msg) {
    return `<div class="card" style="border-color:var(--red)">
      <span class="badge red">Something went wrong</span>
      <h2 style="font-size:18px">This view failed to render</h2>
      <p class="muted small">Your saved data is untouched. Try reloading; if the problem persists, reset app data below.</p>
      <p class="tiny muted" style="font-family:var(--mono)">${esc(String(msg || "unknown error")).slice(0, 200)}</p>
      <div class="flex mt-2">
        <button class="btn" data-go="dashboard">Back to dashboard</button>
        <button class="btn btn-danger" data-reset-all>Reset app data</button>
      </div>
    </div>`;
  }

  /* ---------------- metrics ---------------- */
  function allLessons() {
    return CC.modules.flatMap(m => m.lessons.map(l => Object.assign({ moduleId: m.id, moduleN: m.n, moduleTitle: m.title }, l)));
  }
  function lessonCount() { return allLessons().length; }
  function completedCount() { return Object.keys(store.progress().completed).length; }
  function allCareerLessons() {
    return CC.careerUnits.flatMap(u => u.lessons.map(l => Object.assign({ unitId: u.id, unitN: u.n, unitTitle: u.title }, l)));
  }
  function careerCount() { return allCareerLessons().length; }
  function curriculumDoneCount() {
    const ids = new Set(allLessons().map(l => l.id));
    const done = store.progress().completed;
    return Object.keys(done).filter(id => ids.has(id)).length;
  }
  function careerDoneCount() {
    const ids = new Set(allCareerLessons().map(l => l.id));
    const done = store.progress().completed;
    return Object.keys(done).filter(id => ids.has(id)).length;
  }

  function activityDaySet() {
    const set = new Set();
    const p = store.progress();
    Object.values(p.completed).forEach(ts => set.add(dayKey(new Date(ts))));
    store.runs().forEach(r => set.add(dayKey(new Date(r.date))));
    store.scorecards().forEach(r => set.add(dayKey(new Date(r.date))));
    store.sessions().forEach(r => set.add(dayKey(new Date(r.date))));
    store.drills().forEach(d => d.updated && set.add(dayKey(new Date(d.updated))));
    store.replab().forEach(r => set.add(dayKey(new Date(r.date))));
    const srs = store.srs();
    Object.values(srs).forEach(v => { if (v && v.seen) set.add(dayKey(new Date(v.seen))); });
    return set;
  }
  function practiceStreak() {
    const days = activityDaySet();
    let cursor = new Date();
    if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let n = 0;
    while (days.has(dayKey(cursor))) {
      n++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return n;
  }
  function avgSimScore() {
    const runs = store.runs();
    if (!runs.length) return null;
    return Math.round(runs.reduce((a, r) => a + r.score, 0) / runs.length);
  }
  function objectionsIsolated() {
    return store.runs().reduce((a, r) => a + (r.isolated || 0), 0) + store.scorecards().length * 2;
  }
  function nextLesson() {
    const done = store.progress().completed;
    for (const l of allLessons()) if (!done[l.id]) return { l, track: "curriculum" };
    for (const l of allCareerLessons()) if (!done[l.id]) return { l, track: "career" };
    return null;
  }
  function moduleProgress(m) {
    const done = store.progress().completed;
    return m.lessons.filter(l => done[l.id]).length;
  }

  /* ---------------- charts ---------------- */
  function scoreBarChart(runs) {
    const data = runs.slice(-10).map(r => ({ label: (CC.scenarios.find(s => s.id === r.scenarioId) || {}).name || "Run", value: r.score }));
    if (!data.length) return '<div class="empty"><strong>No simulator runs yet</strong>Complete a scenario and your score trend appears here.</div>';
    const W = 560, H = 190, padX = 34, padT = 18, padB = 34;
    const innerW = W - padX * 2, innerH = H - padT - padB;
    const bw = innerW / data.length;
    let bars = "";
    data.forEach((d, i) => {
      const bh = (d.value / 100) * innerH;
      const x = padX + i * bw + bw * 0.18;
      const y = padT + innerH - bh;
      const w = bw * 0.64;
      const color = d.value >= 75 ? "var(--accent)" : d.value >= 60 ? "var(--amber)" : "var(--red)";
      bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(bh, 2).toFixed(1)}" rx="4" fill="${color}" opacity="0.9"><title>${esc(d.label)}: ${d.value}</title></rect>`;
      bars += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="var(--muted)">${d.value}</text>`;
      bars += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="9" fill="var(--muted)">R${i + 1}</text>`;
    });
    const targetY = padT + innerH - (75 / 100) * innerH;
    const grid = [0, 25, 50, 75, 100].map(v => {
      const y = padT + innerH - (v / 100) * innerH;
      return `<line x1="${padX}" x2="${W - padX}" y1="${y}" y2="${y}" stroke="var(--grid-line)" stroke-width="1"/>
              <text x="${padX - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="var(--muted)">${v}</text>`;
    }).join("");
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Simulator score trend">
      ${grid}
      <line x1="${padX}" x2="${W - padX}" y1="${targetY}" y2="${targetY}" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="5 4"/>
      <text x="${W - padX}" y="${targetY - 5}" text-anchor="end" font-size="9" fill="var(--amber)">target 75</text>
      ${bars}
    </svg>
    <div class="chart-legend"><span><i style="background:var(--accent)"></i>75+ strong</span><span><i style="background:var(--amber)"></i>60–74 developing</span><span><i style="background:var(--red)"></i>&lt;60 needs work</span></div>`;
  }

  function dimsChart(runs) {
    if (!runs.length) return '<div class="empty">No data yet.</div>';
    const n = runs.length;
    const d = Math.round(runs.reduce((a, r) => a + (r.dims ? r.dims.d : 0), 0) / n);
    const t = Math.round(runs.reduce((a, r) => a + (r.dims ? r.dims.t : 0), 0) / n);
    const o = Math.round(runs.reduce((a, r) => a + (r.dims ? r.dims.o : 0), 0) / n);
    const rows = [
      ["Discovery Depth", d, "blue"],
      ["Tone & Control", t, ""],
      ["Objection Isolation", o, "amber"]
    ];
    return rows.map(([label, v, cls]) => `
      <div class="dim mb-2">
        <div class="dim-head"><span>${label}</span><b>${v}</b></div>
        <div class="progress ${cls}"><i style="width:${v}%"></i></div>
      </div>`).join("");
  }

  function moduleBars() {
    const core = CC.modules.map(m => {
      const done = moduleProgress(m);
      const pct = Math.round((done / m.lessons.length) * 100);
      return `<div class="dim mb-2">
        <div class="dim-head"><span>M${m.n} · ${esc(m.title)}</span><b>${done}/${m.lessons.length}</b></div>
        <div class="progress"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join("");
    const career = CC.careerUnits.map(u => {
      const done = unitProgress(u);
      const pct = Math.round((done / u.lessons.length) * 100);
      return `<div class="dim mb-2">
        <div class="dim-head"><span>C${u.n} · ${esc(u.title)}</span><b>${done}/${u.lessons.length}</b></div>
        <div class="progress"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join("");
    return core + career;
  }

  /* ---------------- router ---------------- */
  const titles = {
    dashboard: ["Dashboard", "Your training workspace"],
    curriculum: ["Curriculum", CC.modules.length + " modules · structured lessons"],
    career: ["Career Track", "Landing the job, the stack, adjacent roles"],
    simulator: ["Call Simulator", "Roleplay against realistic prospects"],
    playbook: ["Playbook", "Questions, objections, and scripts"],
    analytics: ["Analytics & Drills", "Track the reps that matter"],
    portfolio: ["Readiness Portfolio", "Printable training evidence for applications"],
    replab: ["Rep Lab", "Free-response reps, flashcards, drill arcade & briefs"],
    review: ["Call Review", "Replay a saved simulator run"]
  };

  function parseHash() {
    const raw = (location.hash || "#/dashboard").replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    return { view: parts[0] || "dashboard", param: parts[1] || null };
  }

  function navigate(path) {
    location.hash = "#/" + path;
  }

  let lastRenderedHash = null;
  function render() {
    const { view, param } = parseHash();
    const hashChanged = (location.hash || "#/dashboard") !== lastRenderedHash;
    lastRenderedHash = location.hash || "#/dashboard";
    const viewEl = $("#view");
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.route === view));
    const t = titles[view] || titles.dashboard;
    $("#page-title").textContent = t[0];
    $("#page-sub").textContent = t[1];
    $("#sidebar").classList.remove("open");
    $("#sidebar-scrim").hidden = true;

    let html = "";
    try {
      if (view === "dashboard") html = viewDashboard();
      else if (view === "curriculum") html = param ? viewLesson(param) : viewCurriculum();
      else if (view === "career") html = param ? viewCareerLesson(param) : viewCareer();
      else if (view === "simulator") html = param ? viewSimRun(param) : viewSimList();
    else if (view === "playbook") { if (hashChanged && param && ["questions", "objections", "scripts", "glossary", "conversations"].indexOf(param) >= 0) { playbookTab = param; if (param !== "conversations") convOpen = null; } html = viewPlaybook(); }
    else if (view === "analytics") html = viewAnalytics();
    else if (view === "portfolio") html = viewPortfolio();
    else if (view === "replab") { if (hashChanged && param && ["reps", "cards", "arcade", "briefs"].indexOf(param) >= 0) replabTab = param; html = viewReplab(); }
    else if (view === "review") html = viewRunReview(param);
      else html = viewDashboard();
    } catch (err) {
      console.error("Render error:", err);
      html = errorCard(err && err.message ? err.message : String(err));
    }

    viewEl.innerHTML = html;
    viewEl.classList.toggle("wide", view === "simulator" || view === "playbook");
    try { bindView(view, param); } catch (err) { console.error("Bind error:", err); toast("Part of this page failed to load controls", "warn"); }
    updateChrome();
    window.scrollTo(0, 0);
  }

  function updateChrome() {
    const streak = practiceStreak();
    $("#streak-days").textContent = streak;
    $("#top-streak").textContent = "🔥 " + streak + (streak === 1 ? " day" : " days");
    $("#nav-curriculum-count").textContent = curriculumDoneCount() + "/" + lessonCount();
    const nc = $("#nav-career-count");
    if (nc) nc.textContent = careerDoneCount() + "/" + careerCount();
  }

  /* ================= DASHBOARD ================= */
  function viewDashboard() {
    const done = completedCount();
    const total = lessonCount() + careerCount();
    const avg = avgSimScore();
    const iso = objectionsIsolated();
    const streak = practiceStreak();
    const next = nextLesson();
    const tip = CC.tips[new Date().getDate() % CC.tips.length];

    const activity = recentActivity();
    const p = store.progress();

    return `
    <section class="hero">
      <div>
        <span class="badge accent mb-1">Remote &amp; High-Ticket Closing</span>
        <h2>Welcome back to the desk.</h2>
        <p>${next ? "Pick up where you left off, or run a live objection drill. Everything saves locally — progress, notes, scorecards, and scripts." : "Curriculum complete — keep the streak alive with simulator reps and self-audits."}</p>
        <div class="flex wrap mt-2">
          ${next ? `<button class="btn btn-primary" data-go="${esc(next.track)}/${esc(next.id)}">Continue: ${esc(next.title)}</button>` : ""}
          <button class="btn" data-go="simulator">Run a mock call</button>
          <button class="btn btn-ghost" data-go="analytics">Log a drill</button>
          <button class="btn btn-ghost" data-start-audit>▶ Full audit</button>
        </div>
      </div>
      <div class="tip-card" style="max-width:340px">
        <strong>Field note.</strong> ${esc(tip)}
      </div>
    </section>
    ${auditBanner()}

    <div class="grid grid-4 mt-3">
      <div class="card kpi">
        <span class="kpi-label">Lessons completed</span>
        <span class="kpi-value">${done}<span style="font-size:16px;color:var(--muted)">/${total}</span></span>
        <div class="progress"><i style="width:${Math.round((done / total) * 100)}%"></i></div>
        <span class="kpi-sub">${total - done > 0 ? (total - done) + " lessons remaining · " : "All tracks complete ✓ · "}Career track ${careerDoneCount()}/${careerCount()}</span>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Avg. simulator score</span>
        <span class="kpi-value">${avg == null ? "—" : avg}</span>
        <span class="kpi-delta">${avg == null ? "Run your first scenario" : avg >= 75 ? "Above target (75)" : "Target is 75"}</span>
        <span class="kpi-sub">${store.runs().length} recorded call${store.runs().length === 1 ? "" : "s"}</span>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Objections isolated</span>
        <span class="kpi-value">${iso}</span>
        <span class="kpi-sub">Across sim runs &amp; self-audits</span>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Practice streak</span>
        <span class="kpi-value">${streak}<span style="font-size:16px;color:var(--muted)">d</span></span>
        <span class="kpi-delta">${streak > 0 ? "Keep it going" : "Log any activity today"}</span>
        <span class="kpi-sub">Lessons, runs, drills &amp; audits count</span>
      </div>
    </div>

    <div class="grid grid-2 mt-3" style="align-items:start">
      <div class="card">
        <div class="flex-between mb-2">
          <div><h3 style="margin:0;font-size:15px">Recent activity</h3></div>
          <button class="btn btn-sm btn-ghost" data-go="analytics">View all</button>
        </div>
        ${activity.length ? `<div class="activity-list">${activity.map(a => `
          <div class="activity-item">
            <span class="activity-dot" style="background:${a.color}"></span>
            <div class="grow">
              <div>${a.text}</div>
              <div class="when">${a.when}</div>
            </div>
          </div>`).join("")}</div>`
      : `<div class="empty"><strong>No activity yet</strong>Complete a lesson or run a scenario to start your feed.</div>`}
      </div>

      <div class="card">
        <div class="flex-between mb-2">
          <h3 style="margin:0;font-size:15px">Curriculum &amp; career progress</h3>
          <button class="btn btn-sm btn-ghost" data-go="curriculum">Open</button>
        </div>
        ${moduleBars()}
        <div class="mt-2 small muted">Quick notebook — saves as you type.</div>
        <textarea id="general-note" rows="3" placeholder="Ideas, phrases to steal, calls to review…">${esc(p.general || "")}</textarea>
      </div>
    </div>`;
  }

  function recentActivity() {
    const items = [];
    store.progress().completed && Object.entries(store.progress().completed).forEach(([id, ts]) => {
      const l = allLessons().find(x => x.id === id) || allCareerLessons().find(x => x.id === id);
      if (l) items.push({ ts, color: "var(--accent)", text: "Completed lesson · <strong>" + esc(l.title) + "</strong>", when: fmtWhen(ts) });
    });
    store.runs().forEach(r => items.push({
      ts: r.date, color: "var(--amber)",
      text: "Simulator run · <strong>" + esc(r.scenarioName || r.scenarioId) + "</strong> — score " + r.score + " (" + (r.grade || gradeFor(r.score)) + ")",
      when: fmtWhen(r.date)
    }));
    store.scorecards().forEach(r => items.push({
      ts: r.date, color: "var(--blue)",
      text: "Self-audit scorecard — grade <strong>" + esc(r.grade) + "</strong> (" + r.avg.toFixed(1) + "/10)",
      when: fmtWhen(r.date)
    }));
    store.sessions().forEach(r => items.push({
      ts: r.date, color: "#a78bfa",
      text: "Logged practice · <strong>" + esc(r.type) + "</strong> — " + r.minutes + " min (" + esc(r.focus) + ")",
      when: fmtWhen(r.date)
    }));
    store.drills().filter(d => d.updated).forEach(d => items.push({
      ts: d.updated, color: "var(--red)",
      text: "Drill update · <strong>" + esc(d.name) + "</strong> — " + d.reps + "/" + d.target + " reps",
      when: fmtWhen(d.updated)
    }));
    items.sort((a, b) => new Date(b.ts) - new Date(a.ts));
    return items.slice(0, 7);
  }

  /* ================= CURRICULUM ================= */
  function viewCurriculum() {
    const done = store.progress().completed;
    return `
    <div class="section-head">
      <div><h2>Course curriculum</h2><p>${CC.modules.length} modules from landscape to expert-level mechanics. Check off lessons as you complete them.</p></div>
      <span class="pill">${curriculumDoneCount()}/${lessonCount()} complete</span>
    </div>
    <div class="grid grid-2">
      ${CC.modules.map(m => {
        const c = moduleProgress(m);
        const pct = Math.round((c / m.lessons.length) * 100);
        return `
        <div class="card module-card">
          <div class="module-head">
            <div class="module-num">${m.n}</div>
            <div class="grow">
              <h3>${esc(m.title)}</h3>
              <p>${esc(m.desc)}</p>
            </div>
          </div>
          <div class="flex-between tiny muted">
            <span>${c}/${m.lessons.length} lessons</span><span>${pct}%</span>
          </div>
          <div class="progress"><i style="width:${pct}%"></i></div>
          <div class="lesson-list">
            ${m.lessons.map(l => `
              <button class="lesson-row ${done[l.id] ? "done" : ""}" data-lesson="${esc(l.id)}">
                <span class="lesson-check" data-check="${esc(l.id)}" role="checkbox" aria-checked="${done[l.id] ? "true" : "false"}" tabindex="0">✓</span>
                <span class="grow">
                  <span class="strong">${esc(l.title)}</span>
                  <span class="tiny muted" style="display:block">${l.minutes} min read</span>
                </span>
                <span class="lesson-meta">Open →</span>
              </button>`).join("")}
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  /* ================= CAREER TRACK ================= */
  function unitProgress(u) {
    const done = store.progress().completed;
    return u.lessons.filter(l => done[l.id]).length;
  }

  function viewCareer() {
    const done = store.progress().completed;
    return `
    <div class="section-head">
      <div><h2>Career track</h2><p>The business side of closing: landing remote roles, running your stack, and where the skill takes you next.</p></div>
      <span class="pill">${careerDoneCount()}/${careerCount()} complete</span>
    </div>
    <div class="grid grid-2">
      ${CC.careerUnits.map(u => {
        const c = unitProgress(u);
        const pct = Math.round((c / u.lessons.length) * 100);
        return `
        <div class="card module-card">
          <div class="module-head">
            <div class="module-num">${u.n}</div>
            <div class="grow">
              <h3>${esc(u.title)}</h3>
              <p>${esc(u.desc)}</p>
            </div>
          </div>
          <div class="flex-between tiny muted">
            <span>${c}/${u.lessons.length} lessons</span><span>${pct}%</span>
          </div>
          <div class="progress"><i style="width:${pct}%"></i></div>
          <div class="lesson-list">
            ${u.lessons.map(l => `
              <button class="lesson-row ${done[l.id] ? "done" : ""}" data-lesson="${esc(l.id)}">
                <span class="lesson-check" data-check="${esc(l.id)}" role="checkbox" aria-checked="${done[l.id] ? "true" : "false"}" tabindex="0">✓</span>
                <span class="grow">
                  <span class="strong">${esc(l.title)}</span>
                  <span class="tiny muted" style="display:block">${l.minutes} min read</span>
                </span>
                <span class="lesson-meta">Open →</span>
              </button>`).join("")}
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  function viewLesson(id) { return lessonDetailView(allLessons(), id, "curriculum"); }
  function viewCareerLesson(id) { return lessonDetailView(allCareerLessons(), id, "career"); }

  function lessonDetailView(lessons, id, track) {
    const idx = lessons.findIndex(l => l.id === id);
    if (idx < 0) return track === "career" ? viewCareer() : viewCurriculum();
    const l = lessons[idx];
    const done = store.progress().completed;
    const notes = store.progress().notes || {};
    const prev = lessons[idx - 1], nextL = lessons[idx + 1];
    const isCareer = track === "career";
    const trackBadge = isCareer
      ? `<span class="badge accent">Unit ${l.unitN}</span><span class="badge">${esc(l.unitTitle)}</span>`
      : `<span class="badge accent">Module ${l.moduleN}</span><span class="badge">${esc(l.moduleTitle)}</span>`;

    return `
    <div class="flex-between wrap mb-2">
      <div class="flex center wrap">
        ${trackBadge}
        <span class="tiny muted">${l.minutes} min</span>
      </div>
      <button class="btn btn-sm btn-ghost" data-go="${esc(track)}">← ${isCareer ? "Career track" : "All modules"}</button>
    </div>

    <div class="card">
      <h2 style="font-size:24px">${esc(l.title)}</h2>
      <p class="muted" style="max-width:70ch">${esc(l.intro)}</p>

      <div class="prose mt-2">
        ${l.sections.map(s => `
          <h3>${esc(s.h)}</h3>
          ${s.p.map(p => `<p>${p}</p>`).join("")}
          ${s.quote ? `<blockquote>${esc(s.quote)}</blockquote>` : ""}
        `).join("")}
      </div>

      <div class="grid grid-2 mt-3">
        <div class="card tight" style="background:var(--panel-2)">
          <h4 style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin-bottom:10px">Key takeaways</h4>
          <ul class="takeaways">${l.takeaways.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        <div class="compare">
          <div class="compare-col good">
            <h4>${isCareer ? "✓ What experienced operators do" : "✓ What top closers do"}</h4>
            <ul>${l.top.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="compare-col bad">
            <h4>✕ Rookie mistakes</h4>
            <ul>${l.rookie.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
        </div>
      </div>

      <div class="mt-3">
        <div class="flex-between mb-1">
          <label class="strong small" for="lesson-note">Your notes</label>
          <span class="tiny muted" id="note-status">Auto-saves locally</span>
        </div>
        <textarea id="lesson-note" data-lesson-note="${esc(l.id)}" rows="4" placeholder="Phrases to try, questions to add, things to re-watch…">${esc(notes[l.id] || "")}</textarea>
      </div>

      <div class="flex-between wrap mt-3">
        <button class="btn ${done[l.id] ? "" : "btn-primary"}" id="toggle-complete" data-id="${esc(l.id)}">
          ${done[l.id] ? "✓ Completed — mark incomplete" : "Mark lesson complete"}
        </button>
        <div class="flex">
          ${prev ? `<button class="btn btn-sm" data-go="${esc(track)}/${esc(prev.id)}">← ${esc(prev.title)}</button>` : ""}
          ${nextL ? `<button class="btn btn-sm btn-primary" data-go="${esc(track)}/${esc(nextL.id)}">${esc(nextL.title)} →</button>` : ""}
        </div>
      </div>
    </div>`;
  }

  /* ================= SIMULATOR ================= */
  function simDimsReadiness(dims) {
    return Math.round((dims.d + dims.t + dims.o) / 3);
  }
  function simProb(readiness) {
    return clamp(5, 95, Math.round(readiness * 1.3 - 24));
  }

  function viewSimList() {
    const runs = store.runs();
    return `
    ${auditBanner()}
    <div class="section-head">
      <div><h2>Objection &amp; call simulator</h2><p>Branching roleplay with scored feedback. Keys 1–4 pick a response. Every run saves to your analytics.</p></div>
      <span class="pill">${runs.length} run${runs.length === 1 ? "" : "s"}</span>
    </div>
    <div class="grid grid-auto">
      ${CC.scenarios.map(s => {
        const best = runs.filter(r => r.scenarioId === s.id).reduce((a, r) => Math.max(a, r.score), 0);
        const attempts = runs.filter(r => r.scenarioId === s.id).length;
        return `
        <div class="card hoverable scenario-card">
          <div class="flex-between">
            <span class="badge ${s.difficulty === "Advanced" ? "amber" : "blue"}">${esc(s.difficulty)}</span>
            ${best ? `<span class="badge accent">Best ${best}</span>` : `<span class="badge">Not run</span>`}
          </div>
          <h3 style="margin:4px 0 0;font-size:16px">${esc(s.name)}</h3>
          <p class="brief-line">${esc(s.brief.goal)}</p>
          <div class="tags">${s.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          <div class="tiny muted">${esc(s.persona)}</div>
          <div class="flex-between mt-1">
            <span class="tiny muted">${attempts} attempt${attempts === 1 ? "" : "s"}</span>
            <button class="btn btn-sm btn-primary" data-go="simulator/${esc(s.id)}">Start call →</button>
          </div>
        </div>`;
      }).join("")}
    </div>

    <div class="section-head mt-3" id="run-history">
      <div><h2>Run history &amp; replay</h2><p>Every completed run stores your exact choices — replay them like tape review and drill the weak moments in Rep Lab.</p></div>
    </div>
    ${runs.length ? `
    <div class="table-wrap">
      <table class="data">
        <thead><tr><th>Date</th><th>Scenario</th><th>Score</th><th>Isolated</th><th>Replay</th></tr></thead>
        <tbody>
          ${runs.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 12).map(r => `
            <tr>
              <td>${fmtDate(r.date)}</td>
              <td>${esc(r.scenarioName || r.scenarioId)}</td>
              <td><strong>${r.score}</strong> <span class="grade-pill ${esc(r.grade || gradeFor(r.score))}">${esc(r.grade || gradeFor(r.score))}</span></td>
              <td>${r.isolated || 0}</td>
              <td><button class="btn btn-sm btn-ghost" data-go="review/${esc(r.id)}">▶ Review</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>` : `<div class="empty"><strong>No runs yet</strong>Complete a scenario and it appears here for replay.</div>`}`;
  }

  function getActiveSim() { return store.sim(); }
  function setActiveSim(state) {
    if (state) save(K.sim, state);
    else localStorage.removeItem(K.sim);
  }

  function viewSimRun(id) {
    const sc = CC.scenarios.find(s => s.id === id);
    if (!sc) return viewSimList();
    const sim = getActiveSim();
    const active = sim && sim.scenarioId === id ? sim : null;

    if (!active || active.phase === "brief") return simBriefView(sc);
    if (active.phase === "done") return simResultView(sc, active);
    return simLiveView(sc, active);
  }

  function simBriefView(sc) {
    const saved = getActiveSim();
    const canResume = saved && saved.scenarioId === sc.id && saved.phase === "live";
    return `
    <div class="flex-between wrap mb-2">
      <button class="btn btn-sm btn-ghost" data-go="simulator">← All scenarios</button>
      <span class="badge ${sc.difficulty === "Advanced" ? "amber" : "blue"}">${esc(sc.difficulty)}</span>
    </div>
    <div class="grid" style="grid-template-columns:1fr 320px;align-items:start">
      <div class="card">
        <h2 style="font-size:22px">${esc(sc.name)}</h2>
        <p class="muted">${canResume ? "You have an active call in progress for this scenario." : "Review the prospect brief, then begin the call. 5 turns · 4 response choices each."}</p>

        <div class="brief-grid mt-2">
          <div class="brief-item"><div class="k">Offer</div><div class="v">${esc(sc.brief.offer)}</div></div>
          <div class="brief-item"><div class="k">Price</div><div class="v">${esc(sc.brief.price)}</div></div>
          <div class="brief-item"><div class="k">Stated goal</div><div class="v">${esc(sc.brief.goal)}</div></div>
          <div class="brief-item"><div class="k">Personality</div><div class="v">${esc(sc.persona)}</div></div>
        </div>
        <div class="brief-item mt-2" style="border-color:color-mix(in srgb, var(--amber) 40%, var(--border));background:var(--amber-soft)">
          <div class="k" style="color:var(--amber)">Hidden pain / objection</div>
          <div class="v">${esc(sc.brief.hidden)}</div>
        </div>

        <div class="card tight mt-2" style="background:var(--panel-2)">
          <div class="k tiny muted mb-1" style="text-transform:uppercase;letter-spacing:.08em">Prospect opens</div>
          <p class="mb-0" style="color:var(--text-2)">“${esc(sc.brief.opener)}”</p>
        </div>

        <div class="flex wrap mt-3">
          <button class="btn btn-primary btn-lg" id="begin-call" data-sc="${esc(sc.id)}">${canResume ? "Resume call" : "Begin call"}</button>
          ${canResume ? `<button class="btn btn-ghost" id="abandon-call">Abandon attempt</button>` : ""}
        </div>
        <p class="tiny muted mt-2">Scoring: Discovery Depth · Tone &amp; Control · Objection Isolation → live Call Readiness Score and Estimated Close Probability.</p>
      </div>

      <div class="card" style="background:var(--panel-2)">
        <h3 style="font-size:14px">How your responses are judged</h3>
        <ul class="takeaways" style="margin-top:10px">
          <li><strong>Diagnostic Question</strong> — digs one layer deeper. Usually strongest in discovery.</li>
          <li><strong>Empathetic Reframe</strong> — validates and reframes. Strong at objection moments.</li>
          <li><strong>Premature Pitch</strong> — presents before diagnosis. Costs discovery depth.</li>
          <li><strong>Defensive Pushback</strong> — argues or pressures. Costs tone fast.</li>
        </ul>
        <p class="tiny muted mt-2 mb-0">There is no perfect script — context decides. A reframe at the wrong moment still scores mid.</p>
      </div>
    </div>`;
  }

  function simLiveView(sc, sim) {
    const turnList = CC.turns[sc.id];
    const turn = turnList[sim.turn];
    const readiness = simDimsReadiness(sim.dims);
    const prob = simProb(readiness);

    const transcript = [
      `<div class="msg prospect"><span class="avatar">P</span><div class="bubble">“${esc(sc.brief.opener)}”</div></div>`
    ];
    sim.log.forEach((entry, i) => {
      transcript.push(`<div class="msg you"><span class="avatar">You</span><div class="bubble">“${esc(entry.say)}”</div></div>`);
      const sum = entry.s.d + entry.s.t + entry.s.o;
      const cls = sum >= 18 ? "good" : sum >= 0 ? "mid" : "bad";
      const d = (v, label) => v === 0 ? `<span class="delta-flat">${label} 0</span>`
        : v > 0 ? `<span class="delta-up">${label} +${v}</span>`
          : `<span class="delta-down">${label} ${v}</span>`;
      transcript.push(`<div class="feedback ${cls}">${esc(entry.fb)}<div class="fb-deltas">${d(entry.s.d, "Discovery")}${d(entry.s.t, "Tone")}${d(entry.s.o, "Isolation")}</div></div>`);
      transcript.push(`<div class="msg prospect"><span class="avatar">P</span><div class="bubble">“${esc(entry.reply)}”</div></div>`);
    });

    const meter = turnList.map((_, i) => `<i class="${i < sim.turn ? "done" : i === sim.turn ? "now" : ""}"></i>`).join("");

    return `
    <div class="flex-between wrap mb-2">
      <button class="btn btn-sm btn-ghost" data-go="simulator">← Scenarios</button>
      <div class="flex center wrap">
        <span class="badge accent">${esc(sc.name)}</span>
        <span class="tiny muted">Turn ${sim.turn + 1} of ${turnList.length}</span>
      </div>
    </div>

    <div class="sim-top">
      <div class="card">
        <div class="transcript mb-2">${transcript.join("")}</div>

        <div class="turn-meter mb-2">${meter}</div>
        <div class="flex-between mb-1">
          <span class="badge blue">${esc(turn.choices[0] ? "" : "")}${esc(turnContextLabel(turn))}</span>
          <span class="tiny muted">Press 1–4 to respond</span>
        </div>
        <p class="small muted" style="margin-bottom:10px">${esc(turn.context)}</p>
        <div class="choices" id="choices">
          ${turn.choices.map((c, i) => `
            <button class="choice" data-choice="${i}">
              <span class="c-key">${i + 1}</span>
              <span class="c-type">${esc(c.type)}</span>
              <span class="c-text">“${esc(c.say)}”</span>
            </button>`).join("")}
        </div>
      </div>

      <div class="score-panel">
        <div class="card">
          <div class="kpi-label">Call Readiness Score</div>
          <div class="readiness-num">${readiness}<small>/100</small></div>
          <div class="progress mt-1"><i style="width:${readiness}%"></i></div>
          <div class="dim mt-2">
            <div class="dim-head"><span>Discovery Depth</span><b>${sim.dims.d}</b></div>
            <div class="progress blue"><i style="width:${sim.dims.d}%"></i></div>
          </div>
          <div class="dim mt-1">
            <div class="dim-head"><span>Tone &amp; Control</span><b>${sim.dims.t}</b></div>
            <div class="progress"><i style="width:${sim.dims.t}%"></i></div>
          </div>
          <div class="dim mt-1">
            <div class="dim-head"><span>Objection Isolation</span><b>${sim.dims.o}</b></div>
            <div class="progress amber"><i style="width:${sim.dims.o}%"></i></div>
          </div>
        </div>
        <div class="card">
          <div class="kpi-label">Estimated close probability</div>
          <div class="prob-ring mt-1">
            <div class="prob-num" style="color:${prob >= 70 ? "var(--accent)" : prob >= 45 ? "var(--amber)" : "var(--red)"}">${prob}%</div>
            <div class="grow">
              <div class="progress ${prob >= 70 ? "" : "amber"}"><i style="width:${prob}%"></i></div>
              <div class="tiny muted mt-1">Modeled from your live readiness — not a guarantee.</div>
            </div>
          </div>
        </div>
        <div class="card tight">
          <div class="tiny muted">Prospect brief</div>
          <div class="small mt-1"><strong>${esc(sc.brief.price)}</strong></div>
          <div class="small muted">${esc(sc.brief.hidden)}</div>
        </div>
      </div>
    </div>`;
  }

  function turnContextLabel(turn) {
    const c = turn.context.toLowerCase();
    if (c.startsWith("opening")) return "Opening";
    if (c.includes("objection") || c.includes("stall")) return "Objection moment";
    if (c.includes("final")) return "Close";
    if (c.includes("quantify")) return "Quantify";
    return "Discovery";
  }

  function simResultView(sc, sim) {
    const readiness = simDimsReadiness(sim.dims);
    const prob = simProb(readiness);
    const grade = gradeFor(readiness);
    const isolated = sim.log.filter(e => e.s.o >= 8).length;
    const avgD = (sim.log.reduce((a, e) => a + e.s.d, 0) / sim.log.length).toFixed(1);
    const avgT = (sim.log.reduce((a, e) => a + e.s.t, 0) / sim.log.length).toFixed(1);
    const avgO = (sim.log.reduce((a, e) => a + e.s.o, 0) / sim.log.length).toFixed(1);

    const verdict = readiness >= 75
      ? "Strong call. You diagnosed first, isolated objections, and asked for the decision cleanly."
      : readiness >= 60
        ? "Solid foundation. Tighten isolation questions and watch for premature pitching under time pressure."
        : "Needs reps. Lead with diagnostic questions, validate before reframing, and never pitch before the cost of inaction is clear.";

    return `
    ${auditBanner()}
    <div class="flex-between wrap mb-2">
      <button class="btn btn-sm btn-ghost" data-go="simulator">← Scenarios</button>
      <span class="badge accent">${esc(sc.name)} · call complete</span>
    </div>

    <div class="card">
      <div class="result-score">
        <div class="grade-stamp ${grade.toLowerCase()}">${grade}</div>
        <div>
          <div class="kpi-label">Final readiness score</div>
          <div class="big">${readiness}<span style="font-size:20px;color:var(--muted)">/100</span></div>
        </div>
        <div>
          <div class="kpi-label">Estimated close probability</div>
          <div class="big" style="color:${prob >= 70 ? "var(--accent)" : prob >= 45 ? "var(--amber)" : "var(--red)"}">${prob}%</div>
        </div>
        <div class="grow" style="min-width:220px">
          <p class="small muted mb-1">${esc(verdict)}</p>
          <div class="flex wrap">
            <span class="chip">Discovery avg +${avgD}</span>
            <span class="chip">Tone avg +${avgT}</span>
            <span class="chip">Isolation avg +${avgO}</span>
            <span class="chip">Objections isolated: ${isolated}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-3 mt-3">
        <div class="dim">
          <div class="dim-head"><span>Discovery Depth</span><b>${sim.dims.d}</b></div>
          <div class="progress blue"><i style="width:${sim.dims.d}%"></i></div>
        </div>
        <div class="dim">
          <div class="dim-head"><span>Tone &amp; Control</span><b>${sim.dims.t}</b></div>
          <div class="progress"><i style="width:${sim.dims.t}%"></i></div>
        </div>
        <div class="dim">
          <div class="dim-head"><span>Objection Isolation</span><b>${sim.dims.o}</b></div>
          <div class="progress amber"><i style="width:${sim.dims.o}%"></i></div>
        </div>
      </div>

      <div class="section-head"><div><h2>Turn-by-turn</h2><p>What you said and how it scored.</p></div></div>
      <div class="transcript">
        ${sim.log.map(entry => {
        const sum = entry.s.d + entry.s.t + entry.s.o;
        const cls = sum >= 18 ? "good" : sum >= 0 ? "mid" : "bad";
        return `
          <div class="msg you"><span class="avatar">You</span><div class="bubble">“${esc(entry.say)}”</div></div>
          <div class="feedback ${cls}">${esc(entry.fb)}<div class="fb-deltas">
            <span class="${entry.s.d >= 0 ? "delta-up" : "delta-down"}">Discovery ${entry.s.d >= 0 ? "+" : ""}${entry.s.d}</span>
            <span class="${entry.s.t >= 0 ? "delta-up" : "delta-down"}">Tone ${entry.s.t >= 0 ? "+" : ""}${entry.s.t}</span>
            <span class="${entry.s.o >= 0 ? "delta-up" : "delta-down"}">Isolation ${entry.s.o >= 0 ? "+" : ""}${entry.s.o}</span>
          </div></div>
          <div class="msg prospect"><span class="avatar">P</span><div class="bubble">“${esc(entry.reply)}”</div></div>`;
      }).join("")}
      </div>

      <div class="flex wrap mt-3">
        <button class="btn btn-primary" id="run-again" data-sc="${esc(sc.id)}">Run this scenario again</button>
        <button class="btn" data-go="simulator">Try another prospect</button>
        <button class="btn btn-ghost" data-go="analytics">Open analytics</button>
      </div>
      ${sim.saved ? `<p class="tiny muted mt-2">✓ Saved to your performance history.</p>` : `<p class="tiny muted mt-2" id="save-hint">Saving…</p>`}
    </div>`;
  }

  function beginCall(scId) {
    const sc = CC.scenarios.find(s => s.id === scId);
    if (!sc) return;
    setActiveSim({
      scenarioId: scId,
      phase: "live",
      turn: 0,
      dims: { d: 50, t: 50, o: 50 },
      log: [],
      saved: false,
      startedAt: Date.now()
    });
    render();
  }

  function pickChoice(idx) {
    const sim = getActiveSim();
    if (!sim || sim.phase !== "live") return;
    const turnList = CC.turns[sim.scenarioId];
    const turn = turnList[sim.turn];
    const choice = turn.choices[idx];
    if (!choice) return;

    sim.log.push({
      turn: sim.turn,
      idx,
      type: choice.type,
      say: choice.say,
      fb: choice.fb,
      s: choice.s,
      reply: choice.reply
    });
    sim.dims.d = clamp(0, 100, sim.dims.d + choice.s.d);
    sim.dims.t = clamp(0, 100, sim.dims.t + choice.s.t);
    sim.dims.o = clamp(0, 100, sim.dims.o + choice.s.o);

    if (sim.turn + 1 >= turnList.length) {
      sim.phase = "done";
      saveRunFromSim(sim);
      sim.saved = true;
    } else {
      sim.turn += 1;
    }
    setActiveSim(sim);
    render();
  }

  function saveRunFromSim(sim) {
    const sc = CC.scenarios.find(s => s.id === sim.scenarioId);
    const readiness = simDimsReadiness(sim.dims);
    const runs = store.runs();
    runs.push({
      id: uid("run"),
      scenarioId: sim.scenarioId,
      scenarioName: sc ? sc.name : sim.scenarioId,
      date: new Date().toISOString(),
      score: readiness,
      dims: Object.assign({}, sim.dims),
      prob: simProb(readiness),
      isolated: sim.log.filter(e => e.s.o >= 8).length,
      turns: sim.log.length,
      grade: gradeFor(readiness),
      choices: sim.log.map(e => ({ turn: e.turn, idx: e.idx, type: e.type || "", say: e.say, fb: e.fb, s: Object.assign({}, e.s), reply: e.reply }))
    });
    save(K.runs, runs);
    const au = getAudit();
    if (au && au.stage === "sim") { au.runId = runs[runs.length - 1].id; au.stage = "scorecard"; setAudit(au); }
    toast("Run saved · readiness " + readiness + " (" + gradeFor(readiness) + ")");
  }

  /* ================= PLAYBOOK ================= */
  let playbookTab = "questions";
  let glossarySearch = "";
  let convCat = "All", convSearch = "", convOpen = null; // conversations tab state
  let shadow = null; // { cvId, idx } shadow-drill stepper
  let questionStage = "All";
  let questionSearch = "";
  let scriptSelected = null;
  let scriptSearch = "";
  let objectionSearch = "";
  let scriptVarsState = {};
  let objectionEditingId = null;
  let objFormOpen = false;

  function viewPlaybook() {
    return `
    <div class="tabs" role="tablist">
      <button class="tab ${playbookTab === "questions" ? "active" : ""}" data-tab="questions">Discovery questions</button>
      <button class="tab ${playbookTab === "objections" ? "active" : ""}" data-tab="objections">Objection cards (V→I→R→C)</button>
      <button class="tab ${playbookTab === "scripts" ? "active" : ""}" data-tab="scripts">Script builder</button>
      <button class="tab ${playbookTab === "glossary" ? "active" : ""}" data-tab="glossary">Glossary</button>
      <button class="tab ${playbookTab === "conversations" ? "active" : ""}" data-tab="conversations">Sample conversations (${(CC.conversations || []).length})</button>
    </div>
    <div id="playbook-body">${playbookTab === "questions" ? questionsPanel() : playbookTab === "objections" ? objectionsPanel() : playbookTab === "glossary" ? glossaryPanel() : playbookTab === "conversations" ? conversationsPanel() : scriptsPanel()}</div>`;
  }

  function convLines(cv) {
    // Normalize both conversation shapes to {w,t,note} lines.
    // Old shape: { lines:[{w,t,note}] }. New shape: { transcript:[{speaker,text}] }.
    if (cv.transcript) {
      return cv.transcript.map(ln => {
        const w = ln.speaker === "rep" ? "c" : "p";
        return { w: w, t: ln.text, note: ln.speakerNote || "" };
      });
    }
    return cv.lines || [];
  }
  function convMeta(cv) {
    // Normalize meta for cards/search/copy across both shapes.
    if (cv.transcript) {
      return {
        channel: (cv.role || "Remote call") + " · " + (cv.tone || ""),
        offer: (cv.role ? cv.role + " role" : ""),
        take: cv.analysis || "",
        do: cv.do || [],
        dont: cv.dont || [],
        drill: cv.drill || []
      };
    }
    return {
      channel: cv.channel || "",
      offer: cv.offer || "",
      take: cv.take || "",
      do: [],
      dont: [],
      drill: []
    };
  }
  function conversationBody(cv, shadowMode) {
    const lines = convLines(cv);
    const meta = convMeta(cv);
    if (shadowMode) {
      // shadow drill: prospect lines visible, closer lines hidden until revealed
      const idx = shadow ? shadow.idx : 0;
      const ln = lines[idx] || lines[0];
      const isCloser = ln.w === "c";
      return `
      <div class="shadow-box">
        <div class="flex-between wrap mb-1">
          <span class="tiny muted">Line ${idx + 1}/${lines.length} · ${isCloser ? "YOUR line (rep) — say it aloud first" : "Prospect — respond aloud, then advance"}</span>
          <span class="tiny muted">${shadow ? Math.round(((idx) / lines.length) * 100) : 0}% through</span>
        </div>
        <div class="conv-line p"><span class="conv-who">${isCloser ? "You (last closer line)" : (ln.w === "d" ? "Third party" : "Prospect")}</span>${esc(ln.t)}</div>
        ${isCloser ? `<div class="conv-line c revealed"><span class="conv-who">Model reply</span>${esc(ln.t)}</div>` : ""}
        ${ln.note ? `<div class="conv-note">💡 ${esc(ln.note)}</div>` : ""}
        <div class="flex wrap mt-2">
          <button class="btn btn-sm" data-shadow-prev ${idx === 0 ? "disabled" : ""} type="button">← Back</button>
          ${idx + 1 < lines.length
            ? `<button class="btn btn-sm btn-primary" data-shadow-next type="button">${isCloser ? "Next line →" : "Said mine → reveal & next"}</button>`
            : `<button class="btn btn-sm btn-primary" data-shadow-exit type="button">Finish drill ✓</button>`}
          <button class="btn btn-sm btn-ghost" data-shadow-exit type="button">Exit shadow</button>
        </div>
        <div class="progress mt-1"><i style="width:${Math.round(((idx + (isCloser ? 1 : 0)) / lines.length) * 100)}%"></i></div>
        <p class="tiny muted mt-1">Shadowing = read the prospect's line aloud, improvise your reply, then reveal the model. This is active recall — the closest thing to live reps without a partner.</p>
      </div>`;
    }
    const whoMap = { c: "Closer", d: "Third party", p: "Prospect" };
    const thread = lines.map(ln => {
      const who = whoMap[ln.w] || "Prospect";
      return `<div class="conv-line ${ln.w}"><span class="conv-who">${who}</span>${esc(ln.t)}</div>${ln.note ? `<div class="conv-note">💡 ${esc(ln.note)}</div>` : ""}`;
    }).join("");
    const extras = (meta.do.length || meta.dont.length || meta.drill.length) ? `
    <div class="conv-extras">
      ${meta.do.length ? `<div class="conv-extra"><strong>✓ Do:</strong><ul>${meta.do.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
      ${meta.dont.length ? `<div class="conv-extra"><strong>✗ Don't:</strong><ul>${meta.dont.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
      ${meta.drill.length ? `<div class="conv-extra"><strong>🎤 Drill aloud:</strong><ul>${meta.drill.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
    </div>` : "";
    return `
    <div class="conv-thread">${thread}</div>
    <p class="small takeaway"><strong>Coach's takeaway:</strong> ${esc(meta.take)}</p>
    ${extras}`;
  }

  function conversationsPanel() {
    const cats = ["All"].concat(Array.from(new Set((CC.conversations || []).map(c => c.category))).sort());
    const s = convSearch.toLowerCase();
    const list = (CC.conversations || []).filter(c => (convCat === "All" || c.category === convCat) && (!s || c.title.toLowerCase().includes(s) || convMeta(c).take.toLowerCase().includes(s) || (convMeta(c).offer || "").toLowerCase().includes(s) || (c.role || "").toLowerCase().includes(s)));
    if (shadow) {
      const sc = (CC.conversations || []).find(c => c.id === shadow.cvId);
      if (sc) {
        return `
        <div class="card mb-2">
          <span class="badge accent">Shadow drill · ${esc(sc.title)}</span>
          <p class="tiny muted" style="margin:6px 0 10px">Read each prospect line aloud, improvise your reply, then advance to compare. No partner needed.</p>
          ${conversationBody(sc, true)}
        </div>`;
      }
    }
    return `
    <div class="flex-between wrap mb-2">
      <div class="flex wrap" id="conv-filters">
        ${cats.map(c => `<button class="chip ${convCat === c ? "active" : ""}" data-conv-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <input type="search" id="conv-search" placeholder="Search conversations…" value="${esc(convSearch)}" style="max-width:240px" />
    </div>
    <p class="tiny muted" style="margin:0 0 10px">Real-world example dialogues across the job: full calls, objection moments, DMs, emails, auditions, post-close, and the setter desk. Expand to read — or run Shadow mode to practice them aloud.</p>
    ${list.length ? list.map(cv => {
      const open = convOpen === cv.id;
      return `
      <div class="card conv-card mb-2">
        <div class="flex-between wrap">
          <button class="conv-head" data-conv-toggle="${esc(cv.id)}" type="button" style="background:none;border:0;text-align:left;cursor:pointer;color:inherit;font:inherit;padding:0;flex:1;min-width:220px">
            <strong>${esc(cv.title)}</strong>
            <span class="tiny muted" style="display:block;margin-top:3px">${esc(convMeta(cv).channel)} · ${(convLines(cv).length)} lines</span>
          </button>
          <div class="flex">
            <span class="badge blue">${esc(cv.category)}</span>
            ${open ? `<button class="btn btn-sm btn-primary" data-shadow-start="${esc(cv.id)}" type="button">▶ Shadow drill</button>
            <button class="btn btn-sm btn-ghost conv-copy" data-cv="${esc(cv.id)}" type="button">📋 Copy</button>
            <button class="btn btn-sm btn-ghost" data-conv-toggle="${esc(cv.id)}" type="button">Collapse</button>`
            : `<button class="btn btn-sm" data-conv-toggle="${esc(cv.id)}" type="button">Read ▾</button>`}
          </div>
        </div>
        ${open ? `<div class="mt-2">${conversationBody(cv, false)}</div>` : `<p class="tiny muted" style="margin:8px 0 0">${esc(convMeta(cv).take)}</p>`}
      </div>`;
    }).join("") : `<div class="empty"><strong>No conversations match</strong>Try another category or search term.</div>`}`;
  }

  function glossaryPanel() {
    const s = glossarySearch.toLowerCase();
    const list = (CC.glossary || []).filter(g => !s || g.t.toLowerCase().includes(s) || g.d.toLowerCase().includes(s));
    return `
    <div class="flex-between wrap mb-2">
      <span class="pill">${(CC.glossary || []).length} terms · industry jargon decoded</span>
      <input type="search" id="glossary-search" placeholder="Search terms…" value="${esc(glossarySearch)}" style="max-width:260px" />
    </div>
    ${list.length ? `<div class="grid" style="gap:10px">
      ${list.map(g => `
      <div class="q-item">
        <span class="badge blue">${esc(g.t)}</span>
        <div class="grow"><div class="q-why" style="color:var(--text-2)">${esc(g.d)}</div></div>
      </div>`).join("")}
    </div>` : `<div class="empty"><strong>No matches</strong>Try another term.</div>`}`;
  }

  function questionsPanel() {
    const stages = ["All", "Situation", "Pain / Cost", "Urgency", "Decision"];
    const list = CC.questions.filter(q => {
      const stageOk = questionStage === "All" || q.stage === questionStage;
      const s = questionSearch.toLowerCase();
      const searchOk = !s || q.q.toLowerCase().includes(s) || q.why.toLowerCase().includes(s);
      return stageOk && searchOk;
    });
    return `
    <div class="flex-between wrap mb-2">
      <div class="flex wrap" id="stage-filters">
        ${stages.map(s => `<button class="chip ${questionStage === s ? "active" : ""}" data-stage="${esc(s)}">${esc(s)}</button>`).join("")}
      </div>
      <input type="search" id="q-search" placeholder="Search questions… ( / )" value="${esc(questionSearch)}" style="max-width:260px" />
    </div>
    ${list.length ? `<div class="grid" style="gap:10px">
      ${list.map(q => `
        <div class="q-item">
          <span class="badge ${q.stage === "Pain / Cost" ? "amber" : q.stage === "Urgency" ? "red" : q.stage === "Decision" ? "accent" : "blue"}" style="margin-top:2px">${esc(q.stage)}</span>
          <div class="grow">
            <div class="q-text">${esc(q.q)}</div>
            <div class="q-why">${esc(q.why)}</div>
          </div>
          <div class="q-actions">
            <button class="btn btn-sm btn-ghost copy-q" data-q="${esc(q.q)}">Copy</button>
          </div>
        </div>`).join("")}
    </div>` : `<div class="empty"><strong>No matches</strong>Try another stage or search term.</div>`}`;
  }

  function objectionsPanel() {
    const customs = store.objections();
    const s = objectionSearch.toLowerCase();
    const match = (label, obj) => !s || label.toLowerCase().includes(s) || obj.toLowerCase().includes(s);
    const builtin = CC.objectionBank.filter(o => match(o.label, o.objection));
    const custom = customs.filter(o => match(o.label, o.objection));

    const card = (o, isCustom) => `
      <div class="obj-card">
        <div class="flex-between wrap">
          <div>
            <span class="badge ${isCustom ? "accent" : ""}">${isCustom ? "Custom" : "Core"}</span>
            <h3 style="display:inline;margin-left:8px">${esc(o.label)}</h3>
          </div>
          <div class="flex">
            ${isCustom ? `<button class="btn btn-sm btn-ghost edit-obj" data-id="${esc(o.id)}">Edit</button>
            <button class="btn btn-sm btn-danger del-obj" data-id="${esc(o.id)}">Delete</button>` : ""}
          </div>
        </div>
        <div class="small muted">Objection: ${esc(o.objection)}</div>
        <div class="virc">
          <div class="virc-step"><div class="step-k">1 · Validate</div><p>${esc(o.v)}</p></div>
          <div class="virc-step"><div class="step-k">2 · Isolate</div><p>${esc(o.i)}</p></div>
          <div class="virc-step"><div class="step-k">3 · Reframe</div><p>${esc(o.r)}</p></div>
          <div class="virc-step"><div class="step-k">4 · Confirm</div><p>${esc(o.c)}</p></div>
        </div>
      </div>`;

    return `
    <div class="flex-between wrap mb-2">
      <div>
        <h2 style="font-size:16px;margin:0">Validate → Isolate → Reframe → Confirm</h2>
        <p class="small muted mb-0">Six core objections plus your own. Cards save to this browser.</p>
      </div>
      <div class="flex wrap center">
        <input type="search" id="obj-search" placeholder="Search objections…" value="${esc(objectionSearch)}" style="max-width:220px" />
        <button class="btn btn-primary btn-sm" id="add-obj">+ Custom objection</button>
      </div>
    </div>

    <div id="obj-form" ${objectionEditingId != null || objFormOpen ? "" : "hidden"} class="card mb-2" style="border-color:color-mix(in srgb, var(--accent) 40%, transparent)">
      <div class="flex-between mb-1">
        <strong class="small">${objectionEditingId ? "Edit objection" : "New custom objection"}</strong>
        <span class="tiny muted">Validate → Isolate → Reframe → Confirm</span>
      </div>
      <div class="grid grid-2">
        <div class="field"><label>Label</label><input type="text" id="obj-label" placeholder="e.g. Need to check with CFO" /></div>
        <div class="field"><label>The objection (what they say)</label><input type="text" id="obj-objection" placeholder='"…"' /></div>
      </div>
      <div class="field"><label>Validate</label><textarea id="obj-v" rows="2" placeholder="Acknowledge without agreeing to the conclusion…"></textarea></div>
      <div class="field"><label>Isolate</label><textarea id="obj-i" rows="2" placeholder="Find out if this is the whole objection…"></textarea></div>
      <div class="field"><label>Reframe</label><textarea id="obj-r" rows="2" placeholder="New information that changes the frame…"></textarea></div>
      <div class="field"><label>Confirm</label><textarea id="obj-c" rows="2" placeholder="Check resolution, then move to the ask…"></textarea></div>
      <div class="flex">
        <button class="btn btn-primary" id="save-obj">${objectionEditingId ? "Update objection" : "Save objection"}</button>
        <button class="btn btn-ghost" id="cancel-obj">Cancel</button>
      </div>
    </div>

    ${custom.length ? `<div class="grid grid-2 mb-2">${custom.map(o => card(o, true)).join("")}</div>` : ""}
    <div class="grid grid-2">${builtin.map(o => card(o, false)).join("")}</div>
    ${!builtin.length && !custom.length ? `<div class="empty"><strong>No matches</strong>Clear the search to see all cards.</div>` : ""}`;
  }

  function scriptsPanel() {
    const all = store.scripts() || [];
    const s = scriptSearch.toLowerCase();
    const list = all.filter(x => !s || x.name.toLowerCase().includes(s) || x.body.toLowerCase().includes(s));
    if (!scriptSelected && list.length) scriptSelected = list[0].id;
    const sel = all.find(x => x.id === scriptSelected) || list[0] || null;

    if (sel && !scriptVarsState.__init) {
      // first render: seed var fields with placeholders
      CC.scriptVars.forEach(v => {
        if (scriptVarsState[v.token] == null) scriptVarsState[v.token] = "";
      });
      scriptVarsState.__init = true;
    }

    const body = sel ? sel.body : "";
    let preview = esc(body);
    CC.scriptVars.forEach(v => {
      const val = (scriptVarsState[v.token] || "").trim();
      const display = val || v.placeholder;
      preview = preview.split(esc(v.token)).join(`<span class="var-hit">${esc(display)}</span>`);
    });

    return `
    <div class="flex-between wrap mb-2">
      <div>
        <h2 style="font-size:16px;margin:0">Script &amp; framework builder</h2>
        <p class="small muted mb-0">Customize variables, save your own scripts, export or reset.</p>
      </div>
      <div class="flex wrap">
        <button class="btn btn-sm" id="new-script">+ New script</button>
        <button class="btn btn-sm" id="export-scripts">Export JSON</button>
        <button class="btn btn-sm btn-danger" id="reset-scripts">Reset to starters</button>
      </div>
    </div>

    <div class="script-layout">
      <div>
        <input type="search" id="script-search" placeholder="Search scripts…" value="${esc(scriptSearch)}" class="mb-2" />
        <div class="script-list">
          ${list.length ? list.map(x => `
            <button class="script-item ${sel && x.id === sel.id ? "active" : ""}" data-script="${esc(x.id)}">
              <strong>${esc(x.name)}</strong>
              <small>${x.builtin ? "Starter template" : "Custom"} · ${x.body.length} chars</small>
            </button>`).join("") : `<div class="empty">No scripts match.</div>`}
        </div>
      </div>

      <div class="card">
        ${sel ? `
        <div class="field">
          <label>Script name</label>
          <input type="text" id="script-name" value="${esc(sel.name)}" />
        </div>
        <div class="field">
          <label>Variables — fill in to preview</label>
          <div class="var-grid">
            ${CC.scriptVars.map(v => `
              <div class="field mb-0">
                <label class="tiny">${esc(v.token)}</label>
                <input type="text" data-var="${esc(v.token)}" value="${esc(scriptVarsState[v.token] || "")}" placeholder="${esc(v.placeholder)}" />
              </div>`).join("")}
          </div>
        </div>
        <div class="field">
          <label>Script body — keep [tokens] where you want personalization</label>
          <textarea id="script-body" class="editor" rows="12">${esc(sel.body)}</textarea>
        </div>
        <div class="field">
          <label>Live preview</label>
          <div class="preview-box" id="script-preview">${preview}</div>
        </div>
        <div class="flex wrap">
          <button class="btn btn-primary" id="save-script" data-id="${esc(sel.id)}">Save script</button>
          ${sel.builtin ? `<span class="tiny muted" style="align-self:center">Starters can be edited after saving a copy — use New script.</span>` :
            `<button class="btn btn-danger" id="delete-script" data-id="${esc(sel.id)}">Delete</button>`}
        </div>` : `<div class="empty"><strong>No script selected</strong>Create one with “New script”.</div>`}
      </div>
    </div>`;
  }

  /* ================= ANALYTICS ================= */
  const SCORECARD_FIELDS = [
    { key: "discovery", label: "Discovery Control" },
    { key: "pain", label: "Pain Quantified" },
    { key: "offer", label: "Offer Tied to Need" },
    { key: "objection", label: "Objection Isolated" },
    { key: "ask", label: "Clear Ask" }
  ];

  function weakSpotsPanel() {
    const misses = store.misses();
    const cards = allObjectionCards();
    const entries = cards.map(c => ({ card: c, count: misses[c.id] || 0 }))
      .filter(e => e.count > 0)
      .sort((a, b) => b.count - a.count);
    const totalMisses = entries.reduce((a, e) => a + e.count, 0);
    if (!entries.length) {
      return `<div class="empty"><strong>No weak spots yet 🎉</strong>Miss a drill question and the related card tracks here. These are the objections worth extra reps.</div>`;
    }
    return `
      <p class="tiny muted" style="margin:0 0 10px">${entries.length} objection${entries.length === 1 ? "" : "s"} missed across drills · ${totalMisses} total misses. The ones you keep missing are the ones to rep first.</p>
      <div class="grid" style="gap:10px">
        ${entries.slice(0, 8).map(e => {
          const heat = e.count >= 5 ? "var(--red)" : e.count >= 3 ? "var(--amber)" : "var(--text-2)";
          return `
          <div class="drill-item" data-weak="${esc(e.card.id)}">
            <div class="drill-main">
              <strong>${esc(e.card.label)}</strong>
              <div class="drill-meta tiny">“${esc(e.card.objection)}”</div>
            </div>
            <div class="reps-count" style="color:${heat}">${e.count}× miss</div>
            <div class="flex" style="flex-direction:column;gap:6px">
              <button class="btn btn-sm btn-primary" data-weak-drill="${esc(e.card.id)}" type="button">Drill now</button>
            </div>
          </div>`;
        }).join("")}
      </div>`;
  }

  function viewAnalytics() {
    const runs = store.runs();
    const scorecards = store.scorecards();
    const drills = store.drills();
    const sessions = store.sessions();
    const done = completedCount();
    const total = lessonCount() + careerCount();
    const avg = avgSimScore();
    const iso = objectionsIsolated();
    const streak = practiceStreak();
    const dueFlash = srsDue().length;
    const weekCount = list => {
      const since = Date.now() - 7 * 86400000;
      return list.filter(x => new Date(x.date).getTime() >= since).length;
    };

    const recent = scorecards.slice().sort((a, b) => new Date(b.date) - new Date(a.date));

    return `
    ${auditSummary()}
    ${auditBanner()}
    <div class="grid grid-4 mb-3">
      <div class="card kpi">
        <span class="kpi-label">Completed lessons</span>
        <span class="kpi-value">${done}<span style="font-size:16px;color:var(--muted)">/${total}</span></span>
        <div class="progress"><i style="width:${Math.round((done / total) * 100)}%"></i></div>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Avg. simulator score</span>
        <span class="kpi-value">${avg == null ? "—" : avg}</span>
        <span class="kpi-sub">${runs.length} run${runs.length === 1 ? "" : "s"} logged</span>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Objections isolated</span>
        <span class="kpi-value">${iso}</span>
        <span class="kpi-sub">Sim moves + audit ratings</span>
      </div>
      <div class="card kpi">
        <span class="kpi-label">Practice streak</span>
        <span class="kpi-value">${streak}<span style="font-size:16px;color:var(--muted)">d</span></span>
        <span class="kpi-sub">Any logged activity counts</span>
      </div>
    </div>

    <div class="section-head" id="week-plan">
      <div><h2>This week's plan</h2><p>Rolling 7-day targets — the minimum effective dose of a working training week.</p></div>
      <span class="pill">${dueFlash + srsDueIn("conv").length} flashcard${dueFlash + srsDueIn("conv").length === 1 ? "" : "s"} due → <button class="btn btn-sm btn-ghost" data-go="replab" style="margin-left:6px">Rep Lab</button></span>
    </div>
    <div class="card mb-3">
      ${[
        ["Simulator runs", weekCount(runs), 3],
        ["Rep Lab reps (free-response)", weekCount(store.replab()), 2],
        ["Self-audit scorecards", weekCount(scorecards), 1],
        ["Practice sessions logged", weekCount(sessions), 2]
      ].map(row => {
        const pct = Math.min(100, Math.round((row[1] / row[2]) * 100));
        const doneRow = row[1] >= row[2];
        return `<div class="dim mb-2">
          <div class="dim-head"><span>${row[0]}</span><b>${row[1]}/${row[2]} ${doneRow ? "✓" : ""}</b></div>
          <div class="progress ${doneRow ? "ok" : ""}"><i style="width:${pct}%"></i></div>
        </div>`;
      }).join("")}
      <p class="tiny muted" style="margin:6px 0 0">Reps and scorecards count toward your streak. Hit the targets, then everything extra is compound interest — a 90-second arcade round between lessons counts too.</p>
      <div class="flex wrap mt-2" style="margin-top:10px">
        <button class="btn btn-sm btn-primary" data-go="replab/arcade" type="button">⚡ Drill arcade</button>
        <button class="btn btn-sm" data-go="playbook/conversations" type="button">💬 Sample conversations</button>
      </div>
    </div>

    <div class="grid grid-2 mb-3" style="align-items:start">
      <div class="card chart-card">
        <h3>Simulator score trend</h3>
        <div class="chart-sub">Last ${Math.min(runs.length, 10)} runs · target line at 75</div>
        ${scoreBarChart(runs)}
      </div>
      <div class="card chart-card">
        <h3>Average call dimensions</h3>
        <div class="chart-sub">Across all recorded runs</div>
        ${dimsChart(runs)}
        <h3 class="mt-3">Curriculum &amp; career completion</h3>
        <div class="chart-sub">Lessons done per module (M) and career unit (C)</div>
        ${moduleBars()}
      </div>
    </div>

    <div class="section-head" id="sc-card">
      <div><h2>Self-audit call scorecard</h2><p>Rate your last call or practice session honestly — 1 (weak) to 10 (clean). Grade saves to history.</p></div>
      <button class="btn btn-sm" data-start-audit>▶ Full audit</button>
    </div>
    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <form id="scorecard-form">
          ${SCORECARD_FIELDS.map(f => `
            <div class="field">
              <label>${esc(f.label)}</label>
              <div class="range-row">
                <input type="range" min="1" max="10" step="1" value="7" data-score="${f.key}" />
                <span class="range-val" data-score-val="${f.key}">7</span>
              </div>
            </div>`).join("")}
          <div class="field">
            <label>Notes (optional)</label>
            <textarea id="sc-notes" rows="2" placeholder="What went well, what to fix next rep…"></textarea>
          </div>
          <div class="flex-between">
            <div>
              <span class="tiny muted">Live grade</span>
              <div class="flex center" style="gap:8px">
                <span class="grade-pill C" id="sc-grade">C</span>
                <strong id="sc-avg">7.0</strong><span class="muted">/10</span>
              </div>
            </div>
            <button class="btn btn-primary" type="submit">Save scorecard</button>
          </div>
        </form>
      </div>

      <div class="card">
        <h3 style="font-size:14px;margin-bottom:12px">Scorecard history</h3>
        ${recent.length ? `
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Date</th><th>Grade</th><th>Avg</th><th>Notes</th><th></th></tr></thead>
            <tbody>
              ${recent.map(r => `
                <tr>
                  <td>${fmtDate(r.date)}</td>
                  <td><span class="grade-pill ${esc(r.grade)}">${esc(r.grade)}</span></td>
                  <td>${r.avg.toFixed(1)}</td>
                  <td class="tiny" style="max-width:220px">${esc(r.notes || "—")}</td>
                  <td><button class="btn btn-sm btn-ghost del-sc" data-id="${esc(r.id)}">✕</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<div class="empty"><strong>No scorecards yet</strong>Rate your next mock call on the left.</div>`}
      </div>
    </div>

    <div class="section-head" id="drills-card">
      <div><h2>Drill tracker</h2><p>Custom drills with rep counts — build the habits behind the score.</p></div>
    </div>
    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <form id="drill-form">
          <div class="field">
            <label>Drill name</label>
            <input type="text" id="drill-name" placeholder="e.g. Isolation ladder — 'think about it'" required />
          </div>
          <div class="grid grid-2">
            <div class="field">
              <label>Focus area</label>
              <select id="drill-focus">
                <option>Prep</option><option>Discovery</option><option selected>Objections</option>
                <option>Offer bridge</option><option>Closing</option><option>Follow-up</option>
              </select>
            </div>
            <div class="field">
              <label>Target reps</label>
              <input type="number" id="drill-target" min="1" max="999" value="10" />
            </div>
          </div>
          <div class="field">
            <label>Notes / cue</label>
            <input type="text" id="drill-notes" placeholder="What good looks like for this drill…" />
          </div>
          <button class="btn btn-primary" type="submit">Add drill</button>
        </form>

        <h3 style="font-size:14px;margin:20px 0 10px">Log a practice session</h3>
        <form id="session-form" class="card tight" style="background:var(--panel-2)">
          <div class="grid grid-2">
            <div class="field">
              <label>Type</label>
              <select id="sess-type">
                <option>Mock call</option><option>Objection drill</option><option>Roleplay</option>
                <option>Script run-through</option><option>Free practice</option>
              </select>
            </div>
            <div class="field">
              <label>Focus</label>
              <select id="sess-focus">
                <option>Prep</option><option selected>Discovery</option><option>Offer bridge</option>
                <option>Objections</option><option>Closing</option><option>Follow-up</option>
              </select>
            </div>
          </div>
          <div class="grid grid-2">
            <div class="field">
              <label>Minutes</label>
              <input type="number" id="sess-minutes" min="1" max="600" value="30" />
            </div>
            <div class="field">
              <label>Notes</label>
              <input type="text" id="sess-notes" placeholder="What did you practice?" />
            </div>
          </div>
          <button class="btn" type="submit">Log session</button>
        </form>
      </div>

      <div class="card">
        <h3 style="font-size:14px;margin-bottom:12px">Active drills</h3>
        <div class="grid" style="gap:10px" id="drill-list">
          ${drills.length ? drills.map(d => {
        const pct = Math.min(100, Math.round((d.reps / Math.max(1, d.target)) * 100));
        return `
            <div class="drill-item" data-drill="${esc(d.id)}">
              <div class="drill-main">
                <strong>${esc(d.name)}</strong>
                <div class="drill-meta">${esc(d.focus)}${d.notes ? " · " + esc(d.notes) : ""} · updated ${d.updated ? fmtWhen(d.updated) : "—"}</div>
                <div class="progress mt-1" style="margin-top:6px"><i style="width:${pct}%"></i></div>
              </div>
              <div class="reps-count">${d.reps}/${d.target}</div>
              <div class="flex" style="flex-direction:column;gap:6px">
                <button class="btn btn-sm btn-primary rep-plus" data-id="${esc(d.id)}">+1 rep</button>
                <button class="btn btn-sm btn-ghost del-drill" data-id="${esc(d.id)}">Delete</button>
              </div>
            </div>`;
      }).join("") : `<div class="empty"><strong>No custom drills yet</strong>Add one on the left — e.g. a 90-second agenda frame.</div>`}
        </div>

        <h3 style="font-size:14px;margin:20px 0 10px">Weak spots — drill the gaps</h3>
        ${weakSpotsPanel()}

        <h3 style="font-size:14px;margin:20px 0 10px">Practice session log</h3>
        ${sessions.length ? `
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Date</th><th>Type</th><th>Focus</th><th>Min</th><th>Notes</th><th></th></tr></thead>
            <tbody>
              ${sessions.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).map(s => `
                <tr>
                  <td>${fmtDate(s.date)}</td>
                  <td>${esc(s.type)}</td>
                  <td>${esc(s.focus)}</td>
                  <td>${s.minutes}</td>
                  <td class="tiny">${esc(s.notes || "—")}</td>
                  <td><button class="btn btn-sm btn-ghost del-sess" data-id="${esc(s.id)}">✕</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<div class="empty"><strong>No sessions logged</strong>Your first one starts the streak.</div>`}
      </div>
    </div>

    <div class="section-head" id="data-card">
      <div><h2>Data &amp; backup</h2><p>Everything lives in this browser's localStorage. Export a backup regularly — clearing browser data wipes it.</p></div>
    </div>
    <div class="card">
      <div class="flex wrap">
        <button class="btn btn-primary" id="export-all" type="button">⬇ Export all data (JSON)</button>
        <button class="btn" id="import-btn" type="button">⬆ Import backup</button>
        <input type="file" id="import-file" accept=".json,application/json" class="sr-only" aria-label="Import backup file" />
        <button class="btn" data-go="portfolio" type="button">📄 Readiness portfolio</button>
        <button class="btn btn-danger" id="reset-all" type="button">Reset everything</button>
      </div>
      <p class="tiny muted mt-1" style="margin-top:8px">Export includes progress, runs, scorecards, drills, sessions, objections, and scripts. Import restores from a backup file and overwrites current data — invalid entries are filtered automatically.</p>
    </div>`;
  }

  /* ================= bindings ================= */
  function bindView(view, param) {
    $$("[data-go]").forEach(el => el.addEventListener("click", () => navigate(el.dataset.go)));

    // full audit controls
    $$("[data-start-audit]").forEach(b => b.addEventListener("click", startAudit));
    $$("[data-cancel-audit]").forEach(b => b.addEventListener("click", () => { setAudit(null); toast("Full audit cancelled", "warn"); render(); }));
    $$("[data-clear-audit]").forEach(b => b.addEventListener("click", () => { setAudit(null); render(); }));
    $$("[data-finish-audit]").forEach(b => b.addEventListener("click", () => finishAudit(false)));
    $$("[data-skip-drills]").forEach(b => b.addEventListener("click", () => finishAudit(true)));
    $$("[data-reset-all]").forEach(b => b.addEventListener("click", resetAll));

    if (view === "dashboard") {
      const note = $("#general-note");
      if (note) {
        let t = null;
        note.addEventListener("input", () => {
          clearTimeout(t);
          t = setTimeout(() => {
            const p = store.progress();
            p.general = note.value;
            save(K.progress, p);
          }, 400);
        });
        note.addEventListener("blur", () => toast("Notebook saved"));
      }
    }

    if ((view === "curriculum" || view === "career") && !param) {
      $$(".lesson-row").forEach(row => {
        row.addEventListener("click", e => {
          if (e.target.closest("[data-check]")) {
            e.stopPropagation();
            toggleComplete(row.dataset.lesson);
            return;
          }
          navigate(view + "/" + row.dataset.lesson);
        });
      });
      $$("[data-check]").forEach(c => c.addEventListener("keydown", e => {
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); toggleComplete(c.dataset.check); }
      }));
    }

    if ((view === "curriculum" || view === "career") && param) {
      const btn = $("#toggle-complete");
      if (btn) btn.addEventListener("click", () => toggleComplete(btn.dataset.id));
      const note = $("#lesson-note");
      if (note) {
        let t = null;
        note.addEventListener("input", () => {
          clearTimeout(t);
          $("#note-status").textContent = "Saving…";
          t = setTimeout(() => {
            const p = store.progress();
            p.notes = p.notes || {};
            p.notes[note.dataset.lessonNote] = note.value;
            save(K.progress, p);
            $("#note-status").textContent = "Saved ✓";
          }, 500);
        });
      }
    }

    if (view === "simulator" && !param) {
      // list only needs data-go (already bound)
    }
    if (view === "simulator" && param) {
      const begin = $("#begin-call");
      if (begin) begin.addEventListener("click", () => beginCall(begin.dataset.sc));
      const abandon = $("#abandon-call");
      if (abandon) abandon.addEventListener("click", () => { setActiveSim(null); toast("Attempt cleared", "warn"); render(); });
      const again = $("#run-again");
      if (again) again.addEventListener("click", () => beginCall(again.dataset.sc));
      $$("#choices .choice").forEach(btn => {
        btn.addEventListener("click", () => pickChoice(Number(btn.dataset.choice)));
      });
      // auto-save hint
      if ($("#save-hint")) setTimeout(() => { const h = $("#save-hint"); if (h) h.textContent = "✓ Saved to your performance history."; }, 400);
    }

    if (view === "playbook") bindPlaybook();
    if (view === "analytics") bindAnalytics();
    if (view === "replab") bindReplab();
    if (view === "playbook" && playbookTab === "glossary") {
      const gsearch = $("#glossary-search");
      if (gsearch) gsearch.addEventListener("input", () => { glossarySearch = gsearch.value; const body = $("#playbook-body"); if (body) { body.innerHTML = glossaryPanel(); bindView(view, param); } });
    }
  }

  function toggleComplete(id) {
    const p = store.progress();
    if (p.completed[id]) {
      delete p.completed[id];
      save(K.progress, p);
      toast("Lesson marked incomplete", "warn");
    } else {
      p.completed[id] = new Date().toISOString();
      save(K.progress, p);
      toast("Lesson complete ✓");
    }
    render();
  }

  function bindPlaybook() {
    $$(".tab").forEach(tab => tab.addEventListener("click", () => {
      playbookTab = tab.dataset.tab;
      objectionEditingId = null;
      objFormOpen = false;
      render();
    }));

    if (playbookTab === "conversations") {
      $$("[data-conv-cat]").forEach(b => b.addEventListener("click", () => { convCat = b.dataset.convCat; render(); }));
      const cs = $("#conv-search");
      if (cs) cs.addEventListener("input", () => {
        convSearch = cs.value;
        const body = $("#playbook-body");
        const pos = cs.selectionStart;
        body.innerHTML = conversationsPanel();
        bindPlaybook();
        const s2 = $("#conv-search");
        if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
      });
      $$("[data-conv-toggle]").forEach(b => b.addEventListener("click", () => { convOpen = convOpen === b.dataset.convToggle ? null : b.dataset.convToggle; render(); }));
      $$(".conv-copy").forEach(b => b.addEventListener("click", async () => {
        const cv = (CC.conversations || []).find(c => c.id === b.dataset.cv);
        if (!cv) return;
        const m = convMeta(cv);
        const txt = "SAMPLE CONVERSATION — " + cv.title + "\n(" + cv.category + " · " + m.channel + (m.offer ? " · " + m.offer : "") + ")\n\n" +
          convLines(cv).map(l => (l.w === "c" ? "CLOSER: " : (l.w === "d" ? "THIRD PARTY: " : "PROSPECT: ")) + l.t).join("\n\n") +
          "\n\nCOACH'S TAKEAWAY: " + m.take;
        try { await navigator.clipboard.writeText(txt); toast("Conversation copied"); } catch (e) { toast("Copy blocked by browser", "err"); }
      }));
      $$("[data-shadow-start]").forEach(b => b.addEventListener("click", () => { shadow = { cvId: b.dataset.shadowStart, idx: 0 }; render(); }));
      $$("[data-shadow-next]").forEach(b => b.addEventListener("click", () => { if (shadow) { shadow.idx++; render(); } }));
      $$("[data-shadow-prev]").forEach(b => b.addEventListener("click", () => { if (shadow && shadow.idx > 0) { shadow.idx--; render(); } }));
      $$("[data-shadow-exit]").forEach(b => b.addEventListener("click", () => { shadow = null; render(); }));
    }

    if (playbookTab === "questions") {
      $$("[data-stage]").forEach(b => b.addEventListener("click", () => { questionStage = b.dataset.stage; render(); }));
      const search = $("#q-search");
      if (search) {
        search.addEventListener("input", () => {
          questionSearch = search.value;
          const body = $("#playbook-body");
          const pos = search.selectionStart;
          body.innerHTML = questionsPanel();
          bindPlaybook();
          const s2 = $("#q-search");
          if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
        });
      }
      $$(".copy-q").forEach(b => b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(b.dataset.q);
          toast("Question copied");
        } catch (e) {
          toast("Copy blocked by browser", "err");
        }
      }));
    }

    if (playbookTab === "objections") {
      const search = $("#obj-search");
      if (search) {
        search.addEventListener("input", () => {
          objectionSearch = search.value;
          const body = $("#playbook-body");
          const pos = search.selectionStart;
          body.innerHTML = objectionsPanel();
          bindPlaybook();
          const s2 = $("#obj-search");
          if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
        });
      }
      const addBtn = $("#add-obj");
      if (addBtn) addBtn.addEventListener("click", () => {
        objectionEditingId = null;
        objFormOpen = true;
        render();
        const el = $("#obj-label");
        if (el) el.focus();
      });
      const cancel = $("#cancel-obj");
      if (cancel) cancel.addEventListener("click", () => {
        objectionEditingId = null;
        objFormOpen = false;
        render();
      });
      const saveBtn = $("#save-obj");
      if (saveBtn) saveBtn.addEventListener("click", () => {
        const label = $("#obj-label").value.trim();
        const objection = $("#obj-objection").value.trim();
        if (!label || !objection) { toast("Label and objection text are required", "err"); return; }
        const payload = {
          label,
          objection,
          v: $("#obj-v").value.trim() || "—",
          i: $("#obj-i").value.trim() || "—",
          r: $("#obj-r").value.trim() || "—",
          c: $("#obj-c").value.trim() || "—"
        };
        const list = store.objections();
        if (objectionEditingId) {
          const idx = list.findIndex(x => x.id === objectionEditingId);
          if (idx >= 0) list[idx] = Object.assign({}, list[idx], payload);
          toast("Objection updated");
        } else {
          list.push(Object.assign({ id: uid("obj") }, payload));
          toast("Custom objection saved");
        }
        save(K.objections, list);
        objectionEditingId = null;
        objFormOpen = false;
        render();
      });
      $$(".del-obj").forEach(b => b.addEventListener("click", () => {
        if (!confirm("Delete this custom objection?")) return;
        save(K.objections, store.objections().filter(o => o.id !== b.dataset.id));
        toast("Objection deleted", "warn");
        render();
      }));
      $$(".edit-obj").forEach(b => b.addEventListener("click", () => {
        const o = store.objections().find(x => x.id === b.dataset.id);
        if (!o) return;
        objectionEditingId = o.id;
        objFormOpen = true;
        render();
        const setVal = (id, v) => { const el = $(id); if (el) el.value = v; };
        setVal("#obj-label", o.label);
        setVal("#obj-objection", o.objection);
        setVal("#obj-v", o.v);
        setVal("#obj-i", o.i);
        setVal("#obj-r", o.r);
        setVal("#obj-c", o.c);
        const form = $("#obj-form");
        if (form) form.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }));
    }

    if (playbookTab === "scripts") {
      $$("[data-script]").forEach(b => b.addEventListener("click", () => {
        scriptSelected = b.dataset.script;
        render();
      }));
      const search = $("#script-search");
      if (search) search.addEventListener("input", () => {
        scriptSearch = search.value;
        const body = $("#playbook-body");
        const pos = search.selectionStart;
        body.innerHTML = scriptsPanel();
        bindPlaybook();
        const s2 = $("#script-search");
        if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
      });

      $$("[data-var]").forEach(inp => inp.addEventListener("input", () => {
        scriptVarsState[inp.dataset.var] = inp.value;
        // refresh preview only
        const sel = (store.scripts() || []).find(x => x.id === scriptSelected);
        if (!sel) return;
        const bodyVal = $("#script-body") ? $("#script-body").value : sel.body;
        let preview = esc(bodyVal);
        CC.scriptVars.forEach(v => {
          const val = (scriptVarsState[v.token] || "").trim();
          const display = val || v.placeholder;
          preview = preview.split(esc(v.token)).join(`<span class="var-hit">${esc(display)}</span>`);
        });
        const pv = $("#script-preview");
        if (pv) pv.innerHTML = preview;
      }));

      const body = $("#script-body");
      if (body) body.addEventListener("input", () => {
        const sel = (store.scripts() || []).find(x => x.id === scriptSelected);
        if (!sel) return;
        let preview = esc(body.value);
        CC.scriptVars.forEach(v => {
          const val = (scriptVarsState[v.token] || "").trim();
          const display = val || v.placeholder;
          preview = preview.split(esc(v.token)).join(`<span class="var-hit">${esc(display)}</span>`);
        });
        const pv = $("#script-preview");
        if (pv) pv.innerHTML = preview;
      });

      const saveBtn = $("#save-script");
      if (saveBtn) saveBtn.addEventListener("click", () => {
        const list = store.scripts() || [];
        const idx = list.findIndex(x => x.id === saveBtn.dataset.id);
        if (idx < 0) return;
        list[idx].name = $("#script-name").value.trim() || "Untitled script";
        list[idx].body = $("#script-body").value;
        if (list[idx].builtin) {
          // editing a starter: fork into a custom copy so starters stay pristine on reset
          const copy = { id: uid("scr"), name: list[idx].name + " (edited)", body: list[idx].body, builtin: false };
          list.push(copy);
          scriptSelected = copy.id;
          toast("Saved as a custom copy of the starter");
        } else {
          toast("Script saved");
        }
        save(K.scripts, list);
        render();
      });

      const del = $("#delete-script");
      if (del) del.addEventListener("click", () => {
        if (!confirm("Delete this script?")) return;
        save(K.scripts, (store.scripts() || []).filter(x => x.id !== del.dataset.id));
        scriptSelected = null;
        toast("Script deleted", "warn");
        render();
      });

      const newBtn = $("#new-script");
      if (newBtn) newBtn.addEventListener("click", () => {
        const list = store.scripts() || [];
        const item = {
          id: uid("scr"),
          name: "New script",
          builtin: false,
          body: "Hi [Prospect Name] — quick recap of where we left off regarding [Main Bottleneck].\n\nMy recommendation: [Offer Name] to reach [Target Outcome] within [Timeline], investment [Price].\n\nIf that still fits, are you ready to move forward?"
        };
        list.push(item);
        save(K.scripts, list);
        scriptSelected = item.id;
        toast("New script created");
        render();
      });

      const exp = $("#export-scripts");
      if (exp) exp.addEventListener("click", () => {
        const data = JSON.stringify({ app: "CloseCraft Academy", exported: new Date().toISOString(), scripts: store.scripts() || [] }, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "closecraft-playbook.json";
        a.click();
        URL.revokeObjectURL(a.href);
        toast("Playbook exported");
      });

      const reset = $("#reset-scripts");
      if (reset) reset.addEventListener("click", () => {
        if (!confirm("Reset scripts to the starter templates? Custom scripts will be removed.")) return;
        save(K.scripts, CC.starterScripts.map(x => Object.assign({}, x)));
        scriptSelected = null;
        toast("Scripts reset to starters", "warn");
        render();
      });
    }
  }

  function bindAnalytics() {
    // audit step: flash + scroll to the active section
    const au = getAudit();
    if (au && (au.stage === "scorecard" || au.stage === "drills")) {
      const target = $(au.stage === "scorecard" ? "#sc-card" : "#drills-card");
      if (target) {
        target.classList.add("flash");
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      }
    }
    // scorecard sliders
    const form = $("#scorecard-form");
    if (form) {
      const updateGrade = () => {
        const vals = SCORECARD_FIELDS.map(f => Number(form.querySelector('[data-score="' + f.key + '"]').value));
        const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
        $("#sc-avg").textContent = avg.toFixed(1);
        const g = scorecardGrade(avg);
        const pill = $("#sc-grade");
        pill.textContent = g;
        pill.className = "grade-pill " + g;
      };
      $$("[data-score]", form).forEach(r => r.addEventListener("input", () => {
        form.querySelector('[data-score-val="' + r.dataset.score + '"]').textContent = r.value;
        updateGrade();
      }));
      form.addEventListener("submit", e => {
        e.preventDefault();
        const ratings = {};
        SCORECARD_FIELDS.forEach(f => { ratings[f.key] = Number(form.querySelector('[data-score="' + f.key + '"]').value); });
        const avg = Object.values(ratings).reduce((a, b) => a + b, 0) / 5;
        const grade = scorecardGrade(avg);
        const list = store.scorecards();
        list.push({
          id: uid("sc"),
          date: new Date().toISOString(),
          ratings,
          avg: Math.round(avg * 10) / 10,
          grade,
          notes: $("#sc-notes").value.trim()
        });
        save(K.scorecards, list);
        const au = getAudit();
        if (au && au.stage === "scorecard") { au.scId = list[list.length - 1].id; au.stage = "drills"; setAudit(au); toast("Audit step 2 done — now drill reps"); }
        toast("Scorecard saved · grade " + grade);
        render();
      });
    }
    $$(".del-sc").forEach(b => b.addEventListener("click", () => {
      if (!confirm("Delete this scorecard?")) return;
      save(K.scorecards, store.scorecards().filter(x => x.id !== b.dataset.id));
      toast("Scorecard deleted", "warn");
      render();
    }));

    // drills
    const drillForm = $("#drill-form");
    if (drillForm) drillForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#drill-name").value.trim();
      if (!name) { toast("Give the drill a name", "err"); return; }
      const list = store.drills();
      list.push({
        id: uid("drill"),
        name,
        focus: $("#drill-focus").value,
        target: clamp(1, 999, Number($("#drill-target").value) || 10),
        reps: 0,
        notes: $("#drill-notes").value.trim(),
        updated: new Date().toISOString()
      });
      save(K.drills, list);
      toast("Drill added");
      render();
    });
    $$(".rep-plus").forEach(b => b.addEventListener("click", () => {
      const list = store.drills();
      const d = list.find(x => x.id === b.dataset.id);
      if (!d) return;
      d.reps += 1;
      d.updated = new Date().toISOString();
      const au = getAudit();
      if (au && au.stage === "drills") { au.reps = (au.reps || 0) + 1; setAudit(au); toast("Audit: " + au.reps + " drill rep" + (au.reps === 1 ? "" : "s") + " counted"); }
      save(K.drills, list);
      toast(d.reps >= d.target ? "Drill target reached 🎯" : "Rep logged · " + d.reps + "/" + d.target);
      render();
    }));
    $$("[data-weak-drill]").forEach(b => b.addEventListener("click", () => {
      const cardId = b.dataset.weakDrill;
      const card = allObjectionCards().find(c => c.id === cardId);
      if (!card) return;
      replabCur = { kind: "objection", cardId: card.id };
      replabRevealed = false;
      toast("🎯 Objection rep loaded — " + card.label, "info");
      navigate("replab/reps");
    }));
    $$(".del-drill").forEach(b => b.addEventListener("click", () => {
      if (!confirm("Delete this drill?")) return;
      save(K.drills, store.drills().filter(x => x.id !== b.dataset.id));
      toast("Drill deleted", "warn");
      render();
    }));

    // sessions
    const sessForm = $("#session-form");
    if (sessForm) sessForm.addEventListener("submit", e => {
      e.preventDefault();
      const list = store.sessions();
      list.push({
        id: uid("sess"),
        date: new Date().toISOString(),
        type: $("#sess-type").value,
        focus: $("#sess-focus").value,
        minutes: clamp(1, 600, Number($("#sess-minutes").value) || 30),
        notes: $("#sess-notes").value.trim()
      });
      save(K.sessions, list);
      toast("Practice session logged");
      render();
    });
    $$(".del-sess").forEach(b => b.addEventListener("click", () => {
      if (!confirm("Delete this session log?")) return;
      save(K.sessions, store.sessions().filter(x => x.id !== b.dataset.id));
      toast("Session deleted", "warn");
      render();
    }));

    // data & backup
    const ex = $("#export-all");
    if (ex) ex.addEventListener("click", exportAll);
    const imBtn = $("#import-btn");
    const imFile = $("#import-file");
    if (imBtn && imFile) {
      imBtn.addEventListener("click", () => imFile.click());
      imFile.addEventListener("change", () => {
        const f = imFile.files && imFile.files[0];
        if (f) importBackup(f);
        imFile.value = "";
      });
    }
    const ra = $("#reset-all");
    if (ra) ra.addEventListener("click", resetAll);
  }

  /* ================= global keys & chrome ================= */
  function bindChrome() {
    $$(".nav-item").forEach(b => b.addEventListener("click", () => navigate(b.dataset.route)));
    $("#theme-btn").addEventListener("click", toggleTheme);
    const qjBtn = $("#qj-btn");
    if (qjBtn) qjBtn.addEventListener("click", openQJ);
    const qjOverlay = $("#qj-overlay");
    qjOverlay.addEventListener("click", e => { if (e.target.id === "qj-overlay") closeQJ(); });
    $("#qj-input").addEventListener("input", renderQJList);
    $("#qj-input").addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); qjSel = Math.min(qjSel + 1, Math.max(qjItems.length - 1, 0)); highlightQJ(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); qjSel = Math.max(qjSel - 1, 0); highlightQJ(); }
      else if (e.key === "Enter") { e.preventDefault(); qjGo(qjSel); }
      else if (e.key === "Escape") closeQJ();
    });
    $("#qj-list").addEventListener("click", e => {
      const b = e.target.closest(".qj-item");
      if (b) qjGo(Number(b.dataset.n));
    });
    $("#menu-btn").addEventListener("click", () => {
      const sb = $("#sidebar");
      const open = sb.classList.toggle("open");
      $("#sidebar-scrim").hidden = !open;
    });
    $("#sidebar-scrim").addEventListener("click", () => {
      $("#sidebar").classList.remove("open");
      $("#sidebar-scrim").hidden = true;
    });
    window.addEventListener("hashchange", render);

    document.addEventListener("keydown", e => {
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || tag === "select";
      if (typing) return;

      // quick jump: Ctrl/Cmd+K anywhere, plain K when not typing
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
        e.preventDefault();
        if (qjOpen) closeQJ(); else openQJ();
        return;
      }
      if (e.key === "Escape" && qjOpen) { closeQJ(); return; }
      if (e.key === "k" && !e.metaKey && !e.ctrlKey && !e.altKey) { openQJ(); return; }

      // simulator choice hotkeys
      const { view, param } = parseHash();
      if (view === "simulator" && param) {
        const sim = getActiveSim();
        if (sim && sim.phase === "live" && sim.scenarioId === param && ["1", "2", "3", "4"].includes(e.key)) {
          e.preventDefault();
          pickChoice(Number(e.key) - 1);
          return;
        }
      }

      // "/" focuses search on playbook questions tab
      if (e.key === "/" && view === "playbook") {
        const s = $("#q-search") || $("#obj-search") || $("#script-search") || $("#glossary-search");
        if (s) { e.preventDefault(); s.focus(); }
      }

      // "t" toggles theme
      if (e.key === "t" && !e.metaKey && !e.ctrlKey) toggleTheme();
    });
  }

  /* ================= init ================= */
  function init() {
    if (!window.CC || !CC.modules) {
      const v = $("#view");
      if (v) v.innerHTML = errorCard("content.js failed to load — serve all files from the same folder and reload.");
      return;
    }
    seedOnce();
    const s = store.settings();
    applyTheme(s.theme || "dark");
    if (!location.hash) location.hash = "#/dashboard";
    bindChrome();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
