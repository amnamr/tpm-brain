"""What's due? Safe to call as often as you like, and it catches up if the computer was asleep."""
from __future__ import annotations

import tomllib
from datetime import datetime, time, timedelta
from pathlib import Path

from .load import ROOT

DAYS = "mon tue wed thu fri sat sun".split()


def jobs(path: Path = ROOT / "schedule.toml") -> list[dict]:
    return tomllib.loads(path.read_text())["job"]


def last_due(job: dict, now: datetime) -> datetime:
    """The most recent time this job should have run."""
    t = time.fromisoformat(job["at"])
    for back in range(8):
        d = (now - timedelta(days=back)).date()
        at = datetime.combine(d, t)
        if DAYS[d.weekday()] in job["days"] and at <= now:
            return at
    raise ValueError(f"{job['name']} never runs")


def due(now: datetime, ran: dict[str, str], path: Path = ROOT / "schedule.toml") -> list[tuple[dict, datetime]]:
    """Jobs that should have run and haven't. Only the latest of each, so a week away doesn't mean five morning briefs."""
    out = []
    for j in jobs(path):
        at = last_due(j, now)
        if ran.get(j["name"], "") < at.isoformat() and now - at < timedelta(hours=20):
            out.append((j, at))
    return out
