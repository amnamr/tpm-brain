"""Turn real exports into a program folder. Run it again any time: it remembers old due dates, so it can tell when one moves.

    python -m brain import my-program --slack slack-export/ --jira jira.csv --linear linear.csv --email mail.mbox --calendar cal.ics --notes notes/
"""
from __future__ import annotations

import csv
import email.utils
import json
import mailbox
import re
from datetime import date, datetime
from pathlib import Path

ROLE = {"you", "leader", "lead", "team", "junior", "vendor"}


def _local(d: datetime) -> str:
    return (d.astimezone().replace(tzinfo=None) if d.tzinfo else d).replace(microsecond=0).isoformat()


def slack(folder: Path) -> list[dict]:
    """A standard Slack export: users.json, and a folder per channel with a file per day."""
    users = {u["id"]: (u.get("profile", {}).get("display_name") or u.get("real_name") or u["name"]) for u in json.loads((folder / "users.json").read_text())}
    out = []
    for f in sorted(folder.glob("*/*.json")):
        for m in json.loads(f.read_text()):
            if m.get("type") != "message" or m.get("subtype") or not m.get("text"):
                continue              # joins, bots, and edits
            text = re.sub(r"<@(\w+)>", lambda x: users.get(x.group(1), "someone"), m["text"])
            text = re.sub(r"<[^|>]+\|([^>]+)>", r"\1", text)
            x = {"id": f"slack-{f.parent.name}-{m['ts']}", "at": _local(datetime.fromtimestamp(float(m["ts"]))), "who": users.get(m.get("user"), "Unknown"), "where": f"#{f.parent.name}", "text": text}
            if m.get("thread_ts") and m["thread_ts"] != m["ts"]:
                x["thread"] = f"slack-{f.parent.name}-{m['thread_ts']}"
            out.append(x)
    return out


def _day(s: str | None) -> str | None:
    """Trackers write dates in many ways. Give back 2026-10-16, or nothing if it isn't clear."""
    s = (s or "").strip()
    for cut, fmt in ((10, "%Y-%m-%d"), (99, "%d/%b/%y %I:%M %p"), (99, "%d/%b/%y"), (99, "%b %d, %Y"), (99, "%d/%b/%Y %H:%M")):
        try:
            return datetime.strptime(s[:cut], fmt).date().isoformat()
        except ValueError:
            pass
    return None


DONE = {"done", "closed", "resolved", "completed", "canceled", "cancelled", "won't do", "duplicate"}
COLUMNS = {"id": ("issue key", "id", "identifier"), "title": ("summary", "title"), "owner": ("assignee",), "status": ("status",), "due": ("due date", "due"), "added": ("created", "created at")}


def tickets(path: Path, old: list[dict] | None = None, now: datetime | None = None) -> list[dict]:
    """A CSV from Jira or Linear. `old` is the last import: if a due date moved since then, that goes in the log."""
    now, before, out = now or datetime.now(), {t["id"]: t for t in old or []}, []
    with open(path, newline="", encoding="utf-8-sig") as f:
        for raw in csv.DictReader(f):
            low = {(k or "").strip().lower(): (v or "").strip() if isinstance(v, str) else "" for k, v in raw.items()}
            row = {k: next((low[n] for n in names if low.get(n)), "") for k, names in COLUMNS.items()}
            if not row["id"] or not row["title"]:
                continue
            status = "Done" if row["status"].lower() in DONE else row["status"] or "Todo"
            t = {"id": row["id"], "title": row["title"], "added": f"{_day(row['added']) or now.date().isoformat()}T09:00", "owner": row["owner"] or None, "due": _day(row["due"]), "status": status, "log": []}
            was = before.get(t["id"])
            if was:
                cur = {**was, **{x["field"]: x["to"] for x in was["log"]}}
                log = list(was["log"])
                for field in ("due", "status", "owner"):
                    if cur[field] != t[field]:
                        log.append({"at": _local(now), "field": field, "to": t[field]})
                t = {**was, "title": t["title"], "log": log}
            out.append(t)
    return out


def mail(path: Path) -> list[dict]:
    out = []
    for i, m in enumerate(mailbox.mbox(path, create=False)):
        when = m["date"] and email.utils.parsedate_to_datetime(m["date"])
        part = next((x for x in m.walk() if x.get_content_type() == "text/plain" and not x.get_filename()), None)
        if not when or not part:
            continue
        body = part.get_payload(decode=True).decode(part.get_content_charset() or "utf-8", "replace")
        body = re.split(r"\n(?:On .{5,90}wrote:|-{2,} ?Original Message|From: )", body)[0]       # just the new part
        body = " ".join(x.strip() for x in body.splitlines() if x.strip() and not x.startswith(">"))
        who = email.utils.parseaddr(m["from"] or "")
        to = email.utils.parseaddr(m["to"] or "")
        out.append({"id": f"email-{m['message-id'] or i}", "at": _local(when), "who": who[0] or who[1], "where": f"Email to {to[0] or to[1]}", "text": body})
    return out


def calendar(path: Path) -> list[dict]:
    """An .ics file. One-time events only: a repeating one shows up once."""
    text = re.sub(r"\r?\n[ \t]", "", path.read_text(encoding="utf-8"))       # long lines are folded
    out = []
    for n, block in enumerate(re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", text, re.S)):
        block = re.sub(r"BEGIN:VALARM.*?END:VALARM", "", block, flags=re.S)
        lines = [x for x in block.splitlines() if ":" in x]
        get = {x.split(":", 1)[0].split(";")[0]: x.split(":", 1)[1].strip() for x in lines}

        def when(k, get=get):
            m = re.match(r"(\d{8})T(\d{6})(Z?)", get.get(k, ""))
            if not m:
                return None               # all-day events aren't meetings
            d = datetime.strptime(m.group(1) + m.group(2), "%Y%m%d%H%M%S")
            return _local(datetime.fromisoformat(d.isoformat() + "+00:00")) if m.group(3) else d.isoformat()
        if not when("DTSTART") or get.get("STATUS") == "CANCELLED":
            continue
        people = [m.group(1) for x in lines if x.startswith("ATTENDEE") for m in [re.search(r'CN="?([^";:]+)', x)] if m]
        title = get.get("SUMMARY", "Meeting").replace("\\,", ",")
        out.append({"id": f"cal-{n}", "title": title, "start": when("DTSTART"), "end": when("DTEND") or when("DTSTART"), "people": people, "about": re.findall(r"\b[A-Z]{2,5}-\d+\b", title + " " + get.get("DESCRIPTION", "")), "goal": ""})
    return out


def notes(folder: Path) -> list[dict]:
    """Text files with a date in the name, like 2026-10-08 weekly sync.md"""
    out = []
    for f in sorted([*folder.glob("*.md"), *folder.glob("*.txt")]):
        m = re.search(r"\d{4}-\d\d-\d\d", f.name)
        if m:
            text = " ".join(re.sub(r"^\s*(#+|[-*]|\d+\.)\s*", "", x) for x in f.read_text().splitlines() if x.strip())
            out.append({"id": f"notes-{f.stem}", "at": f"{date.fromisoformat(m.group(0))}T17:00", "who": "Notes", "where": f.stem.replace(m.group(0), "").strip(" -_") or "Notes", "text": text})
    return out


def run(dest: Path, now: datetime | None = None, **given) -> dict[str, int]:
    dest.mkdir(parents=True, exist_ok=True)

    def old(n):
        p = dest / f"{n}.json"
        return json.loads(p.read_text()) if p.exists() else []
    made = {}
    for name, path in given.items():
        if not path:
            continue
        rows = tickets(path, old(name), now) if name in ("jira", "linear") else {"slack": slack, "email": mail, "calendar": calendar, "meetings": notes}[name](path)
        (dest / f"{name}.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False) + "\n")
        made[name] = len(rows)
    if not (dest / "plan.json").exists():
        (dest / "plan.json").write_text(json.dumps({"name": "My program", "about": "", "kickoff": date.today().isoformat(), "launch": date.today().isoformat(),
                                                    "items": [{"id": "GO", "name": "Launch", "days": 1, "needs": [], "due": date.today().isoformat(), "words": []}]}, indent=1) + "\n")
    names = {m["who"] for n in ("slack", "email") for m in old(n)} | {t["owner"] for n in ("jira", "linear") for t in old(n) if t["owner"]}
    known = {p["name"] for p in old("people")}
    (dest / "people.json").write_text(json.dumps(old("people") + [{"name": n, "role": "", "kind": "team"} for n in sorted(names - known - {"Notes"})], indent=1, ensure_ascii=False) + "\n")
    tools = {"slack": "Slack", "email": "Email", "linear": "Linear", "jira": "Jira", "meetings": "Meeting notes", "calendar": "Calendar"}
    (dest / "sources.json").write_text(json.dumps([{"tool": t, "reads": f"{n}.json", "skips": "", "why": ""} for n, t in tools.items() if (dest / f"{n}.json").exists()], indent=1) + "\n")
    return made
