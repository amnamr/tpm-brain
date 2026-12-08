"""Put it all together: one snapshot of what the brain knows and thinks at a moment in time."""
from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path

from . import days, forecast, load, meetings, people, reader, sources, spot, weigh, write


def key(folder: Path) -> list[dict]:
    p = folder / "answers.json"
    return json.loads(p.read_text())["problems"] if p.exists() else []


def score(seen: set[tuple[str, str]], now: datetime, folder: Path) -> dict:
    """Against the answer key. A real program would use what actually happened."""
    due = [k for k in key(folder) if k["from"] <= now.date().isoformat()]
    want = {(k["kind"], k["about"]) for k in key(folder)}
    return {"flagged": len(seen), "right": len(seen & want), "missed": [k["what"] for k in due if (k["kind"], k["about"]) not in seen], "due": len(due)}


def snapshot(now: datetime, folder: Path = load.SAMPLE, read=reader.read, picked: str | None = None, before: list[dict] | None = None) -> dict:
    p = load.program(now, folder)
    claims, rejected = reader.trust(read(p), p)
    found = spot.spot(p, claims)
    late = {i: c for i, c in spot.lateness(claims, p).items() if any(f["id"] == f"late:{i}" for f in found)}
    starts = {i: c["when"] for i, c in late.items()}
    likely = forecast.launch(p, starts)
    brief = None
    if starts and likely > p["launch"]:
        # the one that hurts launch most
        worst = max(starts, key=lambda i: forecast.launch(p, {i: starts[i]}))
        brief = weigh.weigh(p, worst, starts[worst], next(f["proof"] for f in found if f["id"] == f"late:{worst}"))
    old = {f["id"]: f for f in before or []}
    rank = {"Low": 0, "Medium": 1, "High": 2}
    changes = {"new": [f for f in found if f["id"] not in old], "closed": [f for i, f in old.items() if i not in {x["id"] for x in found}],
               "worse": [f for f in found if f["id"] in old and rank[f["level"]] > rank[old[f["id"]]["level"]]], "better": [f for f in found if f["id"] in old and rank[f["level"]] < rank[old[f["id"]]["level"]]]}
    decisions = [{"on": c["at"].date(), "what": c["quote"], "where": c["where"], "id": c["source"]} for c in claims if c["kind"] == "decided"]
    owed = spot.promises(p, claims)
    ends = forecast.finish_dates(p, starts)
    plan = [{"id": i, "name": x["name"], "needs": x["needs"], "due": x["due"], "likely": ends[i], "days": x["days"], "owner": p["tickets"].get(i, {}).get("owner"), "status": p["tickets"].get(i, {}).get("status", "Todo"), "stuck": any(f["id"] == f"blocked:{i}" for f in found)} for i, x in p["items"].items()]
    feeds = sources.report(p, claims, found)
    old_news = {s["tool"] for s in feeds if s["stale"]}
    for f in found:
        f["stale"] = sorted({x["tool"] for x in f["proof"]} & old_news)
    extra = {"feeds": feeds, "feed": sources.feed(p, claims, found), "upcoming": meetings.upcoming(p, found), "recent": meetings.recent(p, claims), "people": people.view(p, found, claims, owed), "promises": owed, "plan": plan}
    return {**extra, "now": now, "program": p, "launch": p["launch"], "likely": likely, "findings": found, "brief": brief, "picked": picked, "changes": changes, "decisions": decisions, "rejected": rejected, "starts": starts}


def replay(until: datetime, folder: Path = load.SAMPLE, read=reader.read) -> list[dict]:
    """Live through the program one working day at a time, remembering as it goes."""
    plan = load.program(until, folder)
    out, seen, day = [], set(), plan["kickoff"]
    while day <= until.date():
        if days.is_workday(day):
            s = snapshot(datetime.combine(day, datetime.min.time()) + timedelta(hours=16, minutes=30), folder, read, before=out[-5]["findings"] if len(out) >= 5 else [])
            seen |= {(f["kind"], f["key"]) for f in s["findings"]}
            s["score"], s["seen"] = score(seen, s["now"], folder), set(seen)
            out.append(s)
        day += timedelta(days=1)
    return out


DRAFTS = {"morning": write.morning, "director": write.director, "team": write.team, "leads": write.leads, "friday": write.friday}
