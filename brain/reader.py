"""Turn messages into claims: who said what about which piece of work.

This reader uses plain rules, so it's free, private, and gives the same answer every time. It misses sarcasm
and subtext. claude_reader.py can do better at that. Either way, trust() checks every claim against its source.
"""
from __future__ import annotations

import re

from . import days

BLOCKED = re.compile(r"waiting (on|for)|\bblocked (on|by)|\bstuck\b|\bcan't (start|test|ship|finish|launch)|\bno word from|\bheld up|\bhasn't (moved|sent|arrived)", re.I)
CLEAR = re.compile(r"\bunblocked\b|\bno longer blocked|\bback on\b|\b(is|are) (done|merged|fixed)\b|\bgot the\b", re.I)
NOBODY = re.compile(r"\b(someone|somebody) (needs? to|should|has to)\b|\bno one has\b|\bwho('s| is) (going to )?(own|owning|writing|doing)", re.I)
TAKEN = re.compile(r"\bI('ll| can| will) (take|do|write|own|grab)|\bI've got (it|this)|\bon it\b", re.I)
DECIDED = re.compile(r"\b(decided to|agreed to|approved)\b", re.I)
CHOOSE = re.compile(r"\b(needs? to|has to|must) (pick|choose|decide|approve|sign off)", re.I)
PROMISE = re.compile(r"\b(?:I'll|I will|[Ww]e'll|([A-Z][a-z]+) will) (?!be\b|not\b)\w+", re.M)
KEPT = re.compile(r"\b(sent|shared|done|finished|posted|shipped)\b", re.I)
SENSITIVE = re.compile(r"\bprivacy|\blegal\b|\bsafety\b|\btoxic\b|\bunsafe\b|\bretention\b|\bpersonal data|\bharm", re.I)
TICKET = re.compile(r"\b[A-Z]{2,5}-\d+\b")


def sentences(text: str) -> list[str]:
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]


def about(text: str, p: dict) -> str | None:
    """Which piece of work is this about? A ticket number first, then the words people use for it."""
    m = TICKET.search(text)
    if m:
        return m.group(0)
    low = text.lower()
    return next((i["id"] for i in p["items"].values() if any(w in low for w in i["words"])), None)


def classify(text: str, has_item: bool) -> list[str]:
    kinds = []
    if CLEAR.search(text):
        return ["clear"]
    if BLOCKED.search(text) and has_item:
        kinds.append("blocked")
    if NOBODY.search(text):
        kinds.append("no_owner")
    if DECIDED.search(text):
        kinds.append("decided")
    if CHOOSE.search(text):
        kinds.append("choose")
    return kinds


def read(p: dict) -> list[dict]:
    out = []
    for m in p["messages"]:
        # sentences in one message are usually about the same thing, but meeting notes jump around
        whole = about(m["text"], p) if m["tool"] != "Meeting notes" else None
        for s in sentences(m["text"]):
            item = about(s, p) or whole
            when = days.find(s, m["at"].date())
            for kind in classify(s, item is not None):
                out.append(claim(kind, m, s, item, when))
            if when and item and m["tool"] == "Email" and p["people"].get(m["who"], {}).get("kind") == "vendor":
                out.append(claim("promised", m, s, item, when))
            m_p = PROMISE.search(s)
            if when and m_p:
                who = m_p.group(1) if m_p.group(1) in p["people"] else m["who"] if not m_p.group(1) else None
                if who in p["people"]:
                    out.append({**claim("promise", m, s, item, when), "by": who})
            if when and re.search(r"\blaunch\b", s, re.I) and "choose" not in classify(s, True) and "decided" not in classify(s, True):
                out.append(claim("launch_date", m, s, "GO", when))
            if s.endswith("?") and p["people"].get(m["who"], {}).get("kind") == "leader":
                out.append(claim("question", m, s, item, when))
    return out


def claim(kind, m, quote, item, when) -> dict:
    return {"kind": kind, "item": item, "when": when, "quote": quote, "source": m["id"], "who": m["who"], "at": m["at"], "where": m["where"], "tool": m["tool"],
            "sensitive": bool(SENSITIVE.search(m["text"]))}


def trust(claims: list[dict], p: dict) -> tuple[list[dict], list[str]]:
    """Drop any claim that isn't word for word in its source, or that's about work that doesn't exist."""
    by_id = {m["id"]: m for m in p["messages"]}
    good, bad = [], []
    for c in claims:
        src = by_id.get(c.get("source"))
        if not src or not c.get("quote") or c["quote"] not in src["text"]:
            bad.append(f"{c.get('kind')}: the quote isn't in {c.get('source')}")
        elif c.get("item") and c["item"] not in p["items"] and c["item"] not in p["tickets"]:
            bad.append(f"{c['kind']}: {c['item']} doesn't exist")
        else:
            # the source decides who said it, when and where. The reader only gets to point
            if c["kind"] == "promise" and (c.get("by") not in p["people"] or not c.get("when")):
                bad.append("promise: no person or date")
                continue
            good.append({**c, "who": src["who"], "at": src["at"], "where": src["where"], "tool": src["tool"], "sensitive": bool(SENSITIVE.search(src["text"]))})
    return good, bad
