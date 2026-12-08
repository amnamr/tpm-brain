"""Where everything comes from, and whether it's fresh enough to trust."""
from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path

STALE = timedelta(hours=12)


def load(folder: Path) -> list[dict]:
    p = folder / "sources.json"
    return json.loads(p.read_text()) if p.exists() else []


def last_sync(src: dict, now: datetime) -> datetime:
    """Sources sync every 15 minutes, unless the connection is down."""
    t = now - timedelta(minutes=now.minute % 15, seconds=now.second)
    for a, b in src.get("gaps", []):
        if datetime.fromisoformat(a) <= now < datetime.fromisoformat(b):
            t = min(t, datetime.fromisoformat(a))
    return t


def visible(tool: str, at: datetime, now: datetime, all_sources: list[dict]) -> bool:
    """Could the brain have seen this yet? Not if the connection dropped before it happened."""
    src = next((s for s in all_sources if s["tool"] == tool), None)
    return at <= (last_sync(src, now) if src and any(datetime.fromisoformat(a) <= now < datetime.fromisoformat(b) for a, b in src.get("gaps", [])) else now)


def report(p: dict, claims: list[dict], found: list[dict]) -> list[dict]:
    """For each source: is it fresh, how much did I read, and what did I do with it?"""
    out = []
    for s in p["sources"]:
        sync = last_sync(s, p["now"])
        t = s["tool"]
        n = len(p["calendar"]) if t == "Calendar" else sum(m["tool"] == t for m in p["messages"]) + sum(x["tool"] == t for x in p["tickets"].values())
        out.append({**{k: s[k] for k in ("tool", "reads", "skips", "why")}, "synced": sync, "stale": p["now"] - sync >= STALE, "read": n, "claims": sum(c["tool"] == t for c in claims),
                    "flags": sum(any(x["tool"] == t for x in f["proof"]) for f in found)})
    return out


def feed(p: dict, claims: list[dict], found: list[dict]) -> list[dict]:
    """Everything the brain read, newest first, and what came of it. This is the audit trail."""
    uses: dict[str, list[str]] = {}
    for f in found:
        for x in f["proof"]:
            uses.setdefault(x["id"], []).append(f["id"])
    MEANS = {"blocked": "Something's stuck", "clear": "Something got unstuck", "no_owner": "Work with no owner", "decided": "A decision", "choose": "A decision someone owes", "promised": "A promised date", "promise": "A promise", "launch_date": "A launch date", "question": "A leader's question"}
    rows = [{"id": m["id"], "tool": m["tool"], "where": m["where"], "who": m["who"], "at": m["at"], "text": m["text"],
             "noticed": list(dict.fromkeys(MEANS[c["kind"]] for c in claims if c["source"] == m["id"])), "flags": uses.get(m["id"], [])} for m in p["messages"]]
    for t in p["tickets"].values():
        last = datetime.fromisoformat(t["log"][-1]["at"] if t["log"] else t["added"])
        due = f", due {t['due']}" if t["due"] else ""
        rows.append({"id": t["id"], "tool": t["tool"], "where": t["id"], "who": t["owner"] or "No owner", "at": last, "text": f"{t['title']}: {t['status']}{due}", "noticed": [], "flags": uses.get(t["id"], [])})
    return sorted(rows, key=lambda r: r["at"], reverse=True)
