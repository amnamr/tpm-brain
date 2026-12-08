"""Several programs, one set of people. When does everything really finish?

A person does one thing at a time. That's the whole trick: a program can look fine alone and still be
late, because the person it needs is stuck on somebody else's launch.
"""
from __future__ import annotations

import json
from datetime import date, datetime
from pathlib import Path

from . import days, load, think

SAMPLE = load.ROOT / "portfolio"
Moves = tuple[tuple[str, ...], ...]      # ("first", a, b)  ("hand", item, person)  ("cut", item)  ("backup", item)
HANDOFF = 1                              # extra days for someone new to pick work up


def world(now: datetime, folder: Path = SAMPLE, snaps: dict | None = None) -> dict:
    """Every program as it looked at `now`. A program with a folder gets read in full. The rest are just plans."""
    d = json.loads((folder / "portfolio.json").read_text())
    tasks, programs = {}, {}
    for p in d["programs"]:
        if p.get("folder"):
            s = (snaps or {}).get(p["id"]) or think.snapshot(now, load.ROOT / p["folder"])
            late = {i: c for i, c in s["starts"].items()}
            rows = [{**s["program"]["items"][x["id"]], "owner": x["owner"], "done": x["status"] == "Done", "late": late.get(x["id"]), "skill": p["skills"].get(x["id"])} for x in s["plan"]]
            launch, go = s["launch"], "GO"
        else:
            rows = [{**i, "due": date.fromisoformat(i["due"])} for i in p["items"]]
            launch, go = date.fromisoformat(p["launch"]), p["items"][-1]["id"]
        programs[p["id"]] = {k: p[k] for k in ("id", "name", "what", "fixed", "stakes")} | {"launch": launch, "go": go}
        for r in rows:
            tasks[r["id"]] = {"owner": None, "late": None, "done": False, "skill": None, "grew": 0, **r, "program": p["id"]}
    news = [c for c in d["changes"] if datetime.fromisoformat(c["at"]) <= now]
    for c in news:
        tasks[c["item"]]["grew"] = c["days"] - tasks[c["item"]]["days"]
    return {"now": now, "today": now.date(), "programs": programs, "tasks": tasks, "people": d["people"], "news": news, "since": {}}


def remember(w: dict, picked: dict) -> dict:
    """A plan I picked last week started last week, not today."""
    return {**w, "since": {tuple(m): date.fromisoformat(picked["at"][:10]) for m in picked["moves"]}}


def legal(w: dict, m: tuple) -> bool:
    """Is this a move at all? (Whether it's a good idea is check()'s job.)"""
    kind, i, *rest = m
    t = w["tasks"].get(i)
    if not t or t["done"]:
        return False
    if kind == "first":
        o = w["tasks"].get(rest[0]) if rest else None
        return bool(o) and not o["done"] and i != rest[0] and t["owner"] and o["owner"] == t["owner"]
    if kind == "hand":
        return bool(rest) and rest[0] != t["owner"] and t["skill"] in w["people"].get(rest[0], {}).get("can", [])
    return kind in ("cut", "backup") and bool(t.get(kind))


def simulate(w: dict, moves: Moves = ()) -> dict | None:
    """Play it out. None means the plan makes no sense, like two things that each wait for the other."""
    if not all(legal(w, m) for m in moves):
        return None
    today, T = w["today"], {i: {**t, "needs": list(t["needs"]), "soon": None, "long": t["days"] + t["grew"]} for i, t in w["tasks"].items()}
    cut = {m[1] for m in moves if m[0] == "cut"}
    for m in sorted(moves, key=lambda m: m[0] == "first"):       # handoffs first, then the order of what's left
        kind, i, *rest = m
        if kind == "first":
            if T[i]["owner"] != T[rest[0]]["owner"] or {i, rest[0]} & cut:
                return None          # pointless: someone else has it now, or it's gone
            T[rest[0]]["needs"].append(i)
            T[i]["soon"] = w["since"].get(m, today)
        elif kind == "hand":
            T[i].update(owner=rest[0], soon=w["since"].get(m, today))
            T[i]["long"] += HANDOFF
        elif kind == "backup":
            T[i].update(late=None, soon=w["since"].get(m, today), long=T[i]["backup"]["days"])
    T = {i: t for i, t in T.items() if i not in cut}
    for t in T.values():
        t["needs"] = [n for n in t["needs"] if n not in cut]
        t["plan"] = days.shift(t["due"], -t["days"])
    out: dict[str, dict] = {}
    busy: dict[str, list[tuple[date, date, str]]] = {}
    while len(out) < len(T):
        ready = [i for i in T if i not in out and all(n in out for n in T[i]["needs"])]
        if not ready:
            return None
        i = min(ready, key=lambda k: (T[k]["plan"], k))
        t = T[i]
        if t["done"] or (t["due"] <= today and not t["late"] and not t["soon"]):
            out[i] = {"start": t["plan"], "end": t["due"], "owner": t["owner"], "why": ("plan",)}
            continue
        start, why = (t["soon"] or t["plan"]), ("plan",)
        for n in t["needs"]:
            if out[n]["end"] > start:
                start, why = out[n]["end"], ("need", n)
        if t["late"] and t["late"] > start:
            start, why = t["late"], ("late",)
        mine = busy.setdefault(t["owner"], []) if t["owner"] else []
        for a, b, other in sorted(mine):
            if a < days.shift(start, t["long"]) and start < b:
                start, why = b, ("busy", other)
        end = days.shift(start, t["long"])
        mine.append((start, end, i))
        out[i] = {"start": start, "end": end, "owner": t["owner"], "why": why}
    late = {p: max(0, days.between(x["launch"], out[x["go"]]["end"])) for p, x in w["programs"].items()}
    return {"tasks": out, "late": late, "ends": {p: out[x["go"]]["end"] for p, x in w["programs"].items()}}


def score(w: dict, r: dict) -> tuple[int, int]:
    """Lower is better. A date that can't move counts first."""
    return sum(n for p, n in r["late"].items() if w["programs"][p]["fixed"]), sum(r["late"].values())


def why_late(w: dict, r: dict, program: str) -> list[dict]:
    """Walk backwards from the launch to the thing that started it."""
    i, chain = w["programs"][program]["go"], []
    while True:
        t, x = w["tasks"][i], r["tasks"][i]
        step = {"item": i, "kind": x["why"][0], "on": x["why"][1] if len(x["why"]) > 1 else None, "grew": t["grew"], "owner": x["owner"]}
        if x["end"] <= t["due"]:
            # it isn't late itself, it's just in the way
            chain.append({**step, "kind": "way", "on": None})
            return chain
        chain.append(step)
        if not step["on"]:
            return chain
        i = step["on"]


def check(w: dict, moves: Moves, r: dict) -> list[str]:
    """The second opinion. These rules hold no matter who made the plan."""
    out = [f"{w['programs'][p]['name']} can't be late. {w['programs'][p]['stakes']}." for p, n in r["late"].items() if n and w["programs"][p]["fixed"]]
    took: dict[str, int] = {}
    for kind, i, *rest in moves:
        if kind == "hand":
            took[rest[0]] = took.get(rest[0], 0) + 1
            t = w["tasks"][i]
            if t.get("careful") and w["people"][rest[0]].get("new"):
                out.append(f"{rest[0]} is new, and {t['careful']}. That needs someone senior.")
    out += [f"{n} would pick up {k} extra things. One is fair." for n, k in took.items() if k > 1]
    return out
