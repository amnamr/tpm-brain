"""Get ready for what's coming up."""
from __future__ import annotations

from datetime import timedelta

ASK = {"blocked": "{owner}, what's really going on with {name}, and what do you need?", "late": "Is the new date for {name} firm? What could pull it in?", "no_owner": "Who's taking this? {quote}", "moved": "Why did {name} move, and what else does it touch?",
       "scope": "Do we all agree to add {name}? What comes out?", "wrong_launch": "{owner}, did you correct the launch date?", "question": "You still owe an answer on this: {quote}", "decision": "{quote}", "promise": "{owner}, how's this going? {quote}"}


def linked(e: dict, found: list[dict], p: dict) -> list[dict]:
    """Flags that belong in this meeting: about its topic, or waiting on someone who'll be there."""
    everything = "GO" in e["about"]
    leader = any(p["people"].get(x, {}).get("kind") == "leader" for x in e["people"])
    out = []
    for f in found:
        on_topic = f["item"] in e["about"]
        here = f.get("owner") in e["people"] and len(e["about"]) > 1
        if f["kind"] in ("question", "decision"):
            if leader:
                out.append(f)
        elif on_topic or here or (everything and f["level"] == "High"):
            out.append(f)
    return out[:4]


def prep(e: dict, events: list[dict], found: list[dict], p: dict) -> dict:
    flags = linked(e, found, p)
    warn = []
    clash = next((x for x in events if x is not e and x["start"] < e["end"] and e["start"] < x["end"]), None)
    if clash:
        warn.append(f"Clashes with {clash['title']}")
    for i in e["about"]:
        owner = p["tickets"].get(i, {}).get("owner")
        if owner and owner not in e["people"] and len(e["about"]) == 1:
            warn.append(f"{owner} owns this and isn't invited")
    finished = [p["tickets"][i]["status"] == "Done" for i in e["about"] if i in p["tickets"]]
    if finished and all(finished) and not flags:
        warn.append("The work is already done, so you could skip it")
    elif not flags and "GO" not in e["about"] and len(e["people"]) > 2:
        warn.append("Nothing's open, so it could be a message")
    asks = [ASK[f["kind"]].format(owner=f.get("owner") or "Who", name=(f["name"] or "this").lower(), quote=f"\"{f['proof'][-1]['quote']}\"") for f in flags]
    return {"id": e["id"], "title": e["title"], "start": e["start"], "end": e["end"], "people": e["people"], "goal": e["goal"], "asks": list(dict.fromkeys(asks)), "warn": warn, "flags": [f["id"] for f in flags]}


def upcoming(p: dict, found: list[dict], days: int = 7) -> list[dict]:
    soon = [e for e in p["calendar"] if p["now"] < e["start"] <= p["now"] + timedelta(days=days)]
    return [prep(e, p["calendar"], found, p) for e in soon]


def recent(p: dict, claims: list[dict], days: int = 7) -> list[dict]:
    """Meetings that just happened, and what came out of them."""
    out = []
    for e in p["calendar"]:
        if e["end"] <= p["now"] and p["now"] - e["end"] <= timedelta(days=days):
            got = [c for c in claims if e.get("notes") and c["source"] == e["notes"]]
            out.append({"id": e["id"], "title": e["title"], "start": e["start"], "notes": bool(e.get("notes")), "decided": [c["quote"] for c in got if c["kind"] == "decided"],
                        "todo": list(dict.fromkeys(c["quote"] for c in got if c["kind"] in ("no_owner", "promise", "choose")))})
    return out[::-1]
