"""Answer questions from what's been read. If nothing covers it, say so instead of guessing."""
from __future__ import annotations

import re

from . import days

SKIP = set("a an the is are was were be do does did what when who why how which where to of on in for and or if it we i you my our me us they about with will can could should there any this that has have had get got s re much many".split())


def src(x: dict) -> dict:
    return {"id": x["id"], "tool": x["tool"], "quote": x["quote"], "who": x["who"]}


def _launch(s):
    if not s["brief"]:
        return f"Yes, we're on track for {days.short(s['launch'])}. I don't see anything that moves it.", []
    path = " Then ".join(f"{r['name'].lower()} moves to {days.short(r['now'])}." for r in s["brief"]["ripple"])
    return f"Not if nothing changes. We'd launch {days.short(s['likely'])}. First, {path}", [src(x) for x in s["brief"]["proof"]]


def _risk(s):
    top = [f for f in s["findings"] if f["level"] == "High"][:3]
    return ("\n".join(f"{n}. {f['what']}" for n, f in enumerate(top, 1)), [src(f["proof"][-1]) for f in top]) if top else ("No big ones right now.", [])


def _owner(s):
    got = [f for f in s["findings"] if f["kind"] == "no_owner"]
    return ("\n".join(f["what"] for f in got), [src(f["proof"][0]) for f in got]) if got else ("Everything I've read has an owner.", [])


def _meeting(s):
    if not s["upcoming"]:
        return "I don't see any meetings in the next seven days.", []
    m = s["upcoming"][0]
    return f"{m['title']}, {days.say(m['start'].date())} at {m['start']:%-I:%M%p}." + (" Raise these:\n" + "\n".join(f"- {a}" for a in m["asks"]) if m["asks"] else " Nothing to raise."), []


def _decided(s):
    got = s["decisions"]
    return ("\n".join(f"{days.short(d['on'])}: {d['what']}" for d in got), [{"id": d["id"], "tool": "Meeting notes", "quote": d["what"], "who": d["where"]} for d in got]) if got else ("Nothing yet.", [])


def _person(n):
    def answer(s):
        x = next(q for q in s["people"] if q["name"] == n)
        out = [f"{n} is working on {', '.join(x['work']).lower()}." if x["work"] else f"{n} doesn't have open tickets."]
        fl = [f for f in s["findings"] if f["id"] in x["flags"]]
        out += [f["what"] for f in fl[:3]]
        out += [f"{n} promised: \"{q['what']}\" ({q['state'].lower()})" for q in x["promises"]]
        return "\n".join(out), [src(f["proof"][-1]) for f in fl[:3]]
    return answer


def _item(i):
    def answer(s):
        x = next(q for q in s["plan"] if q["id"] == i)
        late = f" It'll likely land {days.short(x['likely'])}." if x["likely"] > x["due"] else ""
        fl = [f for f in s["findings"] if f["item"] == i and f["kind"] != "no_owner"]
        return f"The tracker says {x['status'].lower()}, due {days.short(x['due'])}.{late}" + "".join(f" {f['what']}" for f in fl[:2]), [src(y) for f in fl[:2] for y in f["proof"]]
    return answer


def questions(s: dict) -> list[tuple[str, str, object]]:
    """(suggestion, pattern, answer). The first pattern that matches wins, so specific ones go first."""
    p = s["program"]
    named = [(f"What's going on with {x['name'].lower()}?", "|".join([re.escape(x["name"].lower()), x["id"].lower(), *map(re.escape, x["words"])]), _item(i)) for i, x in p["items"].items() if i != "GO"]
    folks = [(f"What does {q['name']} need?", rf"\b{re.escape(q['name'].lower())}\b", _person(q["name"])) for q in s["people"]]
    return [*named, *folks, ("Will we launch on time?", r"on time|late\b|on track|launch date|when.*launch|slip", _launch), ("What are the biggest risks?", r"\brisks?\b|worr(y|ied)|keep.*up at night", _risk),
            ("What has no owner?", r"no owner|nobody|no one|unowned|who owns", _owner), ("What's my next meeting?", r"\bmeetings?\b|\bprep\b", _meeting), ("What have we decided?", r"\bdecid|\bdecisions?\b", _decided)]


SUGGEST = ("Will we launch on time?", "What are the biggest risks?", "What has no owner?", "What does Sam need?", "What's my next meeting?", "What have we decided?")


def search(q: str, s: dict) -> list[dict]:
    words = {w for w in re.findall(r"[a-z0-9]+", q.lower()) if w not in SKIP and len(w) > 2}
    hits = [(len(words & set(re.findall(r"[a-z0-9]+", r["text"].lower()))), r) for r in s["feed"]]
    need = max(1, (len(words) + 1) // 2)
    return [r for n, r in sorted(hits, key=lambda x: -x[0]) if n >= need][:3] if words else []


def ask(q: str, s: dict) -> dict:
    for _, pattern, fn in questions(s):
        if re.search(pattern, q.lower()):
            text, sources = fn(s)
            return {"answer": text, "sources": sources, "known": True}
    hits = search(q, s)
    if hits:
        return {"answer": "Here's the closest thing I've read.", "sources": [{"id": r["id"], "tool": r["tool"], "quote": r["text"], "who": r["who"]} for r in hits], "known": True}
    return {"answer": "I don't know. Nothing I've read covers that, and I'd rather not guess.", "sources": [], "known": False}


