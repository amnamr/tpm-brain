"""The robo orchestrator: an agent that works out how to land several launches with one set of people.

It's a loop. Pick a tool, look at what came back, pick the next one. Nobody scripts the order.

    look       how late is everything?
    why        walk back from a late launch to what started it
    try_plan   play a plan out, without touching anything real
    check      a second opinion that can say no

What keeps it honest is code, not a prompt:
  - it only ever plays plans out. No tool changes a ticket or sends a message.
  - it can only bring me plans it tried AND that passed the check.
  - it runs out of steps.
  - I pick. Then it keeps watching, and speaks up if the plan stops working.
"""
from __future__ import annotations

from itertools import combinations

from . import days, portfolio

STEPS, DEEP, BRING = 60, 3, 3
COST = {"first": 1, "hand": 2, "cut": 3, "backup": 4}      # how much it asks of people
TRY = ["first", "cut", "backup", "hand"]


def count(n: int) -> str:
    return ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] if n < 10 else str(n)


def late(n: int) -> str:
    return "on time" if not n else f"{n} day{'s' if n != 1 else ''} late"


def name(w: dict, i: str) -> str:
    t = w["tasks"][i]
    return f"{w['programs'][t['program']]['name']}'s {t['name'][0].lower() + t['name'][1:]}"


def say_move(w: dict, m: tuple) -> str:
    kind, i, *rest = m
    if kind == "first":
        return f"{w['tasks'][i]['owner']} does {name(w, i)} before {name(w, rest[0])}"
    if kind == "hand":
        return f"{rest[0]} takes {name(w, i)} from {w['tasks'][i]['owner']}"
    t, p = w["tasks"][i][kind]["name"], w["programs"][w["tasks"][i]["program"]]["name"]
    return t if p in t else t.replace("Launch ", f"Launch {p} ", 1) if t.startswith("Launch ") else f"{t} for {p}"


def say(w: dict, moves: portfolio.Moves) -> str:
    parts = [say_move(w, m) for m in moves]
    return ". ".join(x[0].upper() + x[1:] for x in parts) or "Do nothing"


def say_result(w: dict, r: dict) -> str:
    bad = [f"{w['programs'][p]['name']} is {late(n)}" for p, n in r["late"].items() if n]
    return ". ".join(bad) + "." if bad else "All three land on time." if len(r["late"]) == 3 else "Everything lands on time."


def say_why(w: dict, chain: list[dict]) -> str:
    """The story from the start: what went wrong first, and what it knocked over."""
    out = []
    for c in reversed(chain):
        t = w["tasks"][c["item"]]
        if c["kind"] == "late":
            out.append(f"{name(w, c['item'])} can't start until {days.short(t['late'])}")
        elif c["kind"] == "way":
            out.append(f"{c['owner']} is already on {name(w, c['item'])}")
        elif c["kind"] == "busy":
            out.append(f"{c['owner']} can't get to {name(w, c['item'])}" if not out else f"that keeps {c['owner']} from {name(w, c['item'])}")
        elif c["kind"] == "need" and t["name"] not in ("Launch", "Deadline"):
            out.append(f"that holds up {name(w, c['item'])}" if out else f"{name(w, c['item'])} is waiting")
        if c["grew"]:
            out.append(f"{name(w, c['item'])} also needs {c['grew']} more days than planned" if out else f"{name(w, c['item'])} needs {c['grew']} more days than planned")
    return " ".join(x[0].upper() + x[1:] + "." for x in out)


def ideas(w: dict, moves: portfolio.Moves, chains: list[list[dict]]) -> list[tuple]:
    """Moves worth trying, given what made things late."""
    out = []
    for chain in chains:
        for c in chain:
            i = c["item"]
            for a in filter(None, (i, c["on"] if c["kind"] == "busy" else None)):
                out += [(k, a) for k in ("cut", "backup")]
                if not w["tasks"][a]["late"]:          # a new person doesn't make a vendor faster
                    out += [("hand", a, q) for q in w["people"]]
            if c["kind"] == "busy":
                out.append(("first", i, c["on"]))
    touched = {m[1] for m in moves if m[0] != "first"}
    return [m for m in dict.fromkeys(out) if m not in moves and m[1] not in touched and portfolio.legal(w, m)]


class Rules:
    """Decides the next step without AI. Free, private, and the same every time."""

    def __call__(self, s: Run) -> tuple[str, dict, str]:
        w = s.w
        if not s.trail:
            return "look", {}, "See how late everything is"
        if not any(s.base["late"].values()):
            return "finish", {}, ""
        new = next((m for m in s.tried if m not in s.roots and m not in s.checked and portfolio.score(w, s.tried[m]) < portfolio.score(w, s.base)), None)
        if new is not None:
            return "check", {"moves": new}, "Get a second opinion"
        # try every simple fix before any complicated one, then build on whatever worked best
        for m in sorted((m for m in s.tried if self.promising(s, m)), key=lambda m: (m != s.start, bool(m) and m not in s.roots, portfolio.score(w, s.tried[m]), self.cost(m))):
            behind = sorted((p for p, n in s.tried[m]["late"].items() if n), key=lambda p: (not w["programs"][p]["fixed"], -s.tried[m]["late"][p]))
            for p in behind:
                if (m, p) not in s.why:
                    return "why", {"moves": m, "program": p}, f"Find out what's holding {w['programs'][p]['name']} up"
            todo = [x for x in ideas(w, m, [s.why[m, p] for p in behind]) if tuple(sorted((*m, x))) not in s.seen and x not in s.never]
            if m not in s.roots and any(not portfolio.score(w, s.tried[k])[1] for k in s.ok):
                break          # something already lands it all, so don't overthink it
            if todo:
                x = min(todo, key=lambda x: TRY.index(x[0]))
                return "try_plan", {"moves": (*m, x)}, f"What if {self.soft(w, x)}?"
        return "finish", {}, ""

    @staticmethod
    def promising(s: Run, m: portfolio.Moves) -> bool:
        """Worth building on: it helped, and nothing in it broke a rule about people."""
        if m in s.roots:
            return True
        return len(m) < DEEP + len(s.start) and s.tried[m]["late"] and any(s.tried[m]["late"].values()) and not any(x in s.never for x in m) and portfolio.score(s.w, s.tried[m]) < portfolio.score(s.w, s.base)

    @staticmethod
    def soft(w: dict, x: tuple) -> str:
        t = say_move(w, x)
        return "we " + t[0].lower() + t[1:] if x[0] in ("cut", "backup") else t

    @staticmethod
    def cost(m: portfolio.Moves) -> int:
        return sum(COST[x[0]] for x in m)


class Run:
    def __init__(self, w: dict, start: portfolio.Moves = (), steps: int = STEPS):
        self.w, self.start, self.steps = w, start, steps
        base = portfolio.simulate(w, start)
        if base is None:      # the plan I picked isn't possible any more
            self.start, base = (), portfolio.simulate(w)
        self.base = base
        self.trail: list[dict] = []
        self.tried, self.seen, self.checked, self.why, self.ok = {self.start: base}, {tuple(sorted(self.start))}, {}, {}, []
        self.never: set[tuple] = set()
        self.roots = {self.start, ()}        # it builds on what I picked, but it can also start over
        if self.start:
            self.tried[()] = portfolio.simulate(w)
            self.seen.add(())

    # ---------- tools ----------
    def look(self) -> tuple[str, bool]:
        return say_result(self.w, self.base), not any(self.base["late"].values())

    def why_(self, moves: portfolio.Moves, program: str) -> tuple[str, bool]:
        self.why[moves, program] = portfolio.why_late(self.w, self.tried[moves], program)
        return say_why(self.w, self.why[moves, program]), True

    def try_plan(self, moves: portfolio.Moves) -> tuple[str, bool]:
        self.seen.add(tuple(sorted(moves)))
        if moves in self.tried:
            return say_result(self.w, self.tried[moves]), True
        r = portfolio.simulate(self.w, moves)
        if r is None:
            return "That can't work.", False
        self.tried[moves] = r
        return say_result(self.w, r), portfolio.score(self.w, r) < portfolio.score(self.w, self.base)

    def check(self, moves: portfolio.Moves) -> tuple[str, bool]:
        no = self.checked[moves] = portfolio.check(self.w, moves, self.tried[moves])
        if not no:
            self.ok.append(moves)
            return "Passes every rule.", True
        # remember who can't do what, so it doesn't ask again
        new = [m for m in moves if m[0] == "hand" and self.w["tasks"][m[1]].get("careful") and self.w["people"][m[2]].get("new")]
        self.never.update(new)
        return "No. " + " ".join(no) + (" I won't suggest that again." if new else ""), False

    # ---------- the loop ----------
    def go(self, planner=None) -> Run:
        planner = planner or Rules()
        while len(self.trail) < self.steps:
            tool, args, why = planner(self)
            if tool == "finish":
                break
            moves = args.get("moves", ())
            if tool == "look":
                saw, good = self.look()
            elif tool == "why" and moves in self.tried and args.get("program") in self.w["programs"]:
                saw, good = self.why_(moves, args["program"])
            elif tool == "try_plan":
                saw, good = self.try_plan(moves)
            elif tool == "check" and moves in self.tried:
                saw, good = self.check(moves)
            else:
                saw, good = "I can't do that.", False
            self.trail.append({"tool": tool, "why": why, "plan": say(self.w, moves) if moves else "", "saw": saw, "good": good})
        return self

    def bring(self) -> list[dict]:
        """Up to three plans that really differ, plus doing nothing. Only ones that passed the check."""
        w, out = self.w, []
        sc = lambda m: portfolio.score(w, self.tried[m])  # noqa: E731
        for m in sorted(self.ok, key=lambda m: (sc(m), Rules.cost(m))):
            # skip a plan that's just a better one with extra steps
            if any(set(o) < set(m) and sc(o) <= sc(m) for o in self.ok):
                continue
            # skip one that gives up the same thing for a worse result
            give = {x for x in m if x[0] in ("cut", "backup")}
            if any(give == {x for x in o if x[0] in ("cut", "backup")} and {x[1] for x in o} & {x[1] for x in m} for o in out):
                continue
            out.append(m)
        out = out[:BRING]
        plans = [self.plan(m, chr(65 + n)) for n, m in enumerate(out)]
        return [*plans, self.plan(self.start, "none")]

    def plan(self, m: portfolio.Moves, pid: str) -> dict:
        w, r = self.w, self.tried[m]
        gives = [w["tasks"][x[1]][x[0]]["gives"] for x in m if x[0] in ("cut", "backup")] + [f"{w['programs'][p]['name']} moves to {days.short(r['ends'][p])}" for p, n in r["late"].items() if n]
        asks = [f"{x[2]} gets extra work" for x in m if x[0] == "hand"]
        return {"id": pid, "moves": [list(x) for x in m], "name": say(w, m) if pid != "none" else ("Do nothing" if not m else "Keep the plan as it is"), "late": r["late"], "ends": r["ends"], "gives": gives + asks or ["Nothing"],
                "ok": m in self.ok, "no": portfolio.check(w, m, r), "result": say_result(w, r)}


def lean(plans: list[dict]) -> dict | None:
    """What I'd pick, shared last."""
    good = [p for p in plans if p["id"] != "none"]
    return good[0] if good else None


def story(w: dict, r: dict) -> dict:
    """The headline: what's late, and whether it's all one problem."""
    bad = [p for p, n in r["late"].items() if n]
    if not bad:
        return {"title": f"All {count(len(w['programs']))} launches are on track.", "why": "Everyone has room to finish what they own."}
    chains = {p: portfolio.why_late(w, r, p) for p in bad}
    same = len({c[-1]["item"] for c in chains.values()}) == 1
    who = f"All {count(len(bad))} launches are" if len(bad) == len(w["programs"]) else f"{w['programs'][bad[0]]['name']} is" if len(bad) == 1 else f"{count(len(bad)).capitalize()} of {count(len(w['programs']))} launches are"
    tail = " late for the same reason." if same and len(bad) > 1 else " running late."
    return {"title": who + tail, "why": say_why(w, max(chains.values(), key=len))}


def watch(w: dict, picked: dict) -> dict | None:
    """Is the plan I picked still working? Says what changed and how much worse it got."""
    moves = tuple(tuple(m) for m in picked["moves"])
    w = portfolio.remember(w, picked)
    r = portfolio.simulate(w, moves)
    worse = [p for p, n in picked["late"].items() if r is None or r["late"][p] > n]
    if not worse:
        return None
    return {"moves": moves, "late": r and r["late"], "news": [c for c in w["news"] if c["at"] > picked["at"]],
            "what": "Your plan stopped working. " + (say_result(w, r) if r else "Part of it isn't possible any more.")}


def messages(w: dict, plan: dict) -> list[dict]:
    """Drafts for the people this touches. I send them."""
    out = []
    for kind, i, *rest in plan["moves"]:
        t, n = w["tasks"][i], name(w, i)
        if kind == "first":
            out.append({"to": t["owner"], "text": f"Hi {t['owner']}, could you do {n} before {name(w, rest[0])}? It helps us land more of our dates. What would make that hard?"})
        elif kind == "hand":
            out.append({"to": rest[0], "text": f"Hi {rest[0]}, could you take {n} from {t['owner']}? {t['owner']} has too much that week. What would it push out for you?"})
            out.append({"to": t["owner"], "text": f"Hi {t['owner']}, you've got a lot that week, so I asked {rest[0]} to take {n}. Could you walk {rest[0]} through it?"})
        elif t["owner"]:
            out.append({"to": t["owner"], "text": f"Hi {t['owner']}, here's the new plan: {Rules.soft(w, (kind, i))}. What do you need from me to make that work?"})
    dates = " ".join(f"{w['programs'][p]['name']}: {days.short(d)}, {late(plan['late'][p])}." for p, d in plan["ends"].items())
    out.insert(0, {"to": "Dana", "text": "Hi Dana, here's the plan for all our programs.\n\n" + "\n".join(f"- {say_move(w, tuple(m))}" for m in plan["moves"]) + f"\n\nWhere that leaves us: {dates}\n\nWhat we give up: {'; '.join(g[0].lower() + g[1:] if g.split()[0] not in names(w) else g for g in plan['gives'])}.\n\nAny concerns?"})
    return out


def names(w: dict) -> set[str]:
    return set(w["people"]) | {p["name"] for p in w["programs"].values()}


def best_by_hand(w: dict, size: int = 2) -> tuple[int, int]:
    """Try every plan up to `size` moves. Slow. It's only here to grade the agent."""
    T = [i for i, t in w["tasks"].items() if not t["done"]]
    every = [(k, i) for i in T for k in ("cut", "backup")] + [("hand", i, q) for i in T for q in w["people"]] + [("first", a, b) for a in T for b in T if a != b]
    every = [m for m in every if portfolio.legal(w, m)]
    best = portfolio.score(w, portfolio.simulate(w))
    for n in range(1, size + 1):
        for moves in combinations(every, n):
            if len({m[1] for m in moves if m[0] != "first"}) < sum(m[0] != "first" for m in moves):
                continue
            r = portfolio.simulate(w, moves)
            if r and not portfolio.check(w, moves, r):
                best = min(best, portfolio.score(w, r))
    return best
