"""Does this sound like me? Checks a draft against voice.md."""
from __future__ import annotations

import re

from .load import ROOT

IRREGULAR = "done made sent given taken known written held built chosen told shown found kept left met paid put set"
PASSIVE = re.compile(r"\b(?:is|are|was|were|be|been|being|gets?|got)\s+(?:\w+ly\s+)?(\w{3,}ed|" + "|".join(IRREGULAR.split()) + r")\b", re.I)
STATES = {"blocked", "supposed", "excited", "worried", "stuck", "done", "set", "needed", "approved"}     # describing how something is, not hiding who did it
LIMIT = 25


def words_after(rule: str) -> list[str]:
    text = (ROOT / "voice.md").read_text()
    m = re.search(rf"^- {rule}: (.+)$", text, re.M)
    return [w.strip() for w in m.group(1).split(",")] if m else []


def check(draft: str) -> list[str]:
    out = []
    plain = re.sub(r'"[^"]*"', "", draft)       # other people's words aren't mine to fix
    for m in PASSIVE.finditer(plain):
        if m.group(1).lower() not in STATES:
            out.append(f"Passive: {m.group(0)}")
    if "—" in plain:
        out.append("Em dash")
    low = plain.lower()
    out += [f"Buzzword: {w}" for w in words_after("No buzzwords") if re.search(rf"\b{re.escape(w.lower())}\b", low)]
    out += [f"Drama: {w}" for w in words_after("No drama") if re.search(rf"\b{re.escape(w.lower())}\b", low)]
    for s in re.split(r"(?<=[.!?:])\s+|\n", plain):
        n = len(s.split())
        if n > LIMIT:
            out.append(f"Long sentence ({n} words): {s[:40]}...")
    return out
