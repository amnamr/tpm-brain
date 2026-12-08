/* The portfolio page. Everything it shows came from brain/orchestrator.py, saved in data.js. */
function Portfolio(P, { esc, short, date, days, redraw, go, toast }) {
  const key = Object.fromEntries(P.programs.map((p) => [p.id, p]));
  const st = { pick: null, again: null, ran: {}, shown: 0, playing: null }; /* pick = {d, plan}, again = the plan picked after it broke */
  let timer;
  const stop = () => { clearTimeout(timer); if (st.playing) { st.ran[st.playing] = 1; st.playing = null; } };
  const tag = (n) => `<em class="tag ${n ? "High" : "ok"}">${n ? `${n} day${n === 1 ? "" : "s"} late` : "On time"}</em>`;

  /* What's going on today: nothing picked, a plan that's holding, or a plan that broke */
  function now(d) {
    const p = st.pick && d >= st.pick.d ? st.pick.plan : null;
    if (!p) return { mode: "open", run: P.days[d], id: `${d}`, show: P.days[d].now };
    if (st.again && d >= st.again.d) return { mode: "held", plan: st.again.plan, show: st.again.plan };
    if (p.breaks && d >= p.breaks.day) return { mode: "broke", run: p.breaks, id: `${d}:again`, show: p.breaks.now, plan: p };
    return { mode: "held", plan: p, show: p };
  }
  const headline = (d) => { const n = now(d); return n.mode === "held" ? (Object.values(n.show.late).some(Boolean) ? "Your plan is holding, but not every launch is on time." : "Your plan lands everything on time.") : n.mode === "broke" ? "Your plan stopped working." : n.run.title; };
  const alert = (d) => { const n = now(d); return n.mode === "broke" ? "!" : n.mode === "open" ? Object.values(n.show.late).filter(Boolean).length : 0; };

  function team(d, n) {
    const a = Math.min(+date("2026-10-12"), +date(days[d].day)), z = +date("2026-11-20"), at = (s) => Math.max(0, Math.min(100, ((+date(s) - a) / (z - a)) * 100));
    const weeks = ["2026-10-12", "2026-10-19", "2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16"], was = Object.fromEntries(P.days[0].now.bars.map((b) => [b.id, b]));
    const bars = n.show.bars.filter((b) => b.end > days[d].day), who = [...new Set(bars.map((b) => b.who))].map((w) => [w, bars.filter((b) => b.who === w)]).sort((x, y) => new Set(y[1].map((b) => b.program)).size - new Set(x[1].map((b) => b.program)).size || y[1].length - x[1].length);
    return `<div class="panel"><div class="stack"><h2>One team, three launches</h2><div class="t-key">${P.programs.map((p) => `<span class="k-${p.id}">${p.name}</span>`).join("")}<span class="mv">Not the original plan</span></div></div><div class="scroll"><div class="team"><div class="t-row t-head"><b></b><div class="t-lane">${weeks.map((w) => `<span style="left:${at(w)}%">${short(w)}</span>`).join("")}</div></div>${who.map(([w, bs]) => `<div class="t-row"><b>${esc(w)}</b><div class="t-lane"><u style="left:${at(days[d].day)}%"></u>${bs.map((b) => { const o = was[b.id], moved = o && (o.end !== b.end || o.start !== b.start || o.who !== b.who); return `<i class="k-${b.program} ${moved ? "moved" : ""}" title="${esc(key[b.program].name)}: ${esc(b.name)}, ${short(b.start)} to ${short(b.end)}" style="left:${at(b.start)}%;width:${at(b.end) - at(b.start)}%">${at(b.end) - at(b.start) > 3.4 ? esc(b.name) : ""}</i>${at(b.end) - at(b.start) > 3.4 ? "" : `<small style="left:${at(b.end) + 0.5}%">${esc(b.name)}</small>`}`; }).join("")}</div></div>`).join("")}</div></div></div>`;
  }

  /* A try and the second opinion on it read better as one step */
  function steps(trail) {
    const out = [];
    for (const t of trail) {
      const last = out[out.length - 1];
      if (t.tool === "check" && last && last.tool === "try_plan") Object.assign(last, { mark: t.good ? "yes" : "no", label: t.good ? "Helps" : "Not allowed", after: t.good ? "" : t.saw.replace(/^No\. /, "") });
      else if (t.tool === "try_plan") out.push({ tool: t.tool, mark: "meh", label: "Doesn't help", text: t.why, saw: t.saw });
      else out.push({ tool: t.tool, mark: "", label: t.tool === "look" ? "Looked" : "Asked why", text: t.why + (t.plan && t.tool === "why" ? `, if ${t.plan[0] === t.plan[0].toUpperCase() && /^(Launch|Use)/.test(t.plan) ? "we " + t.plan[0].toLowerCase() + t.plan.slice(1) : t.plan}` : ""), saw: t.saw });
    }
    return out;
  }

  function robo(n) {
    const list = steps(n.run.trail), playing = st.playing === n.id, done = st.ran[n.id], k = done ? list.length : playing ? st.shown : 0, tries = list.filter((s) => s.tool === "try_plan"), no = tries.filter((s) => s.mark === "no").length;
    const intro = n.mode === "broke" ? "I was watching the plan you picked, and something changed. I'll start from your plan and try to save it." : "I'll work out what started this, try fixes on a copy of the plan, and throw out any that break a rule. Nothing real changes until you pick.";
    return `<section class="robo" aria-label="The orchestrator"><div class="stack"><h2>${done ? `I tried ${tries.length} fixes and threw out ${tries.length - tries.filter((s) => s.mark === "yes").length}` : "The orchestrator"}</h2><p>${done ? `${no} broke a rule, and the rest that failed didn't help. Here's everything I did.` : intro}</p></div>
    ${!done && !playing ? '<button class="btn" data-robo="start">Find a way to land all three</button>' : ""}${playing ? '<button class="btn quiet" data-robo="skip">Skip to the plans</button>' : ""}
    ${k ? `<ol id="robo-log" tabindex="0" aria-label="What the orchestrator did">${list.slice(0, k).map((s) => `<li><span class="${s.mark}">${s.label}</span><div><b>${esc(s.text)}</b><p>${esc(s.saw)}${s.after ? ` <span class="no">${esc(s.after)}</span>` : ""}</p></div></li>`).join("")}</ol>` : ""}</section>`;
  }

  const ends = (p) => `<ul class="ends">${P.programs.map((q) => `<li class="k-${q.id}"><span>${q.name}, ${short(p.ends[q.id])}</span>${tag(p.late[q.id])}</li>`).join("")}</ul>`;
  function plans(n) {
    const ps = n.run.plans, best = ps[0];
    return `<div class="stack" id="plans"><h2>Your options</h2><div class="opts">${ps.map((p) => `<article class="opt"><div class="stack">${p.id === "none" ? `<h3>${esc(p.name)}</h3>` : p.steps.length > 1 ? `<ul class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : `<h3>${esc(p.steps[0])}</h3>`}${ends(p)}<dl><div><dt>You give up</dt><dd>${p.gives.map(esc).join(". ")}</dd></div></dl></div>${p.id === "none" ? (p.no.length ? `<p class="soft">${esc(p.no[0])}</p>` : "") : `<button class="btn quiet" data-plan="${p.id}">Pick this</button>`}</article>`).join("")}</div></div>
    <div class="panel"><div class="stack"><h3>What I don't know</h3><p>Whether people will say yes. I only know their work, not what else is on their plate.</p></div>${best.id !== "none" ? `<div class="stack"><h3>What I'd lean toward</h3><p>${esc(best.steps.join(". "))}. ${Object.values(best.late).some(Boolean) ? "It's the least late overall." : "Everything lands on time, and it asks the least of people."}</p></div>` : ""}</div>`;
  }

  function held(d, n) {
    const p = n.plan, b = p.breaks, first = p === st.pick.plan && !st.again;
    return `<div class="panel"><div class="stack"><h2>You picked: ${esc(p.steps.join(". "))}</h2><p>I'm watching it now. If something changes, I'll tell you and look for a new way.</p></div><div class="row">${first && b ? `<button class="btn" data-jump="${b.day}">Skip ahead to ${short(days[b.day].day)}</button>` : ""}<button class="btn quiet" data-unpick="1">Change my mind</button></div></div>
    <div class="stack"><h2>Messages for you to send</h2><div class="opts">${p.messages.map((m) => `<article class="opt"><div class="stack"><h3>To ${esc(m.to)}</h3><p style="white-space:pre-line">${esc(m.text)}</p></div><button class="btn quiet" data-copy="${esc(m.text)}">Copy</button></article>`).join("")}</div></div>`;
  }

  function view(d) {
    const n = now(d), L = n.show.late, calm = n.mode === "open" && !Object.values(L).some(Boolean);
    const news = n.mode === "broke" ? `<div class="panel"><div class="stack"><h2>What changed</h2><p>${esc(n.run.what.replace("Your plan stopped working. ", ""))}</p></div><div class="proofs">${n.run.news.map((q) => `<figure class="proof"><figcaption><b>${esc(q.tool)}</b> ${esc(q.where)}</figcaption><blockquote>${esc(q.quote)}</blockquote><figcaption style="margin-top:8px">${esc(q.who)}, ${short(q.at.slice(0, 10))}</figcaption></figure>`).join("")}</div></div>` : "";
    const why = n.mode === "open" ? `<p style="font-size:19px;max-width:46em">${esc(n.run.why)}</p>` : "";
    const progs = `<div class="progs">${P.programs.map((p) => `<article class="prog k-${p.id}"><h3>${p.name}<span>${esc(p.what)}</span></h3><p>${tag(L[p.id])}${L[p.id] ? `<s class="soft">${short(p.launch)}</s> <b>${short(n.show.ends[p.id])}</b>` : `<b>${short(p.launch)}</b>`}</p><p class="soft">${esc(p.stakes)}.</p></article>`).join("")}</div>`;
    const tail = n.mode === "held" ? held(d, n) : calm ? `<div class="panel"><h2>Nothing to fix yet</h2><p>Move to October 14 to see it go wrong.</p><button class="btn" data-jump="7">Go to October 14</button></div>` : robo(n) + (st.ran[n.id] ? plans(n) : "");
    return `<div class="gapless">${why}${progs}${news}${n.mode === "held" ? tail + team(d, n) : team(d, n) + tail}</div>`;
  }

  function play(id, total) {
    st.shown++;
    if (st.shown > total) { st.ran[id] = 1; st.playing = null; redraw(); document.querySelector("#plans")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    redraw(); const l = document.getElementById("robo-log"); if (l) l.scrollTop = l.scrollHeight;
    timer = setTimeout(() => play(id, total), st.shown < 5 ? 900 : 420);
  }
  function click(b, d) {
    const n = now(d);
    if (b.dataset.robo === "start") { if (matchMedia("(prefers-reduced-motion: reduce)").matches) { st.ran[n.id] = 1; redraw(); } else { st.playing = n.id; st.shown = 0; play(n.id, steps(n.run.trail).length); } }
    else if (b.dataset.robo === "skip") { stop(); redraw(); document.getElementById("plans")?.scrollIntoView({ block: "nearest" }); }
    else if (b.dataset.plan) { const plan = n.run.plans.find((p) => p.id === b.dataset.plan); if (n.mode === "broke") st.again = { d, plan }; else { st.pick = { d, plan }; st.again = null; } redraw(); scrollTo(0, 0); toast("Got it. I wrote the messages."); }
    else if (b.dataset.unpick) { if (st.again && d >= st.again.d) st.again = null; else st.pick = st.again = null; redraw(); }
    else if (b.dataset.jump) { go(+b.dataset.jump); scrollTo(0, 0); }
    else return false;
    return true;
  }
  return { view, click, headline, alert, stop };
}
