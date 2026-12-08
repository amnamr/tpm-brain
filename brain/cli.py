"""python -m brain <command>"""
from __future__ import annotations

import argparse
import sys
from datetime import datetime, timedelta
from pathlib import Path

from . import ask, claude_reader, days, imports, load, reader, schedule, think, voice, write
from .memory import Memory


def show_brief(b: dict) -> None:
    print(f"\n{b['title']}\nDecide by {days.say(b['by'])}\n")
    for letter, o in zip("ABCD", b["options"]):
        print(f"  {letter}. {o['name']} [{o['id']}]\n     Launch: {days.short(o['launch'])} ({o['when']})\n     You give up: {o['gives']}\n     Biggest risk: {o['risk']}\n     Undo: {o['undo']}. Confidence: {o['confidence']}, because {write.lower(o['why'])}.")
    lean = next(o for o in b["options"] if o["id"] == b["lean"])
    print(f"\n  I don't know: {b['unknown']}\n  I'd lean toward: {lean['name']}. {b['lean_why']}")


def tick(now: datetime, mem: Memory, folder: Path, read) -> list[str]:
    """Run whatever's due. Call this every 15 minutes."""
    s = {**think.snapshot(now, folder, read, before=think.snapshot(now - timedelta(days=7), folder, read)["findings"]), "score": {"flagged": 0, "right": 0, "missed": []}}
    known = {i for i, r in mem.d["risks"].items() if not r["closed"]}
    mem.learn(s)
    out = []
    for f in s["findings"]:
        if f["interrupt"] and f["id"] not in known:
            mem.draft("Heads up", "You", f"{f['interrupt']}. {f['what']}", now)
            out.append(f"Heads up: {f['what']}")
    for job, at in schedule.due(now, mem.d["ran"]):
        if job["draft"] == "nudges":
            for n in write.nudges(s):
                mem.draft(job["name"], n["to"], n["text"], now)
        else:
            if job["draft"] == "friday":
                s = {**think.replay(now, folder, read)[-1]}
            mem.draft(job["name"], job["for"], think.DRAFTS[job["draft"]](s), now)
        mem.d["ran"][job["name"]] = at.isoformat()
        out.append(job["name"])
    mem.save()
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="brain", description="My TPM brain. It spots, weighs, and drafts. I make the call.")
    ap.add_argument("--now", type=datetime.fromisoformat, help="pretend it's this time, like 2026-10-15T16:30")
    ap.add_argument("--folder", type=Path, default=load.SAMPLE, help="where the exports are")
    ap.add_argument("--memory", type=Path, default=load.ROOT / "out" / "memory.json")
    ap.add_argument("--claude", action="store_true", help="read messages with Claude (sends them to the API)")
    sub = ap.add_subparsers(dest="cmd", required=True)
    im = sub.add_parser("import", help="turn real exports into a program folder")
    im.add_argument("dest", type=Path)
    for x in ("slack", "jira", "linear", "email", "calendar", "notes"):
        im.add_argument(f"--{x}", type=Path)
    sub.add_parser("ask", help="ask a question").add_argument("question")
    sub.add_parser("meetings", help="get ready for what's coming up")
    sub.add_parser("sources", help="where everything came from")
    sub.add_parser("today", help="what matters right now")
    sub.add_parser("tick", help="run whatever the schedule says is due")
    sub.add_parser("drafts", help="drafts waiting for you")
    sub.add_parser("approve", help="say yes to a draft").add_argument("id", type=int)
    d = sub.add_parser("decide", help="pick an option")
    d.add_argument("option")
    d.add_argument("why")
    a = ap.parse_args(argv)
    sample = a.folder.resolve() == load.SAMPLE.resolve()
    now = a.now or (datetime(2026, 10, 15, 16, 30) if sample else datetime.now())
    read, mem = (claude_reader.read if a.claude else reader.read), Memory(a.memory)
    try:
        if a.cmd == "import":
            for k, v in imports.run(a.dest, slack=a.slack, jira=a.jira, linear=a.linear, email=a.email, calendar=a.calendar, meetings=a.notes).items():
                print(f"{k}: {v}")
            print(f"Now fill in {a.dest}/plan.json and people.json, then run: python -m brain --folder {a.dest} today")
        elif a.cmd == "ask":
            r = ask.ask(a.question, think.snapshot(now, a.folder, read))
            print(r["answer"] + "".join(f"\n  [{x['tool']}] {x['who']}: {x['quote']}" for x in r["sources"]))
        elif a.cmd == "meetings":
            for m in think.snapshot(now, a.folder, read)["upcoming"]:
                print(f"{m['start']:%a %b %d, %H:%M}  {m['title']} with {', '.join(m['people'])}")
                print("".join(f"    ! {w}\n" for w in m["warn"]) + "".join(f"    - {x}\n" for x in m["asks"]))
        elif a.cmd == "sources":
            for x in think.snapshot(now, a.folder, read)["feeds"]:
                print(f"{x['tool']:14} read {x['read']:>3}, behind {x['flags']} flags{', OUT OF DATE since ' + format(x['synced'], '%b %d %H:%M') if x['stale'] else ''}")
        elif a.cmd == "today":
            s = think.snapshot(now, a.folder, read)
            print(f"{s['program']['name']} on {days.say(now.date())}. Planned launch {days.short(s['launch'])}, likely {days.short(s['likely'])}.\n")
            print(write.morning(s))
            if s["brief"]:
                show_brief(s["brief"])
        elif a.cmd == "tick":
            print("\n".join(tick(now, mem, a.folder, read)) or "Nothing due.")
        elif a.cmd == "drafts":
            for x in mem.d["drafts"]:
                if x["status"] == "waiting":
                    v = voice.check(x["text"])
                    print(f"[{x['id']}] {x['name']} for {x['to']}\n{x['text']}\n{'Voice: ' + '; '.join(v) if v else 'Sounds like you.'}\n")
        elif a.cmd == "approve":
            print(mem.approve(a.id, "me", now)["text"] + "\n\nReady to copy and send.")
            mem.save()
        else:
            s = think.snapshot(now, a.folder, read)
            if not s["brief"]:
                sys.exit("There's nothing to decide right now.")
            mem.pick(s["brief"], a.option, a.why, "me", now)
            mem.save()
            print(write.director({**s, "picked": a.option}))
    except (KeyError, FileNotFoundError) as e:
        sys.exit(str(e).strip("'\""))
    return 0
