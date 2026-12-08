"""Load a program from a folder of exports, as it looked at a moment in time."""
from __future__ import annotations

import json
from datetime import date, datetime
from pathlib import Path

from . import sources as src

ROOT = Path(__file__).resolve().parent.parent
SAMPLE = ROOT / "program"
TOOLS = {"slack": "Slack", "email": "Email", "meetings": "Meeting notes"}
TRACKERS = {"linear": "Linear", "jira": "Jira"}


def _read(folder: Path, name: str):
    p = folder / f"{name}.json"
    return json.loads(p.read_text()) if p.exists() else []


def program(now: datetime, folder: Path = SAMPLE) -> dict:
    """Everything anyone could have known by `now`, and nothing after it."""
    plan = json.loads((folder / "plan.json").read_text())
    feeds = src.load(folder)
    people = {p["name"]: p for p in _read(folder, "people")}
    messages = [{**m, "tool": label, "at": datetime.fromisoformat(m["at"])} for f, label in TOOLS.items() for m in _read(folder, f)]
    messages = sorted((m for m in messages if src.visible(m["tool"], m["at"], now, feeds)), key=lambda m: m["at"])
    tickets = {}
    for f, label in TRACKERS.items():
        for t in _read(folder, f):
            if not src.visible(label, datetime.fromisoformat(t["added"]), now, feeds):
                continue
            t = {**t, "tool": label, "log": [x for x in t["log"] if src.visible(label, datetime.fromisoformat(x["at"]), now, feeds)], "first_due": t["due"]}
            for x in t["log"]:
                t[x["field"]] = x["to"]
            tickets[t["id"]] = t
    items = {i["id"]: {**i, "due": date.fromisoformat(i["due"])} for i in plan["items"]}
    events = [{**e, "start": datetime.fromisoformat(e["start"]), "end": datetime.fromisoformat(e["end"])} for e in _read(folder, "calendar")]
    return {"sources": feeds, "calendar": sorted(events, key=lambda e: e["start"]), "name": plan["name"], "about": plan["about"], "kickoff": date.fromisoformat(plan["kickoff"]), "launch": date.fromisoformat(plan["launch"]),
            "items": items, "people": people, "messages": messages, "tickets": tickets, "now": now}
