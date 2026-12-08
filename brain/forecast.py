"""If this slips, what else slips?"""
from __future__ import annotations

from datetime import date

from . import days


def finish_dates(p: dict, late: dict[str, date] | None = None, cut: tuple[str, ...] = ()) -> dict[str, date]:
    """When each piece of work ends. `late` says when something can START (a vendor delivers, say). `cut` drops work."""
    late, done = late or {}, {}

    def end(i: str) -> date:
        if i in done:
            return done[i]
        item = p["items"][i]
        needs = [end(n) for n in item["needs"] if n not in cut]
        earliest = days.shift(max(needs), item["days"]) if needs else item["due"]
        when = max(item["due"], earliest)
        if i in late:
            when = max(when, days.shift(late[i], item["days"]))
        done[i] = when
        return when
    for i in p["items"]:
        if i not in cut:
            end(i)
    return done


def ripple(p: dict, late: dict[str, date]) -> list[dict]:
    """Every piece of work that moves, in the order it moves."""
    before, after = finish_dates(p), finish_dates(p, late)
    moved = [{"id": i, "name": p["items"][i]["name"], "was": before[i], "now": after[i], "by": days.between(before[i], after[i])} for i in before if after[i] > before[i]]
    return sorted(moved, key=lambda x: (x["now"], x["id"] == "GO"))


def launch(p: dict, late: dict[str, date] | None = None, cut: tuple[str, ...] = ()) -> date:
    return finish_dates(p, late, cut)["GO"]
