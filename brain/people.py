"""Who owes what, who's carrying a lot, and when I'll see them next."""
from __future__ import annotations


def view(p: dict, found: list[dict], claims: list[dict], promises: list[dict]) -> list[dict]:
    out = []
    for n, x in p["people"].items():
        if x["kind"] == "you":
            continue
        work = [t["title"] for t in p["tickets"].values() if t["owner"] == n and t["status"] != "Done"]
        nxt = next((e for e in p["calendar"] if e["start"] > p["now"] and n in e["people"]), None)
        waiting = [f for f in found if f["kind"] in ("question", "decision") and x["kind"] == "leader"]
        out.append({"name": n, "role": x["role"], "work": work, "flags": [f["id"] for f in found if f.get("owner") == n], "promises": [q for q in promises if q["who"] == n],
                    "waiting": [f["proof"][0]["quote"] for f in waiting], "next": nxt and {"title": nxt["title"], "start": nxt["start"]}, "busy": len(work) >= 2})
    return sorted(out, key=lambda q: (-len(q["flags"]), -len(q["promises"]), q["name"]))
