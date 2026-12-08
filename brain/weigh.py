"""Lay out the tradeoffs. The person picks."""
from __future__ import annotations

from datetime import date

from . import days, forecast

UNDO = {"Easy": 0, "Some work": 1, "Hard": 2}


def _late(n: int) -> str:
    return "On time" if n <= 0 else f"{n} working day{'s' if n != 1 else ''} late"


def weigh(p: dict, item: str, starts: date, proof: list[dict]) -> dict:
    today, it, late = p["now"].date(), p["items"][item], {item: starts}
    slip = forecast.launch(p, late)
    options = [{"id": "move", "name": f"Move the launch to {days.short(slip)}", "launch": slip, "gives": f"The {days.short(p['launch'])} date", "who": "Dana, Marketing, Support",
                "risk": "Every date after it moves too", "undo": "Hard", "confidence": "Medium", "why": "It depends on the vendor hitting a new date after missing the first"}]
    if it.get("cut"):
        c = it["cut"]
        options.append({"id": "cut", "name": c["name"], "launch": forecast.launch(p, cut=(item,)), "gives": c["gives"], "who": c["who"], "risk": c["risk"], "undo": c["undo"], "confidence": "High", "why": "It doesn't depend on the vendor"})
    if it.get("backup"):
        c = it["backup"]
        ready = max(days.shift(today, c["days"]), it["due"])
        rest = {"items": {**p["items"], item: {**it, "due": ready}}}
        options.append({"id": "backup", "name": c["name"], "launch": forecast.launch({**p, **rest}), "gives": c["gives"], "who": c["who"], "risk": c["risk"], "undo": c["undo"], "confidence": "Low",
                        "why": f"{c['days']} days is an early guess"})
    for o in options:
        o["late"] = days.between(p["launch"], o["launch"])
        o["when"] = _late(o["late"])
    nothing = {"id": "wait", "name": "Do nothing", "launch": slip, "late": days.between(p["launch"], slip), "when": _late(days.between(p["launch"], slip)), "gives": "Time to warn anyone", "who": "Everyone",
               "risk": "The launch moves anyway, and people find out late", "undo": "Hard", "confidence": "Medium", "why": "Same vendor date"}
    # the last day a backup plan could start and still make it
    by = max(days.shift(today, 1), min(days.shift(it["due"], -1), days.shift(today, 3)))
    lean = min(options, key=lambda o: (max(o["late"], 0), UNDO[o["undo"]]))
    return {"item": item, "name": it["name"], "title": f"{it['name']} puts {days.short(p['launch'])} at risk", "by": by, "ripple": forecast.ripple(p, late), "options": [*options, nothing],
            "unknown": f"Whether {days.short(starts)} is firm. Ask the vendor before you decide.", "proof": proof,
            "lean": lean["id"], "lean_why": ("It keeps the date" if lean["late"] <= 0 else "It has the shortest delay") + (" and it's easy to undo." if lean["undo"] == "Easy" else ".")}
