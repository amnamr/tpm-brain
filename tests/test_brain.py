import json
from datetime import date, datetime, timedelta
from types import SimpleNamespace as NS

import pytest

from brain import ask, claude_planner, claude_reader, cli, days, export, forecast, imports, load, meetings, orchestrator, portfolio, reader, schedule, spot, think, voice, weigh, write
from brain.memory import Memory, allowed
from brain.sources import last_sync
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


# ---------- where things come from ----------

def test_a_dropped_connection_is_noticed_and_hides_what_it_missed(tmp_path):
    jira = next(x for x in think.snapshot(at(21))["feeds"] if x["tool"] == "Jira")
    assert jira["stale"] and jira["synced"] == at(20, 16, 0)
    assert not next(x for x in think.snapshot(at(22))["feeds"] if x["tool"] == "Jira")["stale"]
    f = next(x for x in think.snapshot(at(21))["findings"] if x["id"] == "moved:OPS-1")
    assert f["stale"] == ["Jira"]
    for p in load.SAMPLE.glob("*.json"):
        (tmp_path / p.name).write_text(p.read_text())
    t = json.loads((tmp_path / "jira.json").read_text())
    t[1]["log"].append({"at": "2026-10-21T10:00", "field": "status", "to": "Done"})
    (tmp_path / "jira.json").write_text(json.dumps(t))
    assert load.program(at(21), tmp_path)["tickets"]["OPS-2"]["status"] == "Todo"      # Jira was down, so it can't know yet
    assert load.program(at(22), tmp_path)["tickets"]["OPS-2"]["status"] == "Done"


def test_sync_time_without_a_gap():
    assert last_sync({"tool": "Slack"}, at(15, 16, 37)) == at(15, 16, 30)


def test_every_flag_can_be_traced_to_something_read():
    for d in range(5, 24):
        s = think.snapshot(at(d))
        read = {r["id"] for r in s["feed"]}
        assert all(x["id"] in read for f in s["findings"] for x in f["proof"])


# ---------- meetings and promises ----------

def meeting(d, title):
    return next(m for m in think.snapshot(at(d))["upcoming"] if m["title"] == title)


def test_meeting_warnings():
    assert "Clashes with Design check-in" in meeting(15, "Larkline call")["warn"]
    assert any("skip" in w for w in meeting(15, "Design check-in")["warn"])
    assert "Noor owns this and isn't invited" in meeting(15, "Privacy review prep")["warn"]


def test_meeting_prep_is_about_the_meeting():
    asks = " ".join(meeting(15, "Larkline call")["asks"])
    assert "order lookup" in asks and "privacy" not in asks
    assert "toxic" in " ".join(meeting(15, "1:1 with Dana")["asks"])


def test_only_upcoming_meetings():
    s = think.snapshot(at(15))
    assert all(s["now"] < m["start"] <= s["now"] + timedelta(days=7) for m in s["upcoming"])
    assert s["recent"][0]["title"] == "Weekly sync" and s["recent"][0]["decided"]


def test_back_to_back_is_not_a_clash():
    p = load.program(at(15))
    a, b = ({"id": x, "title": x, "start": at(16, h, 0), "end": at(16, h + 1, 0), "people": ["Sam"], "about": ["SPR-1"], "goal": ""} for x, h in (("a", 9), ("b", 10)))
    assert not any("Clash" in w for w in meetings.prep(a, [a, b], [], p)["warn"])


def test_promises():
    def state(d, src):
        s = think.snapshot(at(d))
        return next(q["state"] for q in s["promises"] if q["claim"]["source"] == src)
    assert state(12, "S30") == "Open" and state(14, "S30") == "Kept"
    assert state(20, "S32") == "Open" and state(21, "S32") == "Overdue"
    assert state(13, "E1") == "Overdue" and state(14, "E1") == "Replaced"


# ---------- asking ----------

@pytest.mark.parametrize("q,want", [("will we launch on time?", "Nov 4"), ("what does sam need", "Sam is working on"), ("who owns the open stuff / has no owner", "retention"), ("how is order lookup going", "On track".lower()), ("what did we decide", "10%")])
def test_ask(q, want):
    r = ask.ask(q, think.snapshot(at(15)))
    assert r["known"] and want in r["answer"]


def test_it_says_when_it_doesnt_know():
    for q in ("what's our budget in Brazil?", "", "who won the hockey game"):
        r = ask.ask(q, think.snapshot(at(15)))
        assert not r["known"] and "I don't know" in r["answer"] and not r["sources"]


def test_ask_falls_back_to_search():
    r = ask.ask("donuts", think.snapshot(at(15)))
    assert r["known"] and "donuts" in r["sources"][0]["quote"]


# ---------- real exports ----------

def test_slack_export(tmp_path):
    (tmp_path / "general").mkdir()
    (tmp_path / "users.json").write_text(json.dumps([{"id": "U1", "name": "sam", "profile": {"display_name": "Sam"}}]))
    (tmp_path / "general" / "2026-10-13.json").write_text(json.dumps([
        {"type": "message", "user": "U1", "text": "Waiting on <@U1> and <https://x.co|the doc>", "ts": "1791900000.000100"},
        {"type": "message", "user": "U1", "text": "ok", "ts": "1791900100.0", "thread_ts": "1791900000.000100"}, {"type": "message", "subtype": "channel_join", "text": "joined", "ts": "1.0"}]))
    got = imports.slack(tmp_path)
    assert len(got) == 2 and got[0]["text"] == "Waiting on Sam and the doc" and got[0]["who"] == "Sam" and got[1]["thread"] == got[0]["id"]


@pytest.mark.parametrize("head,row", [("Issue key,Summary,Assignee,Status,Due date,Created", "A-1,Login,Sam,In Progress,16/Oct/26 12:00 AM,05/Oct/26 9:00 AM"), ("ID,Title,Assignee,Status,Due Date,Created", "A-1,Login,Sam,In Progress,2026-10-16,2026-10-05T09:00:00Z")])
def test_tracker_csv(tmp_path, head, row):
    f = tmp_path / "t.csv"
    f.write_text(f"{head}\n{row}\n,,,,,\n")
    t = imports.tickets(f)
    assert len(t) == 1 and (t[0]["id"], t[0]["owner"], t[0]["due"]) == ("A-1", "Sam", "2026-10-16")


def test_importing_again_notices_a_moved_date(tmp_path):
    f = tmp_path / "t.csv"
    head = "ID,Title,Assignee,Status,Due Date\n"
    f.write_text(head + "A-1,Login,Sam,Doing,2026-10-16\n")
    first = imports.tickets(f, now=at(5))
    f.write_text(head + "A-1,Login,Sam,Doing,2026-10-20\n")
    second = imports.tickets(f, first, at(6))
    assert second[0]["log"] == [{"at": at(6).isoformat(), "field": "due", "to": "2026-10-20"}]
    assert imports.tickets(f, second, at(7))[0]["log"] == second[0]["log"]


def test_mail_keeps_only_the_new_part(tmp_path):
    f = tmp_path / "m.mbox"
    f.write_text("From x Wed Oct 14 15:20:00 2026\nFrom: Ivy <ivy@example.com>\nTo: Sam <sam@example.com>\nDate: Wed, 14 Oct 2026 15:20:00 +0000\nMessage-ID: <1@x>\nContent-Type: text/plain\n\nKeys are ready on October 26.\n\nOn Tue, Oct 13, 2026 Sam wrote:\n> Any news?\n")
    got = imports.mail(f)
    assert got[0]["text"] == "Keys are ready on October 26." and got[0]["who"] == "Ivy"


def test_calendar_file(tmp_path):
    f = tmp_path / "c.ics"
    f.write_text("BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nSUMMARY:Sync on SPR-1\r\nDTSTART;TZID=America/Toronto:20261016T110000\r\nDTEND;TZID=America/Toronto:20261016T113000\r\nATTENDEE;CN=Sam;ROLE=REQ:mailto:sam@\r\n example.com\r\nEND:VEVENT\r\nBEGIN:VEVENT\r\nSUMMARY:Holiday\r\nDTSTART;VALUE=DATE:20261012\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n")
    got = imports.calendar(f)
    assert len(got) == 1 and got[0]["people"] == ["Sam"] and got[0]["about"] == ["SPR-1"] and got[0]["start"] == "2026-10-16T11:00:00"


def test_import_then_think(tmp_path):
    n = tmp_path / "notes"
    n.mkdir()
    (n / "2026-10-08 sync.md").write_text("# Sync\n- Someone needs to write the plan.\n")
    dest = tmp_path / "mine"
    assert cli.main(["import", str(dest), "--notes", str(n)]) == 0
    s = think.snapshot(at(9), dest)
    assert [f["kind"] for f in s["findings"]] == ["no_owner"] and s["brief"] is None
    assert cli.main(["--folder", str(dest), "--now", "2026-10-09T10:00", "today"]) == 0


# ---------- several programs at once ----------

def run(d, **k):
    return orchestrator.Run(portfolio.world(at(d)), **k).go()


def plan_a(d=15):
    return {**run(d).bring()[0], "at": at(d).isoformat()}


def test_one_slip_hits_all_three():
    assert run(13).base["late"] == {"sprout": 0, "compost": 0, "harvest": 0}
    r = run(15)
    assert r.base["late"] == {"sprout": 3, "compost": 3, "harvest": 3}
    assert {portfolio.why_late(r.w, r.base, p)[-1]["item"] for p in r.w["programs"]} == {"SPR-1"}


def test_sprout_matches_its_own_page():
    """The portfolio and the Sprout pages can't disagree on the date."""
    for d in (9, 15, 23):
        assert portfolio.simulate(portfolio.world(at(d)))["ends"]["sprout"] == think.snapshot(at(d))["likely"]


@pytest.mark.parametrize("seed", range(12))
def test_nobody_does_two_things_at_once(seed):
    from evals.portfolio import random_world
    mine = {}
    for t in portfolio.simulate(random_world(seed))["tasks"].values():
        if t["owner"]:
            mine.setdefault(t["owner"], []).append((t["start"], t["end"]))
    for spans in mine.values():
        spans.sort()
        assert all(a[1] <= b[0] for a, b in zip(spans, spans[1:]))


def test_plans_that_make_no_sense():
    w = portfolio.world(at(15))
    for bad in [(("first", "CMP-3", "SPR-5"), ("first", "SPR-5", "CMP-3")), (("hand", "CMP-3", "Ravi"),), (("cut", "CMP-3"),), (("fire", "CMP-3", "Sam"),), (("cut", "nope"),), (("first", "CMP-3"),)]:
        assert portfolio.simulate(w, bad) is None


def test_a_new_person_cant_delete_data():
    r = run(15)
    assert ("hand", "CMP-3", "Sam") in r.never
    assert sum(("hand", "CMP-3", "Sam") in m for m in r.tried) == 1
    assert not any(["hand", "CMP-3", "Sam"] in p["moves"] for p in r.bring())


def test_only_brings_plans_that_passed():
    for d in (15, 20, 23):
        r = run(d)
        plans = r.bring()
        assert plans[-1]["id"] == "none" and len(plans) > 2
        assert all(p["ok"] and not p["no"] for p in plans[:-1])
        assert len({str(p["moves"]) for p in plans}) == len(plans)


def test_runs_out_of_steps():
    assert len(run(15, steps=5).trail) == 5


def test_keeps_watching_the_plan_i_picked():
    a = plan_a()
    assert orchestrator.watch(portfolio.world(at(19)), a) is None
    b = orchestrator.watch(portfolio.world(at(20)), a)
    assert b["late"]["compost"] == 1 and b["news"][0]["item"] == "CMP-3"
    w = portfolio.remember(portfolio.world(at(20)), a)
    again = orchestrator.Run(w, b["moves"]).go().bring()
    assert not any(again[0]["late"].values()) and a["moves"][0] in again[0]["moves"]


def test_says_a_plan_broke_once(tmp_path):
    m = Memory(tmp_path / "m.json")
    m.pick_plan(plan_a(), "because", "me", at(15))
    assert not cli.guard(at(19), portfolio.SAMPLE, m)
    assert cli.guard(at(20), portfolio.SAMPLE, m) and not cli.guard(at(21), portfolio.SAMPLE, m)


def test_choose_a_plan(tmp_path, capsys):
    mem = str(tmp_path / "m.json")
    assert cli.main(["--memory", mem, "orchestrate"]) == 0
    assert cli.main(["--memory", mem, "choose", "a", "the date matters"]) == 0
    d = json.loads((tmp_path / "m.json").read_text())
    assert d["plan"]["moves"] == [["cut", "SPR-1"]] and {"Dana", "Sam"} <= {x["to"] for x in d["drafts"]}
    with pytest.raises(SystemExit):
        cli.main(["--memory", mem, "choose", "none", "x"])


def test_claude_can_drive_but_not_cheat():
    calls = [("look", {}), ("check", {"moves": [["cut", "SPR-1"]]}), ("try_plan", {"moves": [["hand", "CMP-3", "Sam"]]}), ("check", {"moves": [["hand", "CMP-3", "Sam"]]}), ("send_email", {}), ("try_plan", {"moves": [["x"], 7]}),
             ("try_plan", {"moves": [["cut", "SPR-1"]]}), ("check", {"moves": [["cut", "SPR-1"]]}), ("finish", {})]
    sent = []

    def create(**k):
        sent.append(len(k["messages"]))
        n, a = calls[len(sent) - 1]
        return NS(content=[NS(type="tool_use", id=str(len(sent)), name=n, input={**a, "why": "because"})])
    r = run_with(claude_planner.Claude(NS(messages=NS(create=create))))
    saw = [t["saw"] for t in r.trail]
    assert saw[1] == saw[4] == "I can't do that."
    assert [p["id"] for p in r.bring()] == ["A", "none"] and r.bring()[0]["moves"] == [["cut", "SPR-1"]]


def run_with(planner):
    return orchestrator.Run(portfolio.world(at(15))).go(planner)
