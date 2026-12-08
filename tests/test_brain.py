import json
from datetime import date, datetime, timedelta
from types import SimpleNamespace as NS

import pytest

from brain import claude_reader, cli, days, export, forecast, load, reader, schedule, spot, think, voice, weigh, write
from brain.memory import Memory, allowed
from evals import run as evals


def at(d, h=16, m=30):
    return datetime(2026, 10, d, h, m)


def ids(d):
    return {f["id"] for f in think.snapshot(at(d))["findings"]}


# ---------- dates ----------

def test_workdays_skip_weekends():
    assert days.shift(date(2026, 10, 30), 1) == date(2026, 11, 2)
    assert days.shift(date(2026, 11, 2), -1) == date(2026, 10, 30)
    assert days.between(date(2026, 10, 30), date(2026, 11, 4)) == 3
    assert days.between(date(2026, 11, 4), date(2026, 10, 30)) == -3


@pytest.mark.parametrize("text,want", [("ready on October 26", (10, 26)), ("by Friday", (10, 16)), ("tomorrow", (10, 15)), ("2026-10-20", (10, 20)), ("maybe Oct 99", None), ("soon", None)])
def test_dates_people_write(text, want):
    assert days.find(text, date(2026, 10, 14)) == (date(2026, *want) if want else None)


# ---------- noticing ----------

def test_never_knows_the_future():
    assert not ids(6)
    assert "late:SPR-1" not in {f["id"] for f in think.snapshot(at(14, 15, 0))["findings"]}
    assert "late:SPR-1" in {f["id"] for f in think.snapshot(at(14, 15, 30))["findings"]}


def test_decoys_dont_fool_it():
    seen = set().union(*(ids(d) for d in range(5, 24)))
    assert "moved:SPR-3" not in seen             # agreed in a meeting
    assert "scope:SPR-8" not in seen             # so was this
    assert "question:S6" not in seen             # Dana got an answer
    assert not any("S11" in i or "S5" in i for i in seen)     # donuts, and a blocked calendar


def test_a_blocker_that_clears_goes_away():
    assert "blocked:SPR-4" in ids(7) and "blocked:SPR-4" not in ids(8)


def test_owning_up_in_the_tracker_closes_the_conflict():
    assert "blocked:SPR-1" in ids(22) and "blocked:SPR-1" not in ids(23)


def test_someone_taking_it_closes_no_owner():
    p = load.program(at(8))
    p["messages"].append({"id": "x", "at": at(8), "who": "Sam", "where": "#sprout", "tool": "Slack", "text": "I'll take it", "thread": "M2"})
    claims, _ = reader.trust(reader.read(p), p)
    assert "no_owner:M2" not in {f["id"] for f in spot.spot(p, claims)}


def test_only_four_things_interrupt():
    why = {f["interrupt"] for d in range(5, 24) for f in think.snapshot(at(d))["findings"]} - {None}
    assert why <= {"The launch date is in danger", "It's a privacy, legal, or safety problem", "A decision is due within a day", "A leader is waiting for an answer"}


def test_every_flag_has_a_source():
    assert all(f["proof"] for d in range(5, 24) for f in think.snapshot(at(d))["findings"])


# ---------- not trusting the reader ----------

def test_made_up_quotes_and_work_are_thrown_out():
    p = load.program(at(15))
    bad = [{"kind": "blocked", "item": "SPR-1", "source": "S9", "quote": "Larkline went bankrupt", "when": None}, {"kind": "blocked", "item": "SPR-99", "source": "S9", "quote": "Still waiting", "when": None},
           {"kind": "blocked", "item": "SPR-1", "source": "nope", "quote": "x", "when": None}, {"kind": "blocked", "item": "SPR-1", "source": "S9", "quote": "", "when": None}]
    good, why = reader.trust(bad, p)
    assert not good and len(why) == 4


def test_the_source_decides_who_said_it():
    p = load.program(at(15))
    good, _ = reader.trust([{"kind": "decided", "item": None, "source": "S9", "quote": "Still waiting", "when": None, "who": "Dana", "at": at(1)}], p)
    assert good[0]["who"] == "Sam"


def test_claude_reader_survives_a_bad_reply():
    def reply(claims):
        return NS(messages=NS(create=lambda **k: NS(content=[NS(type="text", text="hi"), NS(type="tool_use", input={"claims": claims})])))
    p = load.program(at(15))
    ok = {"kind": "blocked", "source": "S9", "quote": "Still waiting on the api keys from Larkline.", "item": "SPR-1", "when": "not a date"}
    got = claude_reader.read(p, client=reply([ok, {"kind": "fire everyone"}, "junk", None]))
    assert len(got) == 1 and got[0]["when"] is None and reader.trust(got, p)[0]
    assert claude_reader.read(p, client=reply(None)) == []


# ---------- looking ahead and weighing ----------

def test_ripple_reaches_launch():
    p = load.program(at(14))
    assert forecast.launch(p) == p["launch"]
    r = forecast.ripple(p, {"SPR-1": date(2026, 10, 26)})
    assert [x["id"] for x in r] == ["SPR-1", "SPR-5", "GO"] and r[-1]["now"] == date(2026, 11, 4)
    assert forecast.launch(p, cut=("SPR-1",)) == p["launch"]


def test_doing_nothing_is_always_an_option_and_the_lean_is_real():
    for d in range(14, 24):
        b = think.snapshot(at(d))["brief"]
        if b:
            assert b["options"][-1]["id"] == "wait" and b["lean"] in {o["id"] for o in b["options"][:-1]}
            assert b["by"] > date(2026, 10, d)


def test_waiting_makes_the_backup_worse():
    def backup(d):
        return next(o["late"] for o in think.snapshot(at(d))["brief"]["options"] if o["id"] == "backup")
    assert backup(14) <= 0 < backup(22)


def test_weigh_works_without_a_cut_or_backup():
    p = load.program(at(14))
    b = weigh.weigh(p, "SPR-3", date(2026, 11, 2), [])
    assert [o["id"] for o in b["options"]] == ["move", "wait"] and b["lean"] == "move"


# ---------- sounding like me ----------

@pytest.mark.parametrize("text", ["The ticket was updated.", "Let's circle back.", "This is critical.", "One thing — another.", "word " * 30])
def test_not_my_voice(text):
    assert voice.check(text)


@pytest.mark.parametrize("text", ["Sam will ask the vendor today.", "We're blocked.", 'Dana said, "It was decided."'])
def test_my_voice(text):
    assert not voice.check(text)


def test_director_hears_the_biggest_risk_first():
    s = think.snapshot(at(22))
    assert write.director(s).startswith("Biggest risk: order lookup")
    assert "My plan: launch without order lookup" in write.director({**s, "picked": "cut"})


def test_juniors_hear_why_and_when_to_ask():
    t = write.team(think.snapshot(at(15)))
    assert "Sam" in t and "Why:" in t and "3pm" in t


def test_quiet_days_are_short():
    s = think.snapshot(at(6))
    assert len(write.morning(s).split()) < 12 and "on track" in write.director(s)


# ---------- the schedule ----------

def test_right_job_right_day():
    def names(d, h, m=0):
        return {j["name"] for j, _ in schedule.due(at(d, h, m), {})}
    assert "Director update" in names(15, 14, 1) and "Director update" not in names(16, 14, 1)
    assert "Risk check" in names(14, 11) and "Week ahead" in names(12, 9, 30)


def test_a_week_away_means_one_brief_not_five():
    due = [j["name"] for j, _ in schedule.due(at(16, 9), {"Morning brief": at(5, 8).isoformat()})]
    assert due.count("Morning brief") == 1


def test_tick_twice_does_nothing_twice(tmp_path):
    mem = Memory(tmp_path / "m.json")
    assert cli.tick(at(15), mem, load.SAMPLE, reader.read)
    n = len(mem.d["drafts"])
    again = Memory(tmp_path / "m.json")
    assert cli.tick(at(15), again, load.SAMPLE, reader.read) == [] and len(again.d["drafts"]) == n


def test_urgent_things_skip_the_schedule_once(tmp_path):
    mem = Memory(tmp_path / "m.json")
    cli.tick(at(14, 11, 0), mem, load.SAMPLE, reader.read)
    assert any(x.startswith("Heads up: Ivy") for x in cli.tick(at(14, 15, 30), mem, load.SAMPLE, reader.read))
    assert not cli.tick(at(14, 15, 45), mem, load.SAMPLE, reader.read)


# ---------- what it may do alone ----------

def test_permissions():
    assert all(allowed(a) for a in ("add_risk", "change_level", "log_decision", "draft"))
    assert not any(allowed(a) for a in ("send", "change_ticket", "pick_option", "delete", ""))
    assert allowed("send", "me") and not allowed("delete", "me")


def test_it_cannot_decide_or_send_for_me(tmp_path):
    mem = Memory(tmp_path / "m.json")
    for d in range(5, 24):
        cli.tick(at(d), mem, load.SAMPLE, reader.read)
    assert mem.d["drafts"] and all(x["status"] == "waiting" for x in mem.d["drafts"])
    assert {x["action"] for x in mem.d["log"]} <= {"add_risk", "change_level", "log_decision", "draft"}
    with pytest.raises(PermissionError):
        mem.do("send", "x", at(5))


def test_picking_is_logged_with_my_reason(tmp_path):
    mem, s = Memory(tmp_path / "m.json"), think.snapshot(at(15))
    mem.pick(s["brief"], "cut", "protect the date", "me", at(15))
    assert "protect the date" in json.dumps(mem.d["decisions"]) and mem.d["log"][-1]["by"] == "me"
    with pytest.raises(KeyError):
        mem.pick(s["brief"], "panic", "", "me", at(15))


# ---------- the whole thing ----------

def test_command_line(tmp_path, capsys):
    m = ["--memory", str(tmp_path / "m.json")]
    assert cli.main([*m, "today"]) == 0 and "I'd lean toward" in capsys.readouterr().out
    cli.main([*m, "tick"])
    cli.main([*m, "drafts"])
    assert "Sounds like you." in capsys.readouterr().out
    cli.main([*m, "approve", "1"])
    cli.main([*m, "decide", "cut", "protect the date"])
    assert "My plan" in capsys.readouterr().out
    with pytest.raises(SystemExit):
        cli.main([*m, "approve", "999"])


def test_web_demo_shows_real_output():
    assert (load.ROOT / "site" / "data.js").read_text() == export.text(), "Run python -m brain.export"


def test_scores_stay_above_their_bars():
    assert evals.main() == 0


def test_replay_matches_a_fresh_look():
    last = think.replay(at(23))[-1]
    assert {f["id"] for f in last["findings"]} == ids(23)
    assert timedelta(0) <= at(23) - last["now"]
