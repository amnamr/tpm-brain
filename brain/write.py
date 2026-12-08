"""Say the same thing to different people."""
from __future__ import annotations

from . import days

FIX = {"blocked": ("{owner}, can you update the ticket and tell me what you need?", "update the ticket for {name}"), "late": ("{owner} will ask the vendor for a firm date today.", "ask the vendor for a firm date"),
       "no_owner": ("I'll find an owner today.", "find an owner"), "moved": ("I'll ask {owner} why it moved.", "tell me why the date moved"), "scope": ("I'll ask {owner} to pause it until we agree.", "pause it until we agree"),
       "wrong_launch": ("{owner}, please send a quick correction.", "correct the date"), "question": ("I'll get Dana an answer today.", "answer Dana"), "promise": ("I'll check in with {owner} today.", "share what you promised"), "decision": ("I'll send Dana the options now.", "get a decision")}


def plan_for(f: dict) -> str:
    return FIX[f["kind"]][0].format(owner=f.get("owner") or "I", name=f["name"])


def label(f: dict) -> str:
    return f["name"] if f["name"] and f["kind"] not in ("no_owner", "question", "decision", "wrong_launch", "promise") else f["title"]


def director(s: dict) -> str:
    """Biggest risk and my plan, first."""
    b, pick = s["brief"], s.get("picked")
    out = []
    if b:
        o = next((x for x in b["options"] if x["id"] == pick), None)
        out.append(f"Biggest risk: {b['name'].lower()}. If we do nothing, we launch on {days.short(s['likely'])}, {b['options'][-1]['when']}.")
        if o and pick != "wait":
            out.append(f"My plan: {lower(o['name'])}. We launch {days.short(o['launch'])}. The cost: {lower(o['gives'])}.")
        elif pick == "wait":
            out.append("My plan: wait for the vendor and accept the new date.")
        else:
            lean = next(x for x in b["options"] if x["id"] == b["lean"])
            out.append(f"What I'm leaning toward: {lower(lean['name'])}. {b['lean_why']} I'll decide by {b['by']:%A}.")
    elif s["findings"] and s["findings"][0]["level"] != "Low":
        f = s["findings"][0]
        out.append(f"Biggest risk: {lower(label(f))}. {f['what']}\nMy plan: {plan_for(f)}")
    else:
        out.append(f"No big risks this week. We're on track for {days.short(s['launch'])}.")
    need = [f for f in s["findings"] if f["kind"] in ("decision", "question")]
    if any(f["kind"] == "decision" for f in need):
        out.append("What I need from you: " + " ".join(f["proof"][0]["quote"].replace("Dana needs to", "please") for f in need if f["kind"] == "decision"))
    for f in need:
        if f["kind"] == "question":
            out.append(f"I owe you an answer on this one: \"{f['proof'][0]['quote']}\" I'll have it today.")
    return "\n\n".join(out)


def lower(t: str) -> str:
    return t[:1].lower() + t[1:].rstrip(".")


def team(s: dict) -> str:
    """The next step, why it matters, and when to ask for help. Written so someone new can follow it."""
    b, out = s["brief"], ["Hey team, here's what matters most this week."]
    if b:
        pick = next((x for x in b["options"] if x["id"] == s.get("picked")), None)
        owner = next((f.get("owner") for f in s["findings"] if f["kind"] == "late"), None) or "I"
        if pick and pick["id"] == "cut":
            out.append(f"We're going to {lower(pick['name'])}. {owner}, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.")
        elif pick and pick["id"] == "backup":
            out.append(f"We're going to {lower(pick['name'])}. {owner}, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.")
        elif pick:
            out.append(f"We're now aiming for {days.short(pick['launch'])}. {owner}, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.")
        else:
            out.append(f"{owner}, please ask the vendor for a firm date today.\nWhy: we can't test {b['name'].lower()} until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.")
    mine = [f for f in s["findings"] if f["kind"] in ("blocked", "moved", "scope") and f.get("owner") and f["kind"] != "late" and not (b and f["item"] == b["item"])]
    mine = list({f["owner"]: f for f in reversed(mine)}.values())[::-1][:3]        # one ask per person
    for f in mine:
        out.append(f"{f['owner']}, please {FIX[f['kind']][1].format(name=f['name'].lower())}{' (' + f['name'].lower() + ')' if f['kind'] != 'blocked' else ''}.\nWhy: {WHY[f['kind']]}")
    if len(out) == 1:
        out.append(f"Everything's on track for {days.short(s['launch'])}. If something feels off, tell me early. I'd rather know.")
    return "\n\n".join(out)


WHY = {"blocked": "people plan around the ticket, so it needs to match what's really happening.", "moved": "other work may depend on that date.", "scope": "every extra thing takes time from testing."}


def leads(s: dict) -> str:
    ch = s["changes"]
    out = []
    for word, fs in (("New", ch["new"]), ("Worse", ch["worse"]), ("Better", ch["better"])):
        out += [f"{word}: {lower(label(f))}. {f['what']}" for f in fs]
    out += [f"Closed: {lower(label(f))}." for f in ch["closed"]]
    return "\n\n".join(out) if out else "Nothing changed since the last risk check."


def morning(s: dict) -> str:
    n, stop = s["findings"], [f for f in s["findings"] if f["interrupt"]]
    if not n:
        return f"Quiet morning. We're on track for {days.short(s['launch'])}."
    out = [f"{len(stop)} {'thing needs' if len(stop) == 1 else 'things need'} you. {len(n) - len(stop)} can wait." if stop else f"Nothing needs you right now. I'm watching {len(n)}."]
    out += [f"- {label(f)}: {f['what']}" for f in stop]
    return "\n".join(out)


def nudges(s: dict) -> list[dict]:
    """Private messages. Work out the impact first, then say it kindly."""
    out = []
    for f in s["findings"]:
        o = f.get("owner")
        if not o or f["kind"] not in ("blocked", "late", "moved", "wrong_launch", "scope", "promise"):
            continue
        if any(x["to"] == o and x["item"] == f["item"] for x in out):
            continue
        if f["kind"] == "late":
            text = f"Hey {o}, I saw the vendor's new date. It'd push launch to {days.short(s['likely'])}. Can you ask them if it's firm? Happy to jump in if they go quiet."
        elif f["kind"] == "blocked":
            text = f"Hey {o}, sounds like {f['name'].lower()} is stuck, but the ticket says {f['proof'][0]['quote'].split(': ')[1].split(',')[0].lower()}. What do you need? I can help clear it."
        elif f["kind"] == "moved":
            text = f"Hey {o}, I noticed {f['name'].lower()} moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
        elif f["kind"] == "promise":
            text = f"Hey {o}, how's this one going? \"{f['proof'][0]['quote']}\" If the date changed, that's fine. I just want to plan around it."
        elif f["kind"] == "scope":
            text = f"Hey {o}, can you pause \"{f['name']}\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
        else:
            text = f"Hey {o}, quick one. Launch is {days.short(s['launch'])}, and your email says a different day. Can you send them a correction?"
        out.append({"to": o, "item": f["item"], "about": f["id"], "text": text})
    return out


def friday(s: dict) -> str:
    c = s["score"]
    if not c["flagged"]:
        return "I haven't flagged anything yet, so there's nothing to check."
    lines = [f"I've flagged {c['flagged']} {'problem' if c['flagged'] == 1 else 'problems'} so far. {c['right']} {'was' if c['right'] == 1 else 'were'} real."]
    if c["missed"]:
        lines.append(f"I missed {len(c['missed'])}:")
        lines += [f"- {m}" for m in c["missed"]]
    return "\n".join(lines)
