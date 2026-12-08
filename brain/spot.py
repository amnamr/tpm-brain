"""Compare what people say with what the trackers say, and flag what doesn't match."""
from __future__ import annotations

from datetime import datetime, time, timedelta

from . import days, forecast, reader

TITLES = {"blocked": "Says on track, but it's stuck", "late": "Won't make its date", "no_owner": "Nobody owns this", "moved": "Date moved quietly", "scope": "Added without approval",
          "wrong_launch": "Someone has the wrong launch date", "question": "A leader is waiting for an answer", "decision": "Decision due soon", "promise": "A promise came due"}


def name(p: dict, i: str | None) -> str:
    if i in p["items"]:
        return p["items"][i]["name"]
    return p["tickets"][i]["title"] if i in p["tickets"] else ""


def evidence(c: dict) -> dict:
    return {"tool": c["tool"], "where": c["where"], "who": c["who"], "on": c["at"].date().isoformat(), "quote": c["quote"], "id": c["source"]}


def tracker(t: dict) -> dict:
    due = f", due {days.short(datetime.fromisoformat(t['due']).date())}" if t["due"] else ""
    return {"tool": t["tool"], "where": t["id"], "who": t["owner"] or "No owner", "on": "", "quote": f"{t['title']}: {t['status']}{due}", "id": t["id"]}


def lateness(claims: list[dict], p: dict) -> dict:
    """Vendor promises that start work too late to hit its date. The newest promise wins."""
    newest = {}
    for c in claims:
        if c["kind"] == "promised" and c["item"] in p["items"]:
            newest[c["item"]] = c
    return {i: c for i, c in newest.items() if days.shift(c["when"], p["items"][i]["days"]) > p["items"][i]["due"]}


def promises(p: dict, claims: list[dict]) -> list[dict]:
    """Everything someone said they'd do by a date. A newer promise about the same work replaces the old one."""
    out = []
    mine = [c for c in claims if c["kind"] == "promise"]
    for c in mine:
        newer = any(x["item"] and x["item"] == c["item"] and x["at"] > c["at"] and x.get("when") and x["who"] == c["who"] for x in claims if x["kind"] in ("promise", "promised"))
        done = any(m["who"] == c["by"] and m["at"] > c["at"] and reader.KEPT.search(m["text"]) for m in p["messages"])
        state = "Replaced" if newer else "Kept" if done else "Overdue" if c["when"] < p["now"].date() else "Open"
        out.append({"who": c["by"], "what": c["quote"], "by": c["when"], "state": state, "where": c["where"], "tool": c["tool"], "claim": c})
    return out


def spot(p: dict, claims: list[dict]) -> list[dict]:
    now, found = p["now"], []

    def add(kind, key, item, what, proof, sensitive=False, **more):
        found.append({"id": f"{kind}:{key}", "kind": kind, "key": key, "item": item, "title": TITLES[kind], "name": name(p, item), "what": what, "proof": proof, "sensitive": sensitive, **more})

    # stuck work that a tracker calls fine
    for i, t in p["tickets"].items():
        talk = [c for c in claims if c["item"] == i and c["kind"] in ("blocked", "clear")]
        if talk and talk[-1]["kind"] == "blocked" and t["status"] not in ("Done", "Blocked", "At risk"):
            c = talk[-1]
            add("blocked", i, i, f"{t['tool']} says {name(p, i)} is {t['status'].lower()}, but {c['who']} says it's stuck.", [tracker(t), evidence(c)], c["sensitive"], owner=t["owner"])

    late = lateness(claims, p)
    for i, c in late.items():
        t = p["tickets"].get(i)
        if t and t["status"] == "Done":
            continue
        ends = days.shift(c["when"], p["items"][i]["days"])
        add("late", i, i, f"{c['who']} promised {days.short(c['when'])}. With {p['items'][i]['days']} days of work after that, it lands {days.short(ends)} instead of {days.short(p['items'][i]['due'])}.",
            ([tracker(t)] if t else []) + [evidence(c)], owner=t and t["owner"])

    # promises with nobody attached. Off-topic channels don't count
    for c in claims:
        if c["kind"] == "no_owner" and c["where"] != "#random":
            answered = any(m.get("thread") == c["source"] and reader.TAKEN.search(m["text"]) for m in p["messages"])
            repeat = c["item"] and any(f["kind"] == "no_owner" and f["item"] == c["item"] for f in found)
            if repeat:
                next(f for f in found if f["kind"] == "no_owner" and f["item"] == c["item"])["proof"].append(evidence(c))
            elif not answered:
                add("no_owner", c["source"], c["item"], f"\"{c['quote']}\" There's no name or date on it.", [evidence(c)], c["sensitive"])
    for i, t in p["tickets"].items():
        if not t["owner"] and t["status"] != "Done":
            add("no_owner", i, i, f"{t['title']} has a ticket but no owner.", [tracker(t)])

    agreed = {i for c in claims if c["kind"] == "decided" for i in reader.TICKET.findall(c["quote"])}
    for i, t in p["tickets"].items():
        if t["due"] and t["first_due"] and t["due"] > t["first_due"] and i not in agreed:
            a, b = (datetime.fromisoformat(x).date() for x in (t["first_due"], t["due"]))
            add("moved", i, i, f"{t['title']} went from {days.short(a)} to {days.short(b)}, and I can't find anyone agreeing to it.", [tracker(t)], owner=t["owner"])
        if i not in p["items"] and t["owner"] and datetime.fromisoformat(t["added"]).date() > p["kickoff"] and i not in agreed:
            add("scope", i, i, f"{t['owner']} now has {t['title'].lower()} to do, but nobody approved it.", [tracker(t)], owner=t["owner"])

    for c in claims:
        if c["kind"] == "launch_date" and c["when"] != p["launch"]:
            add("wrong_launch", c["source"], "GO", f"{c['who']} said {days.short(c['when'])}. The plan says {days.short(p['launch'])}.", [evidence(c)], owner=c["who"])
        if c["kind"] == "question":
            replied = any(m.get("thread") == c["source"] for m in p["messages"])
            if not replied and now - c["at"] >= timedelta(hours=24):
                add("question", c["source"], c["item"], f"{c['who']} asked on {c['at']:%A}, and nobody has answered.", [evidence(c)], c["sensitive"])
        if c["kind"] == "choose" and c["when"]:
            left = datetime.combine(c["when"], time(17)) - now
            picked = any(d["kind"] == "decided" and d["at"] > c["at"] and d["who"] in (c["who"], "Notes") and d["item"] and d["item"] == c["item"] for d in claims)
            if timedelta() <= left <= timedelta(hours=26) and not picked:
                add("decision", c["source"], c["item"], f"Due {days.say(c['when'])}. {c['quote']}", [evidence(c)], c["sensitive"])

    for q in promises(p, claims):
        if q["state"] == "Overdue":
            c = q["claim"]
            add("promise", c["source"], c["item"], f"{q['who']} said this would happen by {days.short(c['when'])}, and I don't see it yet.", [evidence(c)], c["sensitive"], owner=q["who"])

    starts = {i: c["when"] for i, c in late.items() if any(f["id"] == f"late:{i}" for f in found)}
    for f in found:
        f["slips"] = days.between(p["launch"], forecast.launch(p, {f["item"]: starts[f["item"]]})) if f["kind"] == "late" else 0
        f["level"] = level(f)
        f["interrupt"] = why_interrupt(f)
    return sorted(found, key=lambda f: ({"High": 0, "Medium": 1, "Low": 2}[f["level"]], -f["slips"], f["id"]))


def level(f: dict) -> str:
    if f["slips"] > 0 or f["sensitive"] or f["kind"] == "decision":
        return "High"
    return "Low" if f["kind"] == "scope" or (f["kind"] == "no_owner" and f["key"] in (f["item"],)) else "Medium"


def why_interrupt(f: dict) -> str | None:
    """The only four things allowed to break the schedule."""
    if f["slips"] > 0:
        return "The launch date is in danger"
    if f["sensitive"]:
        return "It's a privacy, legal, or safety problem"
    if f["kind"] == "decision":
        return "A decision is due within a day"
    return "A leader is waiting for an answer" if f["kind"] == "question" else None
