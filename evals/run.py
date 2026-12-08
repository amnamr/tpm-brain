"""How good is it? Fails if any score drops below its bar.   python -m evals.run"""
from __future__ import annotations

import csv
import sys
from datetime import datetime
from pathlib import Path

from brain import days, export, load, reader, think, voice, write
from evals import portfolio

END = datetime(2026, 10, 23, 16, 30)


def run() -> dict:
    story = think.replay(END)
    want = {(k["kind"], k["about"]): k for k in think.key(load.SAMPLE)}
    first = {}
    for s in story:
        for f in s["findings"]:
            first.setdefault((f["kind"], f["key"]), s["now"].date().isoformat())
    caught = [k for k in want if k in first]
    with open(Path(__file__).parent / "holdout.csv", newline="") as f:
        lines = list(csv.DictReader(f))

    def label(t):
        kinds = reader.classify(t, bool(reader.TICKET.search(t)))
        return next((k for k in kinds if k in ("blocked", "no_owner")), "fine")
    hold = sum(label(r["text"]) == r["expected"] for r in lines)
    drafts = [fn(s) for s in story for fn in think.DRAFTS.values()] + [n["text"] for s in story for n in write.nudges(s)]
    for s in story:
        for o in (s["brief"] or {"options": []})["options"]:
            drafts += [write.director({**s, "picked": o["id"]}), write.team({**s, "picked": o["id"]})]
    for d in export._portfolio(story)["days"]:
        drafts += [m["text"] for p in d["plans"] for m in p["messages"]]
    issues = [(d, v) for d in drafts for v in voice.check(d)]
    lag = [days.between(datetime.fromisoformat(want[k]["from"]).date(), datetime.fromisoformat(first[k]).date()) for k in caught]
    return {"caught": caught, "want": want, "missed": [want[k]["what"] for k in want if k not in first], "false": [k for k in first if k not in want], "first": first, "same_day": sum(x <= 0 for x in lag), "hold": hold, "lines": len(lines), "drafts": len(drafts),
            "clean": len(drafts) - len({d for d, _ in issues}), "issues": issues, "proof": sum(bool(f["proof"]) for s in story for f in s["findings"]), "findings": sum(len(s["findings"]) for s in story)}


def main() -> int:
    r = run()
    flagged = len(r["caught"]) + len(r["false"])
    rows = [("Hidden problems caught", len(r["caught"]), len(r["want"]), .8), ("Flags that were real", len(r["caught"]), flagged, .9), ("Caught the same day", r["same_day"], len(r["caught"]), .9),
            ("New messages read correctly", r["hold"], r["lines"], .75), ("Drafts that sound like me", r["clean"], r["drafts"], 1), ("Flags with a source", r["proof"], r["findings"], 1)]
    o = portfolio.run()
    rows += [("Orchestrator found a fix", o["helped"], o["fixable"], .8), ("It was the best fix", o["best"], o["fixable"], .7), ("Its plans follow the rules", o["brought"] - o["broke"], o["brought"], 1)]
    bad = False
    for name, ok, n, bar in rows:
        low = n == 0 or ok / n < bar
        bad |= low
        print(f"{name:30}{f'{ok}/{n}':>10}{bar:>7.0%}{'   BELOW BAR' if low else ''}")
    for m in r["missed"]:
        print("  missed:", m)
    for k in r["false"]:
        print("  wrong:", k)
    for d, v in r["issues"][:8]:
        print("  voice:", v, "|", d[:80].replace("\n", " "))
    return int(bad)


if __name__ == "__main__":
    sys.exit(main())
