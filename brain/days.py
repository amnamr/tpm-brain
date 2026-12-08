"""Working days, and dates written the way people write them."""
from __future__ import annotations

import re
from datetime import date, timedelta

MONTHS = {m: i for i, m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split(), 1)}
WEEK = "monday tuesday wednesday thursday friday saturday sunday".split()


def is_workday(d: date) -> bool:
    return d.weekday() < 5


def shift(d: date, n: int) -> date:
    """n working days later, or earlier if n is negative."""
    step = 1 if n >= 0 else -1
    for _ in range(abs(n)):
        d += timedelta(days=step)
        while not is_workday(d):
            d += timedelta(days=step)
    return d


def between(a: date, b: date) -> int:
    """Working days from a to b. Negative if b is earlier."""
    if b < a:
        return -between(b, a)
    return sum(is_workday(a + timedelta(days=i + 1)) for i in range((b - a).days))


def find(text: str, said_on: date) -> date | None:
    """The last date mentioned: 'October 26', '2026-10-26', 'Friday', 'tomorrow'."""
    found: list[tuple[int, date]] = []
    for m in re.finditer(r"\b(\d{4})-(\d\d)-(\d\d)\b", text):
        found.append((m.start(), date(*map(int, m.groups()))))
    for m in re.finditer(r"\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})\b", text, re.I):
        try:
            found.append((m.start(), date(said_on.year, MONTHS[m.group(1).lower()], int(m.group(2)))))
        except ValueError:
            pass
    for m in re.finditer(r"\b(" + "|".join(WEEK) + r")\b", text, re.I):
        ahead = (WEEK.index(m.group(1).lower()) - said_on.weekday()) % 7 or 7
        found.append((m.start(), said_on + timedelta(days=ahead)))
    for m in re.finditer(r"\btomorrow\b", text, re.I):
        found.append((m.start(), said_on + timedelta(days=1)))
    return max(found)[1] if found else None


def say(d: date) -> str:
    return f"{d:%A}, {d:%B} {d.day}"


def short(d: date) -> str:
    return f"{d:%b} {d.day}"
