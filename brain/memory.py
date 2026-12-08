"""What the brain remembers, and what it's allowed to do alone."""
from __future__ import annotations

import json
import os
from datetime import datetime
from pathlib import Path

# The whole list. Anything that isn't here can't happen without a person.
ALONE = {"add_risk", "change_level", "log_decision", "draft"}
ASK = {"send", "change_ticket", "pick_option"}


def allowed(action: str, approved_by: str | None = None) -> bool:
    return action in ALONE or (action in ASK and bool(approved_by))


class Memory:
    def __init__(self, path: Path):
        self.path = path
        self.d = json.loads(path.read_text()) if path.exists() else {"risks": {}, "decisions": {}, "drafts": [], "ran": {}, "log": []}

    def save(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.d, indent=1, default=str))
        os.replace(tmp, self.path)

    def do(self, action: str, what: str, now: datetime, approved_by: str | None = None) -> None:
        if not allowed(action, approved_by):
            raise PermissionError(f"{action} needs a person to say yes")
        self.d["log"].append({"at": now.isoformat(), "action": action, "what": what, "by": approved_by or "brain"})

    def learn(self, s: dict) -> None:
        """Update the risk and decision logs from a snapshot. Running it twice changes nothing."""
        now, live = s["now"], {f["id"]: f for f in s["findings"]}
        for i, f in live.items():
            r = self.d["risks"].get(i)
            if not r or r["closed"]:
                self.do("add_risk", i, now)
                self.d["risks"][i] = {"title": f["title"], "what": f["what"], "level": f["level"], "opened": now.isoformat(), "closed": None, "proof": f["proof"]}
            elif r["level"] != f["level"]:
                self.do("change_level", f"{i}: {r['level']} to {f['level']}", now)
                r["level"] = f["level"]
        for i, r in self.d["risks"].items():
            if i not in live and not r["closed"]:
                self.do("change_level", f"{i}: closed", now)
                r["closed"] = now.isoformat()
        for c in s["decisions"]:
            k = f"{c['id']}:{c['what']}"
            if k not in self.d["decisions"]:
                self.do("log_decision", c["what"], now)
                self.d["decisions"][k] = {"on": c["on"].isoformat(), "what": c["what"], "where": c["where"]}

    def draft(self, name: str, to: str, text: str, now: datetime) -> int:
        self.do("draft", f"{name} for {to}", now)
        self.d["drafts"].append({"id": len(self.d["drafts"]) + 1, "name": name, "to": to, "text": text, "at": now.isoformat(), "status": "waiting"})
        return len(self.d["drafts"])

    def approve(self, draft_id: int, who: str, now: datetime) -> dict:
        """Marks it ready. V1 has no way to send anything, on purpose: you copy it yourself."""
        d = next((x for x in self.d["drafts"] if x["id"] == draft_id), None)
        if not d:
            raise KeyError(f"No draft {draft_id}")
        if d["status"] == "waiting":
            self.do("send", d["name"], now, approved_by=who)
            d["status"] = "approved"
        return d

    def pick(self, brief: dict, option: str, why: str, who: str, now: datetime) -> None:
        o = next((x for x in brief["options"] if x["id"] == option), None)
        if not o:
            raise KeyError(f"No option called {option}")
        self.do("pick_option", o["name"], now, approved_by=who)
        self.d["decisions"][f"pick:{brief['item']}:{now.isoformat()}"] = {"on": now.date().isoformat(), "what": f"{o['name']}. Why: {why}", "where": f"{who}'s call"}

    def pick_plan(self, plan: dict, why: str, who: str, now: datetime) -> None:
        """A plan across programs. The orchestrator keeps checking it from here on."""
        self.do("pick_option", plan["name"], now, approved_by=who)
        self.d["plan"] = {"moves": plan["moves"], "late": plan["late"], "name": plan["name"], "at": now.isoformat(), "told": None}
        self.d["decisions"][f"plan:{now.isoformat()}"] = {"on": now.date().isoformat(), "what": f"{plan['name']}. Why: {why}", "where": f"{who}'s call"}
