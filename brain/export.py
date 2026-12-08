"""Write what the brain thought each day to site/data.js, so the web demo shows real output.   python -m brain.export"""
from __future__ import annotations

import json
from datetime import datetime

from . import ask, days, load, orchestrator, portfolio, schedule, think, write

END = datetime(2026, 10, 23, 16, 30)


def _bars(w: dict, r: dict) -> list[dict]:
    return [{"id": i, "name": w["tasks"][i]["name"], "program": w["tasks"][i]["program"], "who": x["owner"], "start": x["start"].isoformat(), "end": x["end"].isoformat()} for i, x in r["tasks"].items() if x["owner"] and not w["tasks"][i]["done"]]


def _result(w: dict, r: dict) -> dict:
    return {"late": r["late"], "ends": {p: e.isoformat() for p, e in r["ends"].items()}, "bars": _bars(w, r)}


def _agent(w: dict, start: portfolio.Moves = ()) -> dict:
    run = orchestrator.Run(w, start).go()
    plans = []
    for p in run.bring():
        m = tuple(tuple(x) for x in p["moves"])
        plans.append({**p, **_result(w, run.tried[m]), "steps": [orchestrator.say_move(w, x) for x in m], "messages": orchestrator.messages(w, p) if p["id"] != "none" else []})
    return {**orchestrator.story(w, run.base), "now": _result(w, run.base), "trail": run.trail, "plans": plans, "tried": len(run.tried) - len(run.roots), "steps": len(run.trail)}


def _portfolio(story: list[dict]) -> dict:
    """What the orchestrator did each day, and how every plan you could pick holds up after that."""
    worlds = [portfolio.world(s["now"], snaps={"sprout": s}) for s in story]
    out = []
    for n, w in enumerate(worlds):
        d = _agent(w)
        for p in d["plans"]:
            p["breaks"] = None
            if p["id"] == "none":
                continue
            kept = {"moves": p["moves"], "late": p["late"], "at": w["now"].isoformat()}
            for k in range(n + 1, len(worlds)):
                b = orchestrator.watch(worlds[k], kept)
                if b:
                    p["breaks"] = {"day": k, "what": b["what"], "news": b["news"], **_agent(portfolio.remember(worlds[k], kept), b["moves"])}
                    break
        out.append(d)
    return {"programs": [{**p, "launch": p["launch"].isoformat()} for p in worlds[0]["programs"].values()], "days": out}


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
    return {"name": p["name"], "about": p["about"], "kickoff": p["kickoff"].isoformat(), "launch": p["launch"].isoformat(), "jobs": schedule.jobs(), "suggest": list(ask.SUGGEST), "skip": sorted(ask.SKIP), "total": len(think.key(load.SAMPLE)), "portfolio": _portfolio(story), "days": out}


def text() -> str:
    return "// Made by python -m brain.export. Don't edit by hand.\nconst BRAIN = " + json.dumps(data(), ensure_ascii=False, indent=0, sort_keys=False) + ";\n"


if __name__ == "__main__":
    (load.ROOT / "site" / "data.js").write_text(text())
    print("Saved site/data.js")
