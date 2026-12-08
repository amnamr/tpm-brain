(() => {
  const $ = (id) => document.getElementById(id), D = BRAIN.days, VIEWS = { today: "Today", decide: "Decide", updates: "Updates", logs: "Logs", score: "How it did", about: "About" };
  const st = { d: 8, view: "today", sel: null, pick: null, pickDay: null, tab: "director", sent: {}, edits: {} };
  const date = (s) => new Date(s + "T12:00:00"), long = (s) => date(s).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" }), short = (s) => date(s).toLocaleDateString("en-CA", { month: "short", day: "numeric" });
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const day = () => D[st.d], pick = () => (st.pick && day().brief && st.d >= st.pickDay ? st.pick : null);
  let tt; const toast = (m) => { $("toast").textContent = m; $("toast").hidden = false; clearTimeout(tt); tt = setTimeout(() => ($("toast").hidden = true), 2600); };

  function deck() {
    const x = day(), o = pick() && x.brief.options.find((q) => q.id === pick()), late = o ? o.late : x.late;
    const n = x.findings.filter((f) => f.interrupt).length;
    $("headline").textContent = (late > 0 ? `${BRAIN.name} is heading for ${o ? o.launch : short(x.likely)}, ${late} working days late.` : `${BRAIN.name} is on track for ${short(BRAIN.launch)}.`) + (n ? ` ${n} ${n === 1 ? "thing needs" : "things need"} you.` : " Nothing needs you.");
    const a = +date(BRAIN.kickoff), z = +date("2026-11-06"), at = (s) => ((+date(s) - a) / (z - a)) * 100, today = at(x.day), plan = at(BRAIN.launch), lk = o ? new Date(`${o.launch}, 2026 12:00`) : date(x.likely), likely = ((+lk - a) / (z - a)) * 100;
    $("track").setAttribute("aria-label", `Today is ${short(x.day)}. Planned launch ${short(BRAIN.launch)}.` + (late > 0 ? ` Likely launch ${o ? o.launch : short(x.likely)}.` : ""));
    $("track").innerHTML = `<div class="rail"></div><div class="done" style="width:${today}%"></div>` + (late > 0 ? `<div class="gap" style="left:${plan}%;width:${likely - plan}%"></div><i class="late" style="left:${likely}%"></i><span class="pin low edge" style="left:100%">Likely ${o ? o.launch : short(x.likely)}</span>` : "") +
      `<i style="left:${plan}%"></i><span class="pin edge" style="left:${plan + 2}%">Planned launch ${short(BRAIN.launch)}</span><i class="now" style="left:${today}%"></i><span class="pin low ${today < 6 ? "start" : ""}" style="left:${today}%">${short(x.day)}</span>`;
    $("day").value = st.d; $("prev").disabled = st.d === 0; $("next").disabled = st.d === D.length - 1;
    $("nav").innerHTML = Object.entries(VIEWS).map(([k, v]) => `<a href="#${k}" ${k === st.view ? 'aria-current="page"' : ""}>${v}</a>`).join("");
  }

  const item = (f) => `<button class="pick" data-sel="${esc(f.id)}" aria-pressed="${f.id === st.sel}"><b>${f.new ? '<em class="tag new">New</em>' : ""}${esc(f.name)}</b><span><em class="tag ${f.level}">${f.level}</em>${esc(f.interrupt || f.title)}</span></button>`;
  const V = {
    today() {
      const fs = day().findings, need = fs.filter((f) => f.interrupt), rest = fs.filter((f) => !f.interrupt);
      if (!fs.length) return `<div class="panel"><h2>All quiet</h2><p>I read ${day().read} messages and tickets, and everything lines up. Move to a later day to see things go wrong.</p></div>`;
      const f = fs.find((q) => q.id === st.sel) || fs[0]; st.sel = f.id;
      return `<div class="split"><div><div class="group"><h2>Needs you</h2>${need.map(item).join("") || '<p class="soft">Nothing right now.</p>'}</div><div class="group"><h2>Watching</h2>${rest.map(item).join("") || '<p class="soft">Nothing else.</p>'}</div></div>
      <section class="panel sticky" aria-live="polite"><div class="stack"><h2>${esc(f.title)}${/^(late|blocked|moved|scope)/.test(f.id) ? ": " + esc(f.name.toLowerCase()) : ""}</h2><p>${esc(f.what)}</p></div>
      <div class="stack"><h3>${f.proof.length > 1 ? "What doesn't match" : "Where I saw it"}</h3><div class="proofs">${f.proof.map((q) => `<figure class="proof"><figcaption><b>${esc(q.tool)}</b> ${esc(q.where)}</figcaption><blockquote>${esc(q.quote)}</blockquote><figcaption style="margin-top:8px">${esc(q.who)}${q.on ? ", " + short(q.on) : ""}</figcaption></figure>`).join("")}</div></div>
      <div class="do"><h3>What I'd do</h3><p>${esc(f.plan)}</p>${f.nudge ? `<h3 style="margin-top:8px">Draft to ${esc(f.to)}</h3><p>${esc(f.nudge)}</p>` : ""}</div>
      <div class="row">${f.id.startsWith("late") && day().brief ? '<a class="btn" style="text-decoration:none" href="#decide">See the tradeoffs</a>' : ""}${f.nudge ? `<button class="btn quiet" data-copy="${esc(f.nudge)}">Copy draft</button>` : ""}</div></section></div>`;
    },
    decide() {
      const b = day().brief; if (!b) return `<div class="panel"><h2>Nothing to decide yet</h2><p>When something threatens the launch, I'll lay out your options here. Try October 14.</p><button class="btn" data-go="7">Go to October 14</button></div>`;
      const lean = b.options.find((o) => o.id === b.lean), p = pick();
      return `<div class="gapless"><div class="stack"><h2>${esc(b.title)}</h2><p>Decide by <b>${esc(b.by)}</b>.</p></div>
      <div class="stack"><h3>What moves if we wait</h3><ol class="ripple">${b.ripple.map((r) => `<li><b>${esc(r.name)}</b><s>${r.was}</s> ${r.now}</li>`).join("")}</ol></div>
      <div class="stack"><h3>Your options</h3><div class="opts">${b.options.map((o) => `<article class="opt ${p === o.id ? "on" : ""}"><div class="stack"><h3>${esc(o.name)}</h3><p><em class="tag ${o.late > 0 ? "High" : "ok"}">${o.when}</em></p><dl><div><dt>You give up</dt><dd>${esc(o.gives)}</dd></div><div><dt>Who's affected</dt><dd>${esc(o.who)}</dd></div><div><dt>Biggest risk</dt><dd>${esc(o.risk)}</dd></div><div><dt>Easy to undo?</dt><dd>${esc(o.undo)}</dd></div><div><dt>Confidence</dt><dd>${esc(o.confidence)}. <span style="font-weight:400">${esc(o.why)}.</span></dd></div></dl></div><button class="btn ${p === o.id ? "" : "quiet"}" data-pick="${o.id}" aria-pressed="${p === o.id}">${p === o.id ? "Picked" : "Pick this"}</button></article>`).join("")}</div></div>
      <div class="panel"><div class="stack"><h3>What I don't know</h3><p>${esc(b.unknown)}</p></div><div class="stack"><h3>What I'd lean toward</h3><p>${esc(lean.name)}. ${esc(b.why)}</p></div>${p ? '<div class="row"><a class="btn" style="text-decoration:none" href="#updates">See the updates</a><button class="btn quiet" data-pick="">Change my mind</button></div>' : ""}</div></div>`;
    },
    updates() {
      const x = day(), T = { director: ["Director", "Director update"], team: ["Juniors and team", "Week ahead"], leads: ["Leads", "Risk check"], morning: ["You", "Morning brief"], nudges: ["Follow-ups", "Follow-ups"] };
      const key = `${st.d}:${st.tab}:${pick() || ""}`, src = st.tab === "nudges" ? x.nudges.map((n) => `To ${n.to}:\n${n.text}`).join("\n\n") || "Nobody owes anything today." : typeof x.drafts[st.tab] === "string" ? x.drafts[st.tab] : x.drafts[st.tab][pick() || "none"];
      const text = st.edits[key] ?? src, job = BRAIN.jobs.find((j) => j.name === T[st.tab][1]), v = voice(text);
      return `<div class="gapless"><div class="stack"><h2>Same news, different reader</h2><div class="tabs">${Object.entries(T).map(([k, q]) => `<button data-tab="${k}" aria-pressed="${k === st.tab}">${q[0]}</button>`).join("")}</div></div>
      <div class="split" style="grid-template-columns:${innerWidth > 900 ? "7fr 5fr" : "minmax(0,1fr)"}"><div class="stack"><label class="sr" for="draft">Draft</label><textarea id="draft" data-key="${key}">${esc(text)}</textarea><div class="row"><button class="btn" id="approve">${st.sent[key] ? "Copied. Copy again" : "Approve and copy"}</button><span class="soft">I never send anything myself.</span></div></div>
      <div class="stack"><div class="panel"><h3>Does it sound like me?</h3><div id="voice">${voiceHtml(v)}</div></div><div class="panel"><h3>When I write this</h3><p>${when(job)}</p></div></div></div>
      <div class="panel"><h2>My schedule</h2><div class="scroll"><table><thead><tr><th>What</th><th>For</th><th>When</th></tr></thead><tbody>${BRAIN.jobs.map((j) => `<tr><th scope="row">${esc(j.name)}</th><td>${esc(j.for)}</td><td>${when(j)}</td></tr>`).join("")}<tr><th scope="row">Heads up</th><td>You</td><td>Right away, if the launch date, privacy, legal, or safety is in danger, a decision is due within a day, or a leader is waiting</td></tr></tbody></table></div></div></div>`;
    },
    logs() {
      const x = day(), mine = pick() ? [{ on: short(D[st.pickDay].day), what: x.brief.options.find((o) => o.id === pick()).name, where: "Your call" }] : [];
      return `<div class="gapless"><div class="panel"><h2>Risks</h2><div class="scroll"><table><thead><tr><th>Level</th><th>Risk</th><th>Plan</th><th>Source</th></tr></thead><tbody>${x.findings.map((f) => `<tr><td><em class="tag ${f.level}">${f.level}</em></td><th scope="row">${esc(f.name)}<br><span class="soft" style="font-weight:400">${esc(f.what)}</span></th><td>${esc(f.plan)}</td><td>${f.proof.map((q) => esc(q.tool)).filter((q, i, a) => a.indexOf(q) === i).join(", ")}</td></tr>`).join("") || '<tr><td colspan="4">No open risks.</td></tr>'}</tbody></table></div></div>
      <div class="panel"><h2>Decisions</h2><div class="scroll"><table><thead><tr><th>Date</th><th>Decision</th><th>Where</th></tr></thead><tbody>${[...x.decisions, ...mine].map((d) => `<tr><td style="white-space:nowrap">${d.on}</td><th scope="row">${esc(d.what)}</th><td>${esc(d.where)}</td></tr>`).join("")}</tbody></table></div></div></div>`;
    },
    score() {
      const c = day().score;
      return `<div class="gapless"><div class="stack"><h2>Was I right?</h2><p style="max-width:44em">Before I read anything, ${BRAIN.total} problems were hidden in this program, along with some decoys. Here's how I've done by ${short(day().day)}.</p></div><div class="panel"><div class="score"><div><b>${c.due - c.missed.length} of ${c.due}</b>problems caught so far</div><div><b>${c.flagged - c.right}</b>flagged that ${c.flagged - c.right === 1 ? "wasn't" : "weren't"} on the list</div><div><b>${day().read}</b>messages and tickets read</div></div></div>
      <div class="panel"><h2>What I missed</h2>${c.missed.length ? `<ul class="plain">${c.missed.map((m) => `<li>${esc(m)}</li>`).join("")}</ul><p class="soft">My rules don't get sarcasm, or people talking past each other. Reading with Claude is the next step, and it still has to prove it does better.</p>` : "<p>Nothing yet. Try October 23.</p>"}</div></div>`;
    },
    about() {
      return `<div class="gapless" style="max-width:860px"><div class="stack"><h2>Where this comes from</h2><p>I've been a program manager for years, and the hard part was never writing the update. It was noticing that the ticket said one thing and the people said another. I built this from the habits I picked up along the way.</p></div>
      <div class="panel"><div class="scroll"><table><thead><tr><th>Where</th><th>What I did</th><th>What it became here</th></tr></thead><tbody>
      <tr><th scope="row">Instacart</th><td>Sorted software patches by risk, so low-risk ones shipped alone and the rest went to a person</td><td>What it can do alone, and what needs my yes</td></tr>
      <tr><th scope="row">Instacart</th><td>Cut incident reviews from four weeks to two</td><td>Checking whether it was right every Friday</td></tr>
      <tr><th scope="row">Wysdom</th><td>Ran readiness gates and executive readouts for AI launches</td><td>The tradeoff brief and the director update</td></tr>
      <tr><th scope="row">Microsoft</th><td>Worked on getting learners into Azure with fewer steps</td><td>Plain next steps for people who are new</td></tr></tbody></table></div></div>
      <div class="stack"><h2>What it isn't</h2><p>It's a personal project. None of these companies used it, and nothing from them is in it.</p></div></div>`;
    },
  };
  const when = (j) => { const N = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday" }, [h, m] = j.at.split(":").map(Number); return (j.days.length === 5 ? "Every weekday" : "Every " + j.days.map((d) => N[d]).join(", ")) + ` at ${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`; };
  /* A short version of brain/voice.py */
  function voice(t) { t = t.replace(/"[^"]*"/g, ""); const out = []; for (const m of t.matchAll(/\b(?:is|are|was|were|be|been|being)\s+(\w{3,}ed|done|made|sent|given|taken|written|told)\b/gi)) if (!["blocked", "supposed", "excited", "worried", "done", "needed", "approved"].includes(m[1].toLowerCase())) out.push(`Passive: "${m[0]}". Who did it?`); if (t.includes("—")) out.push("No em dashes."); for (const w of ["synergy", "leverage", "circle back", "deep dive", "utilize", "going forward", "alignment", "touch base", "critical", "urgent", "unfortunately"]) if (new RegExp(`\\b${w}\\b`, "i").test(t)) out.push(`I wouldn't say "${w}".`); for (const s of t.split(/(?<=[.!?:])\s+|\n/)) if (s.split(/\s+/).length > 25) out.push(`Too long: "${s.slice(0, 36)}..."`); return out; }
  const voiceHtml = (v) => (v.length ? `<ul class="plain">${v.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>` : '<p><em class="tag ok">Yes</em>Active, short, and no buzzwords. Edit the draft to test me.</p>');

  function render(focus) { deck(); $("view").innerHTML = V[st.view](); if (focus) { $("view").focus({ preventScroll: true }); } }
  const go = (n) => { st.d = Math.max(0, Math.min(D.length - 1, n)); st.sel = null; render(); };
  const copy = async (t) => { try { await navigator.clipboard.writeText(t); toast("Copied. You send it."); } catch { toast("Couldn't copy. Select the text instead."); } };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sel) { st.sel = b.dataset.sel; const y = scrollY; render(); scrollTo(0, y); document.querySelector(`[data-sel="${CSS.escape(st.sel)}"]`)?.focus({ preventScroll: true }); if (innerWidth <= 900) document.querySelector(".panel").scrollIntoView({ block: "start" }); }
    else if ("pick" in b.dataset) { st.pick = b.dataset.pick || null; st.pickDay = st.d; render(); toast(st.pick ? "Got it. I rewrote the updates." : "Okay, back to undecided."); }
    else if (b.dataset.tab) { st.tab = b.dataset.tab; render(); document.querySelector(`[data-tab=${st.tab}]`).focus(); }
    else if (b.dataset.go) go(+b.dataset.go); else if (b.dataset.copy) copy(b.dataset.copy);
    else if (b.id === "approve") { const t = $("draft"); st.sent[t.dataset.key] = 1; copy(t.value); b.textContent = "Copied. Copy again"; }
    else if (b.id === "prev") go(st.d - 1); else if (b.id === "next") go(st.d + 1);
  });
  document.addEventListener("input", (e) => { if (e.target.id === "draft") { st.edits[e.target.dataset.key] = e.target.value; $("voice").innerHTML = voiceHtml(voice(e.target.value)); } });
  $("day").innerHTML = D.map((x, i) => `<option value="${i}">${long(x.day)}</option>`).join(""); $("day").onchange = (e) => go(+e.target.value);
  const route = () => { const v = location.hash.slice(1); st.view = VIEWS[v] ? v : "today"; render(true); scrollTo(0, 0); };
  addEventListener("hashchange", route); route();
})();
