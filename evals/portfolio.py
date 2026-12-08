"""Does the orchestrator find good plans? Compare it with trying every plan up to two moves, on made-up portfolios nobody wrote by hand."""
from __future__ import annotations

import random
from datetime import datetime, timedelta

from brain import days, orchestrator, portfolio


def random_world(seed: int) -> dict:
    r = random.Random(seed)
    now = datetime(2026, 3, 2, 16, 30)
    people = {"Ana": {"can": ["x"]}, "Bo": {"can": ["x", "y"]}, "Cy": {"can": ["y"], "new": True}}
    tasks, programs = {}, {}
    for p in range(3):
        when, pid, last = now.date() + timedelta(days=r.randint(1, 3)), f"p{p}", []
        when = days.shift(when, 1)
        for n in range(3):
            i, long = f"{pid}-{n}", r.randint(2, 4)
            when = days.shift(when, long)
            skill = r.choice("xy")
            owner = r.choice([q for q, x in people.items() if skill in x["can"]])
            tasks[i] = {"id": i, "name": i, "program": pid, "owner": owner, "skill": skill, "days": long, "needs": list(last), "due": when, "late": None, "done": False, "grew": r.choice([0, 0, 0, 2])}
            if r.random() < .3:
                tasks[i]["cut"] = {"name": f"Cut {i}", "gives": "It"}
            if r.random() < .25:
                tasks[i]["careful"] = "it can't be undone"
            last = [i]
        tasks[f"{pid}-go"] = {"id": f"{pid}-go", "name": "Launch", "program": pid, "owner": None, "skill": None, "days": 1, "needs": last, "due": days.shift(when, 2), "late": None, "done": False, "grew": 0}
        programs[pid] = {"id": pid, "name": pid, "what": "", "fixed": p == 0, "stakes": "It's fixed", "launch": days.shift(when, 2), "go": f"{pid}-go"}
    stuck = r.choice([i for i in tasks if i.endswith("-0")])
    tasks[stuck]["late"] = days.shift(tasks[stuck]["due"], r.randint(0, 3))
    return {"now": now, "today": now.date(), "programs": programs, "tasks": tasks, "people": people, "news": [], "since": {}}


def run(n: int = 60) -> dict:
    """`n` portfolios in trouble. Only counts the ones where some plan would help."""
    c = {"trouble": 0, "fixable": 0, "helped": 0, "best": 0, "broke": 0, "brought": 0, "tries": 0}
    seed = 0
    while c["trouble"] < n:
        w = random_world(seed)
        seed += 1
        a = orchestrator.Run(w).go()
        start = portfolio.score(w, a.base)
        if not any(start):
            continue
        c["trouble"] += 1
        c["tries"] += len(a.tried)
        plans = [p for p in a.bring() if p["id"] != "none"]
        c["brought"] += len(plans)
        c["broke"] += sum(bool(portfolio.check(w, m, portfolio.simulate(w, m))) for m in (tuple(map(tuple, p["moves"])) for p in plans))
        best = orchestrator.best_by_hand(w)
        if best < start:
            mine = min([portfolio.score(w, a.tried[tuple(map(tuple, p["moves"]))]) for p in plans] + [start])
            c["fixable"] += 1
            c["helped"] += mine < start
            c["best"] += mine <= best
    return c


if __name__ == "__main__":
    print(run())
