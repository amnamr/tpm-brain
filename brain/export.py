"""Write what the brain thought each day to site/data.js, so the web demo shows real output.   python -m brain.export"""
from __future__ import annotations

import json
from datetime import datetime

from . import ask, days, load, schedule, think, write

END = datetime(2026, 10, 23, 16, 30)


def data() -> dict:
    story, out = think.replay(END), []
    for n, s in enumerate(story):
        old = {f["id"] for f in story[n - 1]["findings"]} if n else set()
        picks = [None] + [o["id"] for o in (s["brief"] or {"options": []})["options"]]
        owed = {x["about"]: x["text"] for x in write.nudges(s)}
        b = s["brief"]
        out.append({
            "day": s["now"].date().isoformat(), "likely": s["likely"].isoformat(), "late": days.between(s["launch"], s["likely"]),
            "findings": [{"id": f["id"], "title": f["title"], "name": f["proof"][0]["quote"] if f["kind"] in ("no_owner", "question", "decision", "promise") else write.label(f), "what": f["what"], "level": f["level"], "interrupt": f["interrupt"], "proof": f["proof"], "new": f["id"] not in old,
                          "plan": write.plan_for(f), "nudge": owed.get(f["id"]), "to": f.get("owner"), "stale": f["stale"]} for f in s["findings"]],
            "brief": b and {"title": b["title"], "by": days.say(b["by"]), "unknown": b["unknown"], "lean": b["lean"], "why": b["lean_why"], "ripple": [{"name": r["name"], "was": days.short(r["was"]), "now": days.short(r["now"]), "by": r["by"]} for r in b["ripple"]],
                            "options": [{**o, "launch": days.short(o["launch"])} for o in b["options"]]},
            "drafts": {"morning": write.morning(s), "leads": write.leads(s), "friday": write.friday(s), "director": {p or "none": write.director({**s, "picked": p}) for p in picks}, "team": {p or "none": write.team({**s, "picked": p}) for p in picks}},
            "nudges": write.nudges(s), "decisions": [{"on": days.short(d["on"]), "what": d["what"], "where": d["where"]} for d in s["decisions"]],
            "feeds": [{**x, "synced": x["synced"].isoformat()} for x in s["feeds"]], "feed": [{**x, "at": x["at"].isoformat()} for x in s["feed"]],
            "upcoming": [{**m, "start": m["start"].isoformat(), "end": m["end"].isoformat()} for m in s["upcoming"]], "recent": [{**m, "start": m["start"].isoformat()} for m in s["recent"]],
            "people": [{**x, "promises": [{"what": q["what"], "by": days.short(q["by"]), "state": q["state"]} for q in x["promises"]], "next": x["next"] and {"title": x["next"]["title"], "start": x["next"]["start"].isoformat()}} for x in s["people"]],
            "promises": [{"who": q["who"], "what": q["what"], "by": days.short(q["by"]), "state": q["state"], "tool": q["tool"]} for q in s["promises"]],
            "plan": [{**x, "due": x["due"].isoformat(), "likely": x["likely"].isoformat(), "starts": days.shift(x["due"], -x["days"]).isoformat()} for x in s["plan"]],
            "ask": [{"q": q, "match": m, **dict(zip(("answer", "sources"), fn(s)))} for q, m, fn in ask.questions(s)],
            "score": s["score"], "read": len(s["program"]["messages"]) + len(s["program"]["tickets"])})
    p = story[0]["program"]
    return {"name": p["name"], "about": p["about"], "kickoff": p["kickoff"].isoformat(), "launch": p["launch"].isoformat(), "jobs": schedule.jobs(), "suggest": list(ask.SUGGEST), "skip": sorted(ask.SKIP), "total": len(think.key(load.SAMPLE)), "days": out}


def text() -> str:
    return "// Made by python -m brain.export. Don't edit by hand.\nconst BRAIN = " + json.dumps(data(), ensure_ascii=False, indent=0, sort_keys=False) + ";\n"


if __name__ == "__main__":
    (load.ROOT / "site" / "data.js").write_text(text())
    print("Saved site/data.js")
