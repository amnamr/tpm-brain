// Made by python -m brain.export. Don't edit by hand.
const BRAIN = {
"name": "Sprout",
"about": "Fernway, a made-up plant shop, is launching an AI help assistant called Sprout.",
"kickoff": "2026-10-05",
"launch": "2026-10-30",
"jobs": [
{
"name": "Morning brief",
"days": [
"mon",
"tue",
"wed",
"thu",
"fri"
],
"at": "08:30",
"draft": "morning",
"for": "You"
},
{
"name": "Follow-ups",
"days": [
"mon",
"tue",
"wed",
"thu",
"fri"
],
"at": "16:30",
"draft": "nudges",
"for": "People who owe something"
},
{
"name": "Week ahead",
"days": [
"mon"
],
"at": "09:00",
"draft": "team",
"for": "Juniors and the team"
},
{
"name": "Risk check",
"days": [
"wed"
],
"at": "10:00",
"draft": "leads",
"for": "Leads"
},
{
"name": "Director update",
"days": [
"thu"
],
"at": "14:00",
"draft": "director",
"for": "Dana"
},
{
"name": "Was I right?",
"days": [
"fri"
],
"at": "15:00",
"draft": "friday",
"for": "You"
}
],
"suggest": [
"Will we launch on time?",
"What are the biggest risks?",
"What has no owner?",
"What does Sam need?",
"What's my next meeting?",
"What have we decided?"
],
"skip": [
"a",
"about",
"an",
"and",
"any",
"are",
"be",
"can",
"could",
"did",
"do",
"does",
"for",
"get",
"got",
"had",
"has",
"have",
"how",
"i",
"if",
"in",
"is",
"it",
"many",
"me",
"much",
"my",
"of",
"on",
"or",
"our",
"re",
"s",
"should",
"that",
"the",
"there",
"they",
"this",
"to",
"us",
"was",
"we",
"were",
"what",
"when",
"where",
"which",
"who",
"why",
"will",
"with",
"you"
],
"total": 18,
"portfolio": {
"programs": [
{
"id": "sprout",
"name": "Sprout",
"what": "The AI help assistant",
"fixed": false,
"stakes": "Dana told the board October 30",
"launch": "2026-10-30",
"go": "GO"
},
{
"id": "compost",
"name": "Compost",
"what": "Deleting old customer data",
"fixed": true,
"stakes": "It's a legal deadline, so it can't move",
"launch": "2026-11-06",
"go": "CMP-GO"
},
{
"id": "harvest",
"name": "Harvest",
"what": "The holiday gift shop",
"fixed": false,
"stakes": "The holiday ads start November 12",
"launch": "2026-11-12",
"go": "HRV-GO"
}
],
"days": [
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are on track.",
"why": "Everyone has room to finish what they own.",
"now": {
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "All three land on time.",
"good": true
}
],
"plans": [
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Nothing"
],
"ok": false,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "SPR-4",
"name": "Chat design",
"program": "sprout",
"who": "Lucia",
"start": "2026-10-09",
"end": "2026-10-14"
},
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 0,
"steps": 1
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Launch Sprout without order lookup. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Customers check orders on the website for now",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": []
}
],
"tried": 17,
"steps": 30
}
},
{
"id": "B",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Use a nightly order file for Sprout",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Use a nightly order file for Sprout. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"backup",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Order info up to a day old",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": []
}
],
"tried": 17,
"steps": 30
}
},
{
"id": "C",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Marcus does Compost's delete job before Sprout's full testing",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Marcus does Compost's delete job before Sprout's full testing\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4.\n\nAny concerns?"
},
{
"to": "Marcus",
"text": "Hi Marcus, could you do Compost's delete job before Sprout's full testing? It helps us land more of our dates. What would make that hard?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Sprout is 4 days late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus does Harvest's gift checkout before Sprout's full testing",
"saw": "Sprout is 7 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Sprout moves to Nov 5",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [],
"result": "Sprout is 4 days late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": []
}
],
"tried": 17,
"steps": 32
}
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 11",
"Harvest moves to Nov 17"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 12,
"steps": 27
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Launch Sprout without order lookup. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Customers check orders on the website for now",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": []
}
],
"tried": 17,
"steps": 30
}
},
{
"id": "B",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Use a nightly order file for Sprout",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-20",
"end": "2026-10-23"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-20",
"end": "2026-10-23"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Use a nightly order file for Sprout. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Sam can't get to Compost's old data search. That holds up Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Priya from Harvest's gift finder. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam does Compost's old data search before Sprout's order lookup?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus. Sam does Compost's old data search before Sprout's order lookup",
"saw": "Sprout is 3 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus. Sam does Compost's old data search before Sprout's order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Harvest without the gift finder?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus. Launch Harvest without the gift finder",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus. Launch Harvest without the gift finder",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"backup",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"HRV-2"
]
],
"name": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus. Launch Harvest without the gift finder",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old",
"Shoppers browse for gifts themselves",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-20",
"end": "2026-10-23"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-23",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout",
"Priya takes Compost's delete job from Marcus",
"Launch Harvest without the gift finder"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n- Priya takes Compost's delete job from Marcus\n- Launch Harvest without the gift finder\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old; shoppers browse for gifts themselves; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Priya",
"text": "Hi Priya, here's the new plan: we launch Harvest without the gift finder. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"backup",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Order info up to a day old",
"Harvest moves to Nov 13",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-20",
"end": "2026-10-23"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-23",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-11-02",
"end": "2026-11-06"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Use a nightly order file for Sprout",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 13, 1 day late.\n\nWhat we give up: order info up to a day old; Harvest moves to Nov 13; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "C",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Order info up to a day old",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-20",
"end": "2026-10-23"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": []
}
],
"tried": 19,
"steps": 34
}
},
{
"id": "C",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Marcus does Compost's delete job before Sprout's full testing",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Marcus does Compost's delete job before Sprout's full testing\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4.\n\nAny concerns?"
},
{
"to": "Marcus",
"text": "Hi Marcus, could you do Compost's delete job before Sprout's full testing? It helps us land more of our dates. What would make that hard?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Sprout is 4 days late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus does Harvest's gift checkout before Sprout's full testing",
"saw": "Sprout is 7 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Sprout moves to Nov 5",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [],
"result": "Sprout is 4 days late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": []
}
],
"tried": 17,
"steps": 32
}
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 11",
"Harvest moves to Nov 17"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 12,
"steps": 27
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Launch Sprout without order lookup. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Customers check orders on the website for now",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": []
}
],
"tried": 17,
"steps": 30
}
},
{
"id": "B",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Use a nightly order file for Sprout",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Use a nightly order file for Sprout. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Order info up to a day old",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": []
}
],
"tried": 18,
"steps": 31
}
},
{
"id": "C",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Marcus does Compost's delete job before Sprout's full testing",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Marcus does Compost's delete job before Sprout's full testing\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4.\n\nAny concerns?"
},
{
"to": "Marcus",
"text": "Hi Marcus, could you do Compost's delete job before Sprout's full testing? It helps us land more of our dates. What would make that hard?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Sprout is 4 days late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus does Harvest's gift checkout before Sprout's full testing",
"saw": "Sprout is 7 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Sprout moves to Nov 5",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [],
"result": "Sprout is 4 days late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": []
}
],
"tried": 17,
"steps": 32
}
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 11",
"Harvest moves to Nov 17"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 12,
"steps": 27
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 3 days late. Harvest is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Launch Sprout without order lookup. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Compost's delete job from Marcus",
"saw": "No. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"cut",
"SPR-1"
],
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Launch Sprout without order lookup. Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Launch Sprout without order lookup",
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Launch Sprout without order lookup\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"cut",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Customers check orders on the website for now",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Launch Sprout without order lookup"
],
"messages": []
}
],
"tried": 17,
"steps": 30
}
},
{
"id": "B",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Use a nightly order file for Sprout",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Order info up to a day old"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Use a nightly order file for Sprout\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: order info up to a day old.\n\nAny concerns?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we use a nightly order file for Sprout. What do you need from me to make that work?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Compost is 1 day late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Use a nightly order file for Sprout. Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Compost is 4 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Compost's delete job from Marcus",
"saw": "Compost is 2 days late. Harvest is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Compost's delete job from Marcus",
"saw": "Compost is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift shop testing from Sam",
"saw": "Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "Compost is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout. Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"backup",
"SPR-1"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 0,
"compost": 1,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-09",
"harvest": "2026-11-13"
},
"gives": [
"Order info up to a day old",
"Compost moves to Nov 9",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Compost is 1 day late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-27",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-03",
"end": "2026-11-05"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Use a nightly order file for Sprout"
],
"messages": []
}
],
"tried": 19,
"steps": 31
}
},
{
"id": "C",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Marcus does Compost's delete job before Sprout's full testing",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Marcus does Compost's delete job before Sprout's full testing\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4.\n\nAny concerns?"
},
{
"to": "Marcus",
"text": "Hi Marcus, could you do Compost's delete job before Sprout's full testing? It helps us land more of our dates. What would make that hard?"
}
],
"breaks": {
"day": 11,
"what": "Your plan stopped working. Sprout is 4 days late. Harvest is 1 day late.",
"news": [
{
"at": "2026-10-20T11:40:00",
"item": "CMP-3",
"days": 5,
"who": "Marcus",
"tool": "Slack",
"where": "#compost",
"quote": "We found two more places with old customer data. The delete job is more like 5 days now."
}
],
"title": "Two of three launches are late for the same reason.",
"why": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Marcus is already on Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Sprout's full testing. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus does Harvest's gift checkout before Sprout's full testing",
"saw": "Sprout is 7 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Sprout's full testing from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Compost's delete job from Marcus",
"saw": "That can't work.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 4 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Priya takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing. Sam takes Harvest's gift checkout from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
]
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
]
},
{
"id": "none",
"moves": [
[
"first",
"CMP-3",
"SPR-5"
]
],
"name": "Keep the plan as it is",
"late": {
"sprout": 4,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-05",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Sprout moves to Nov 5",
"Harvest moves to Nov 13"
],
"ok": false,
"no": [],
"result": "Sprout is 4 days late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-29"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-29",
"end": "2026-11-03"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Marcus does Compost's delete job before Sprout's full testing"
],
"messages": []
}
],
"tried": 17,
"steps": 32
}
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 3,
"harvest": 3
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-11",
"harvest": "2026-11-17"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 11",
"Harvest moves to Nov 17"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 3 days late. Harvest is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-05",
"end": "2026-11-10"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-05",
"end": "2026-11-09"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-10",
"end": "2026-11-13"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 12,
"steps": 27
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Compost is 2 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": null
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
],
"breaks": null
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 13",
"Harvest moves to Nov 19"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 13,
"steps": 29
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Sprout is 1 day late. Compost is 3 days late. Harvest is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": null
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
],
"breaks": null
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 13",
"Harvest moves to Nov 19"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 13,
"steps": 29
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 4 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Sprout is 2 days late. Compost is 4 days late. Harvest is 4 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Use a nightly order file for Sprout",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": null
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Sprout moves to Nov 4",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-22",
"end": "2026-10-30"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-30",
"end": "2026-11-05"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: Sprout moves to Nov 4; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
],
"breaks": null
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 13",
"Harvest moves to Nov 19"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 13,
"steps": 29
},
{
"title": "All three launches are late for the same reason.",
"why": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"now": {
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
]
},
"trail": [
{
"tool": "look",
"why": "See how late everything is",
"plan": "",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Compost up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That holds up Compost's sign-off.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing. That keeps Marcus from Compost's delete job. Compost's delete job also needs 2 more days than planned. That keeps Marcus from Harvest's gift checkout. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Compost's delete job before Sprout's full testing?",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Sprout is 5 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Compost's delete job before Sprout's full testing",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Marcus does Harvest's gift checkout before Compost's delete job?",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Marcus does Harvest's gift checkout before Compost's delete job",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Launch Sprout without order lookup",
"saw": "Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Launch Sprout without order lookup",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if we use a nightly order file for Sprout?",
"plan": "Use a nightly order file for Sprout",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Compost's delete job from Marcus?",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "try_plan",
"why": "What if Sam takes Compost's delete job from Marcus?",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "Sprout is 3 days late. Compost is 3 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Compost's delete job from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move. Sam is new, and deleted data can't come back. That needs someone senior. I won't suggest that again.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Sprout's full testing from Marcus?",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Sprout's full testing from Marcus?",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "Sprout is 4 days late. Compost is 1 day late. Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Sprout's full testing from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Marcus takes Harvest's gift shop testing from Sam?",
"plan": "Marcus takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift shop testing from Sam?",
"plan": "Priya takes Harvest's gift shop testing from Sam",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 6 days late.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Priya takes Harvest's gift checkout from Marcus?",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late. Harvest is 2 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "try_plan",
"why": "What if Sam takes Harvest's gift checkout from Marcus?",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "Sprout is 3 days late. Compost is 5 days late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Sam takes Harvest's gift checkout from Marcus",
"saw": "No. Compost can't be late. It's a legal deadline, so it can't move.",
"good": false
},
{
"tool": "why",
"why": "Find out what's holding Sprout up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Sprout's order lookup can't start until Oct 26. That holds up Sprout's full testing.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Priya takes Compost's delete job from Marcus",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Priya from Harvest's gift finder. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Sprout without order lookup?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Harvest is 1 day late.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Passes every rule.",
"good": true
},
{
"tool": "why",
"why": "Find out what's holding Harvest up",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"saw": "Compost's delete job needs 2 more days than planned. That keeps Priya from Harvest's gift finder. That holds up Harvest's gift shop testing.",
"good": true
},
{
"tool": "try_plan",
"why": "What if we launch Harvest without the gift finder?",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup. Launch Harvest without the gift finder",
"saw": "All three land on time.",
"good": true
},
{
"tool": "check",
"why": "Get a second opinion",
"plan": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup. Launch Harvest without the gift finder",
"saw": "Passes every rule.",
"good": true
}
],
"plans": [
{
"id": "A",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
],
[
"cut",
"HRV-2"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup. Launch Harvest without the gift finder",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 0
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-12"
},
"gives": [
"Customers check orders on the website for now",
"Shoppers browse for gifts themselves",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "All three land on time.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-23",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-05",
"end": "2026-11-10"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup",
"Launch Harvest without the gift finder"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n- Launch Harvest without the gift finder\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 12, on time.\n\nWhat we give up: customers check orders on the website for now; shoppers browse for gifts themselves; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
},
{
"to": "Priya",
"text": "Hi Priya, here's the new plan: we launch Harvest without the gift finder. What do you need from me to make that work?"
}
],
"breaks": null
},
{
"id": "B",
"moves": [
[
"hand",
"CMP-3",
"Priya"
],
[
"cut",
"SPR-1"
]
],
"name": "Priya takes Compost's delete job from Marcus. Launch Sprout without order lookup",
"late": {
"sprout": 0,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-10-30",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Customers check orders on the website for now",
"Harvest moves to Nov 13",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-22",
"end": "2026-10-27"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-23",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-11-02",
"end": "2026-11-06"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-10-30",
"end": "2026-11-04"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus",
"Launch Sprout without order lookup"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n- Launch Sprout without order lookup\n\nWhere that leaves us: Sprout: Oct 30, on time. Compost: Nov 6, on time. Harvest: Nov 13, 1 day late.\n\nWhat we give up: customers check orders on the website for now; Harvest moves to Nov 13; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
},
{
"to": "Sam",
"text": "Hi Sam, here's the new plan: we launch Sprout without order lookup. What do you need from me to make that work?"
}
],
"breaks": null
},
{
"id": "C",
"moves": [
[
"hand",
"CMP-3",
"Priya"
]
],
"name": "Priya takes Compost's delete job from Marcus",
"late": {
"sprout": 3,
"compost": 0,
"harvest": 1
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-06",
"harvest": "2026-11-13"
},
"gives": [
"Sprout moves to Nov 4",
"Harvest moves to Nov 13",
"Priya gets extra work"
],
"ok": true,
"no": [],
"result": "Sprout is 3 days late. Harvest is 1 day late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Priya",
"start": "2026-10-23",
"end": "2026-11-02"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-11-02",
"end": "2026-11-06"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-05"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-02",
"end": "2026-11-04"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-06",
"end": "2026-11-11"
}
],
"steps": [
"Priya takes Compost's delete job from Marcus"
],
"messages": [
{
"to": "Dana",
"text": "Hi Dana, here's the plan for all our programs.\n\n- Priya takes Compost's delete job from Marcus\n\nWhere that leaves us: Sprout: Nov 4, 3 days late. Compost: Nov 6, on time. Harvest: Nov 13, 1 day late.\n\nWhat we give up: Sprout moves to Nov 4; Harvest moves to Nov 13; Priya gets extra work.\n\nAny concerns?"
},
{
"to": "Priya",
"text": "Hi Priya, could you take Compost's delete job from Marcus? Marcus has too much that week. What would it push out for you?"
},
{
"to": "Marcus",
"text": "Hi Marcus, you've got a lot that week, so I asked Priya to take Compost's delete job. Could you walk Priya through it?"
}
],
"breaks": null
},
{
"id": "none",
"moves": [],
"name": "Do nothing",
"late": {
"sprout": 3,
"compost": 5,
"harvest": 5
},
"ends": {
"sprout": "2026-11-04",
"compost": "2026-11-13",
"harvest": "2026-11-19"
},
"gives": [
"Sprout moves to Nov 4",
"Compost moves to Nov 13",
"Harvest moves to Nov 19"
],
"ok": false,
"no": [
"Compost can't be late. It's a legal deadline, so it can't move."
],
"result": "Sprout is 3 days late. Compost is 5 days late. Harvest is 5 days late.",
"bars": [
{
"id": "OPS-1",
"name": "Privacy review",
"program": "sprout",
"who": "Noor",
"start": "2026-10-14",
"end": "2026-10-19"
},
{
"id": "SPR-1",
"name": "Order lookup",
"program": "sprout",
"who": "Sam",
"start": "2026-10-26",
"end": "2026-10-28"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-15",
"end": "2026-10-20"
},
{
"id": "SPR-2",
"name": "Answer quality",
"program": "sprout",
"who": "Priya",
"start": "2026-10-16",
"end": "2026-10-21"
},
{
"id": "CMP-1",
"name": "Old data search",
"program": "compost",
"who": "Sam",
"start": "2026-10-19",
"end": "2026-10-22"
},
{
"id": "CMP-2",
"name": "Data rules",
"program": "compost",
"who": "Noor",
"start": "2026-10-20",
"end": "2026-10-22"
},
{
"id": "HRV-3",
"name": "Gift page design",
"program": "harvest",
"who": "Lucia",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "OPS-2",
"name": "Support training",
"program": "sprout",
"who": "Ben",
"start": "2026-10-21",
"end": "2026-10-26"
},
{
"id": "SPR-5",
"name": "Full testing",
"program": "sprout",
"who": "Marcus",
"start": "2026-10-28",
"end": "2026-11-02"
},
{
"id": "CMP-3",
"name": "Delete job",
"program": "compost",
"who": "Marcus",
"start": "2026-11-02",
"end": "2026-11-09"
},
{
"id": "OPS-3",
"name": "Launch email",
"program": "sprout",
"who": "Ravi",
"start": "2026-10-27",
"end": "2026-10-28"
},
{
"id": "HRV-2",
"name": "Gift finder",
"program": "harvest",
"who": "Priya",
"start": "2026-10-28",
"end": "2026-11-03"
},
{
"id": "HRV-1",
"name": "Gift checkout",
"program": "harvest",
"who": "Marcus",
"start": "2026-11-09",
"end": "2026-11-12"
},
{
"id": "CMP-4",
"name": "Sign-off",
"program": "compost",
"who": "Noor",
"start": "2026-11-09",
"end": "2026-11-11"
},
{
"id": "HRV-4",
"name": "Holiday ads",
"program": "harvest",
"who": "Ravi",
"start": "2026-11-03",
"end": "2026-11-06"
},
{
"id": "HRV-5",
"name": "Gift shop testing",
"program": "harvest",
"who": "Sam",
"start": "2026-11-12",
"end": "2026-11-17"
}
],
"steps": [],
"messages": [],
"breaks": null
}
],
"tried": 14,
"steps": 32
}
]
},
"days": [
{
"day": "2026-10-05",
"likely": "2026-10-30",
"late": 0,
"findings": [],
"brief": null,
"drafts": {
"morning": "Quiet morning. We're on track for Oct 30.",
"leads": "Nothing changed since the last risk check.",
"friday": "I haven't flagged anything yet, so there's nothing to check.",
"director": {
"none": "No big risks this week. We're on track for Oct 30."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nEverything's on track for Oct 30. If something feels off, tell me early. I'd rather know."
}
},
"nudges": [],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 1,
"claims": 0,
"flags": 0
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 0,
"claims": 0,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 5,
"claims": 0,
"flags": 0
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 3,
"claims": 0,
"flags": 0
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-05T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-05T09:00:00",
"text": "Order lookup: Todo, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-05T09:00:00",
"text": "Answer quality: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Handoff to a person: Todo, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-05T09:00:00",
"text": "Chat design: Todo, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-05T09:00:00",
"text": "Privacy review: Todo, due 2026-10-19",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"end": "2026-10-08T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [],
"warn": [
"Nothing's open, so it could be a message"
],
"flags": []
},
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"end": "2026-10-09T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [],
"warn": [],
"flags": []
}
],
"recent": [
{
"id": "C1",
"title": "Kickoff",
"start": "2026-10-05T09:30:00",
"notes": true,
"decided": [
"Decided to launch to 10% of customers on October 30.",
"Dana approved the plan."
],
"todo": []
}
],
"people": [
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
}
],
"promises": [],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "Todo",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "Todo",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Todo",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "Todo",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says todo, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says todo, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says todo, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says todo, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says todo, due Oct 19.",
"sources": []
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "No big ones right now.",
"sources": []
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "Everything I've read has an owner.",
"sources": []
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 8 at 10:30AM. Nothing to raise.",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
}
]
}
],
"score": {
"flagged": 0,
"right": 0,
"missed": [],
"due": 0
},
"read": 10
},
{
"day": "2026-10-06",
"likely": "2026-10-30",
"late": 0,
"findings": [],
"brief": null,
"drafts": {
"morning": "Quiet morning. We're on track for Oct 30.",
"leads": "Nothing changed since the last risk check.",
"friday": "I haven't flagged anything yet, so there's nothing to check.",
"director": {
"none": "No big risks this week. We're on track for Oct 30."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nEverything's on track for Oct 30. If something feels off, tell me early. I'd rather know."
}
},
"nudges": [],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 2,
"claims": 0,
"flags": 0
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 5,
"claims": 0,
"flags": 0
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 3,
"claims": 0,
"flags": 0
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-06T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Handoff to a person: Todo, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-05T09:00:00",
"text": "Privacy review: Todo, due 2026-10-19",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"end": "2026-10-08T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [],
"warn": [
"Nothing's open, so it could be a message"
],
"flags": []
},
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"end": "2026-10-09T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [],
"warn": [],
"flags": []
}
],
"recent": [
{
"id": "C1",
"title": "Kickoff",
"start": "2026-10-05T09:30:00",
"notes": true,
"decided": [
"Decided to launch to 10% of customers on October 30.",
"Dana approved the plan."
],
"todo": []
}
],
"people": [
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open",
"tool": "Email"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "Todo",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says todo, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says todo, due Oct 19.",
"sources": []
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "No big ones right now.",
"sources": []
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "Everything I've read has an owner.",
"sources": []
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 8 at 10:30AM. Nothing to raise.",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
}
]
}
],
"score": {
"flagged": 0,
"right": 0,
"missed": [],
"due": 0
},
"read": 12
},
{
"day": "2026-10-07",
"likely": "2026-10-30",
"late": 0,
"findings": [
{
"id": "blocked:SPR-4",
"title": "Says on track, but it's stuck",
"name": "Chat design",
"what": "Linear says Chat design is on track, but Lucia says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"on": "",
"quote": "Chat design: On track, due Oct 14",
"id": "SPR-4"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"on": "2026-10-07",
"quote": "SPR-4 is blocked on icons from the brand team.",
"id": "S3"
}
],
"new": true,
"plan": "Lucia, can you update the ticket and tell me what you need?",
"nudge": "Hey Lucia, sounds like chat design is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Lucia",
"stale": []
}
],
"brief": null,
"drafts": {
"morning": "Nothing needs you right now. I'm watching 1.",
"leads": "New: chat design. Linear says Chat design is on track, but Lucia says it's stuck.",
"friday": "I've flagged 1 problem so far. 0 were real.",
"director": {
"none": "Biggest risk: chat design. Linear says Chat design is on track, but Lucia says it's stuck.\nMy plan: Lucia, can you update the ticket and tell me what you need?"
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nLucia, please update the ticket for chat design.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Lucia",
"item": "SPR-4",
"about": "blocked:SPR-4",
"text": "Hey Lucia, sounds like chat design is stuck, but the ticket says on track. What do you need? I can help clear it."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 3,
"claims": 1,
"flags": 1
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 5,
"claims": 0,
"flags": 1
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 3,
"claims": 0,
"flags": 0
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-07T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-07T11:00:00",
"text": "Privacy review: On track, due 2026-10-19",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-4"
]
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": [
"blocked:SPR-4"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"end": "2026-10-08T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Lucia, what's really going on with chat design, and what do you need?"
],
"warn": [],
"flags": [
"blocked:SPR-4"
]
},
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"end": "2026-10-09T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [],
"warn": [],
"flags": []
}
],
"recent": [
{
"id": "C1",
"title": "Kickoff",
"start": "2026-10-05T09:30:00",
"notes": true,
"decided": [
"Decided to launch to 10% of customers on October 30.",
"Dana approved the plan."
],
"todo": []
}
],
"people": [
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design"
],
"flags": [
"blocked:SPR-4"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-08T10:30:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open",
"tool": "Email"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": true,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14. Linear says Chat design is on track, but Lucia says it's stuck.",
"sources": [
{
"id": "SPR-4",
"tool": "Linear",
"quote": "Chat design: On track, due Oct 14",
"who": "Lucia"
},
{
"id": "S3",
"tool": "Slack",
"quote": "SPR-4 is blocked on icons from the brand team.",
"who": "Lucia"
}
]
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19.",
"sources": []
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design.\nLinear says Chat design is on track, but Lucia says it's stuck.",
"sources": [
{
"id": "S3",
"tool": "Slack",
"quote": "SPR-4 is blocked on icons from the brand team.",
"who": "Lucia"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "No big ones right now.",
"sources": []
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "Everything I've read has an owner.",
"sources": []
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 8 at 10:30AM. Raise these:\n- Lucia, what's really going on with chat design, and what do you need?",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
}
]
}
],
"score": {
"flagged": 1,
"right": 0,
"missed": [],
"due": 0
},
"read": 13
},
{
"day": "2026-10-08",
"likely": "2026-10-30",
"late": 0,
"findings": [
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": true,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
}
],
"brief": null,
"drafts": {
"morning": "1 thing needs you. 0 can wait.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"friday": "I've flagged 2 problems so far. 1 was real.",
"director": {
"none": "Biggest risk: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nMy plan: I'll find an owner today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nEverything's on track for Oct 30. If something feels off, tell me early. I'd rather know."
}
},
"nudges": [],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 5,
"claims": 2,
"flags": 0
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 6,
"claims": 0,
"flags": 0
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 3,
"claims": 0,
"flags": 0
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 2,
"claims": 4,
"flags": 1
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-08T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-07T11:00:00",
"text": "Privacy review: On track, due 2026-10-19",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"end": "2026-10-09T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
},
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"end": "2026-10-15T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [],
"warn": [
"Nothing's open, so it could be a message"
],
"flags": []
}
],
"recent": [
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"notes": true,
"decided": [
"Agreed to add SPR-8, the thumbs up button."
],
"todo": [
"Someone needs to write the data retention doc before the privacy review."
]
},
{
"id": "C1",
"title": "Kickoff",
"start": "2026-10-05T09:30:00",
"notes": true,
"decided": [
"Decided to launch to 10% of customers on October 30.",
"Dana approved the plan."
],
"todo": []
}
],
"people": [
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design",
"Thumbs up button"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open",
"tool": "Email"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19.",
"sources": []
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design, thumbs up button.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "1:1 with Dana, Friday, October 9 at 9:00AM. Raise these:\n- Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 2,
"right": 1,
"missed": [],
"due": 1
},
"read": 17
},
{
"day": "2026-10-09",
"likely": "2026-10-30",
"late": 0,
"findings": [
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
}
],
"brief": null,
"drafts": {
"morning": "1 thing needs you. 0 can wait.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"friday": "I've flagged 2 problems so far. 1 was real.",
"director": {
"none": "Biggest risk: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nMy plan: I'll find an owner today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nEverything's on track for Oct 30. If something feels off, tell me early. I'd rather know."
}
},
"nudges": [],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 8,
"claims": 3,
"flags": 0
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 6,
"claims": 0,
"flags": 0
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 3,
"claims": 0,
"flags": 0
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 2,
"claims": 4,
"flags": 1
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-09T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-07T11:00:00",
"text": "Privacy review: On track, due 2026-10-19",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"end": "2026-10-15T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [],
"warn": [
"Nothing's open, so it could be a message"
],
"flags": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"end": "2026-10-16T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"end": "2026-10-16T11:30:00",
"people": [
"Sam",
"Ivy"
],
"goal": "Get a firm date for the API keys",
"asks": [],
"warn": [
"Clashes with Design check-in"
],
"flags": []
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"end": "2026-10-16T11:45:00",
"people": [
"Lucia"
],
"goal": "Go over final designs",
"asks": [],
"warn": [
"Clashes with Larkline call"
],
"flags": []
}
],
"recent": [
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"notes": true,
"decided": [
"Agreed to add SPR-8, the thumbs up button."
],
"todo": [
"Someone needs to write the data retention doc before the privacy review."
]
},
{
"id": "C1",
"title": "Kickoff",
"start": "2026-10-05T09:30:00",
"notes": true,
"decided": [
"Decided to launch to 10% of customers on October 30.",
"Dana approved the plan."
],
"todo": []
}
],
"people": [
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design",
"Thumbs up button"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open",
"tool": "Email"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19.",
"sources": []
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design, thumbs up button.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 15 at 10:30AM. Nothing to raise.",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 2,
"right": 1,
"missed": [],
"due": 1
},
"read": 20
},
{
"day": "2026-10-12",
"likely": "2026-10-30",
"late": 0,
"findings": [
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": true,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": true,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
}
],
"brief": null,
"drafts": {
"morning": "1 thing needs you. 2 can wait.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.",
"friday": "I've flagged 4 problems so far. 3 were real.",
"director": {
"none": "Biggest risk: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nMy plan: I'll find an owner today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date."
}
},
"nudges": [
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 9,
"claims": 4,
"flags": 0
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 0
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 6,
"claims": 0,
"flags": 0
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 2,
"claims": 4,
"flags": 1
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-12T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"end": "2026-10-15T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [],
"warn": [
"Nothing's open, so it could be a message"
],
"flags": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"end": "2026-10-16T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"end": "2026-10-16T11:30:00",
"people": [
"Sam",
"Ivy"
],
"goal": "Get a firm date for the API keys",
"asks": [],
"warn": [
"Clashes with Design check-in"
],
"flags": []
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"end": "2026-10-16T11:45:00",
"people": [
"Lucia"
],
"goal": "Go over final designs",
"asks": [],
"warn": [
"Clashes with Larkline call"
],
"flags": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"end": "2026-10-19T11:45:00",
"people": [
"Dana",
"Marcus",
"Ben",
"Ravi"
],
"goal": "Agree on launch week",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
}
],
"recent": [
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"notes": true,
"decided": [
"Agreed to add SPR-8, the thumbs up button."
],
"todo": [
"Someone needs to write the data retention doc before the privacy review."
]
}
],
"people": [
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design",
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Open",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Open",
"tool": "Slack"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16.",
"sources": []
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (open)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design, thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 15 at 10:30AM. Nothing to raise.",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 4,
"right": 3,
"missed": [],
"due": 3
},
"read": 22
},
{
"day": "2026-10-13",
"likely": "2026-10-30",
"late": 0,
"findings": [
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": true,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": "Hey Sam, sounds like order lookup is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Sam",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "promise:E1",
"title": "A promise came due",
"name": "We'll send the API keys by October 12.",
"what": "Ivy said this would happen by Oct 12, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-06",
"quote": "We'll send the API keys by October 12.",
"id": "E1"
}
],
"new": true,
"plan": "I'll check in with Ivy today.",
"nudge": "Hey Ivy, how's this one going? \"We'll send the API keys by October 12.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Ivy",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": true,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": null,
"drafts": {
"morning": "1 thing needs you. 5 can wait.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: a promise came due. Ivy said this would happen by Oct 12, and I don't see it yet.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.",
"friday": "I've flagged 7 problems so far. 6 were real.",
"director": {
"none": "Biggest risk: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nMy plan: I'll find an owner today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please update the ticket for order lookup.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "blocked:SPR-1",
"text": "Hey Sam, sounds like order lookup is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Ivy",
"item": "SPR-1",
"about": "promise:E1",
"text": "Hey Ivy, how's this one going? \"We'll send the API keys by October 12.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 10,
"claims": 5,
"flags": 1
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 1,
"claims": 2,
"flags": 1
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 7,
"claims": 0,
"flags": 2
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 2,
"claims": 4,
"flags": 1
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-13T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-06T11:00:00",
"text": "Chat design: On track, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": [
"promise:E1"
]
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"end": "2026-10-15T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Sam, what's really going on with order lookup, and what do you need?",
"Ivy, how's this going? \"We'll send the API keys by October 12.\"",
"Do we all agree to add spanish replies? What comes out?"
],
"warn": [],
"flags": [
"blocked:SPR-1",
"promise:E1",
"scope:SPR-9"
]
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"end": "2026-10-16T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"end": "2026-10-16T11:30:00",
"people": [
"Sam",
"Ivy"
],
"goal": "Get a firm date for the API keys",
"asks": [
"Sam, what's really going on with order lookup, and what do you need?",
"Ivy, how's this going? \"We'll send the API keys by October 12.\""
],
"warn": [
"Clashes with Design check-in"
],
"flags": [
"blocked:SPR-1",
"promise:E1"
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"end": "2026-10-16T11:45:00",
"people": [
"Lucia"
],
"goal": "Go over final designs",
"asks": [],
"warn": [
"Clashes with Larkline call"
],
"flags": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"end": "2026-10-19T11:45:00",
"people": [
"Dana",
"Marcus",
"Ben",
"Ravi"
],
"goal": "Agree on launch week",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"no_owner:M2"
]
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"end": "2026-10-20T14:30:00",
"people": [
"Priya"
],
"goal": "Get everything ready for privacy",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"Why did privacy review move, and what else does it touch?"
],
"warn": [
"Noor owns this and isn't invited"
],
"flags": [
"no_owner:M2",
"moved:OPS-1"
]
}
],
"recent": [
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"notes": true,
"decided": [
"Agreed to add SPR-8, the thumbs up button."
],
"todo": [
"Someone needs to write the data retention doc before the privacy review."
]
}
],
"people": [
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [
"promise:E1"
],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [
"blocked:SPR-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Chat design",
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Overdue",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Open",
"tool": "Slack"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-16",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "On track",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-10-27",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-10-30",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. Linear says Order lookup is on track, but Sam says it's stuck. Ivy said this would happen by Oct 12, and I don't see it yet.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
},
{
"id": "E1",
"tool": "Email",
"quote": "We'll send the API keys by October 12.",
"who": "Ivy"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says on track, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy said this would happen by Oct 12, and I don't see it yet.\nIvy promised: \"We'll send the API keys by October 12.\" (overdue)",
"sources": [
{
"id": "E1",
"tool": "Email",
"quote": "We'll send the API keys by October 12.",
"who": "Ivy"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.\nLinear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on chat design, thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (open)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Yes, we're on track for Oct 30. I don't see anything that moves it.",
"sources": []
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 15 at 10:30AM. Raise these:\n- Sam, what's really going on with order lookup, and what do you need?\n- Ivy, how's this going? \"We'll send the API keys by October 12.\"\n- Do we all agree to add spanish replies? What comes out?",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 7,
"right": 6,
"missed": [],
"due": 6
},
"read": 24
},
{
"day": "2026-10-14",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": true,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Thursday, October 15",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Oct 30",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 0,
"when": "On time"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "2 things need you. 4 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.\n\nClosed: chat design.",
"friday": "I've flagged 8 problems so far. 7 were real.",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Thursday.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Oct 30. The cost: order info up to a day old.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please pause it until we agree (spanish replies).\nWhy: every extra thing takes time from testing."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 12,
"claims": 6,
"flags": 1
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 2,
"claims": 3,
"flags": 1
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 7,
"claims": 0,
"flags": 3
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 2,
"claims": 4,
"flags": 1
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-14T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"end": "2026-10-15T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Do we all agree to add spanish replies? What comes out?"
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"scope:SPR-9"
]
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"end": "2026-10-16T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2"
]
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"end": "2026-10-16T11:30:00",
"people": [
"Sam",
"Ivy"
],
"goal": "Get a firm date for the API keys",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?"
],
"warn": [
"Clashes with Design check-in"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"end": "2026-10-16T11:45:00",
"people": [
"Lucia"
],
"goal": "Go over final designs",
"asks": [],
"warn": [
"Clashes with Larkline call",
"The work is already done, so you could skip it"
],
"flags": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"end": "2026-10-19T11:45:00",
"people": [
"Dana",
"Marcus",
"Ben",
"Ravi"
],
"goal": "Agree on launch week",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2"
]
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"end": "2026-10-20T14:30:00",
"people": [
"Priya"
],
"goal": "Get everything ready for privacy",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"Why did privacy review move, and what else does it touch?"
],
"warn": [
"Noor owns this and isn't invited"
],
"flags": [
"no_owner:M2",
"moved:OPS-1"
]
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"end": "2026-10-21T15:45:00",
"people": [
"Ben"
],
"goal": "Practice before the real thing",
"asks": [],
"warn": [],
"flags": []
}
],
"recent": [
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C2",
"title": "Weekly sync",
"start": "2026-10-08T10:30:00",
"notes": true,
"decided": [
"Agreed to add SPR-8, the thumbs up button."
],
"todo": [
"Someone needs to write the data retention doc before the privacy review."
]
}
],
"people": [
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-15T10:30:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": false,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21.",
"sources": []
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 15 at 10:30AM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Sam, what's really going on with order lookup, and what do you need?\n- Do we all agree to add spanish replies? What comes out?",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 8,
"right": 7,
"missed": [],
"due": 7
},
"read": 27
},
{
"day": "2026-10-15",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": true,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": true,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": true,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Friday, October 16",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Oct 30",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 0,
"when": "On time"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "3 things need you. 6 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.",
"friday": "I've flagged 11 problems so far. 10 were real.",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Friday.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Oct 30. The cost: order info up to a day old.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 14,
"claims": 8,
"flags": 3
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 2,
"claims": 3,
"flags": 1
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 7,
"claims": 0,
"flags": 4
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 3,
"claims": 6,
"flags": 2
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-15T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-07T11:00:00",
"text": "Handoff to a person: On track, due 2026-10-20",
"noticed": [],
"flags": []
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"end": "2026-10-16T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10"
]
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"end": "2026-10-16T11:30:00",
"people": [
"Sam",
"Ivy"
],
"goal": "Get a firm date for the API keys",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?"
],
"warn": [
"Clashes with Design check-in"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"end": "2026-10-16T11:45:00",
"people": [
"Lucia"
],
"goal": "Go over final designs",
"asks": [],
"warn": [
"Clashes with Larkline call",
"The work is already done, so you could skip it"
],
"flags": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"end": "2026-10-19T11:45:00",
"people": [
"Dana",
"Marcus",
"Ben",
"Ravi"
],
"goal": "Agree on launch week",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10"
]
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"end": "2026-10-20T14:30:00",
"people": [
"Priya"
],
"goal": "Get everything ready for privacy",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"Why did privacy review move, and what else does it touch?"
],
"warn": [
"Noor owns this and isn't invited"
],
"flags": [
"no_owner:M2",
"moved:OPS-1"
]
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"end": "2026-10-21T15:45:00",
"people": [
"Ben"
],
"goal": "Practice before the real thing",
"asks": [],
"warn": [],
"flags": []
},
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"end": "2026-10-22T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
}
],
"recent": [
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"notes": true,
"decided": [
"Agreed to move SPR-3 to October 22."
],
"todo": [
"Somebody should write the script for handoff calls."
]
},
{
"id": "C6",
"title": "1:1 with Dana",
"start": "2026-10-09T09:00:00",
"notes": false,
"decided": [],
"todo": []
}
],
"people": [
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00"
},
"busy": true
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": {
"title": "Larkline call",
"start": "2026-10-16T11:00:00"
},
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Design check-in",
"start": "2026-10-16T11:15:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n3. Dana asked on Wednesday, and nobody has answered.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "S10",
"tool": "Slack",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"who": "Dana"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "1:1 with Dana, Friday, October 16 at 9:00AM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"\n- You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 11,
"right": 10,
"missed": [],
"due": 10
},
"read": 30
},
{
"day": "2026-10-16",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Monday, October 19",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Oct 30",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 0,
"when": "On time"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "3 things need you. 6 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.",
"friday": "I've flagged 11 problems so far. 10 were real.",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Monday.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Oct 30. The cost: order info up to a day old.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 16,
"claims": 9,
"flags": 3
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 2,
"claims": 3,
"flags": 1
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 7,
"claims": 0,
"flags": 4
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 3,
"claims": 6,
"flags": 2
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-16T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"end": "2026-10-19T11:45:00",
"people": [
"Dana",
"Marcus",
"Ben",
"Ravi"
],
"goal": "Agree on launch week",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10"
]
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"end": "2026-10-20T14:30:00",
"people": [
"Priya"
],
"goal": "Get everything ready for privacy",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"Why did privacy review move, and what else does it touch?"
],
"warn": [
"Noor owns this and isn't invited"
],
"flags": [
"no_owner:M2",
"moved:OPS-1"
]
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"end": "2026-10-21T15:45:00",
"people": [
"Ben"
],
"goal": "Practice before the real thing",
"asks": [],
"warn": [],
"flags": []
},
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"end": "2026-10-22T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
},
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"end": "2026-10-23T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10"
]
}
],
"recent": [
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"notes": true,
"decided": [
"Agreed to move SPR-3 to October 22."
],
"todo": [
"Somebody should write the script for handoff calls."
]
}
],
"people": [
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00"
},
"busy": true
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch planning",
"start": "2026-10-19T11:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open",
"tool": "Slack"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen promised: \"I'll share the support training deck by Tuesday.\" (open)",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n3. Dana asked on Wednesday, and nobody has answered.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "S10",
"tool": "Slack",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"who": "Dana"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Launch planning, Monday, October 19 at 11:00AM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"\n- You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 11,
"right": 10,
"missed": [],
"due": 10
},
"read": 32
},
{
"day": "2026-10-19",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-10",
"title": "Added without approval",
"name": "Send photos of sick plants",
"what": "Sam now has send photos of sick plants to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"on": "",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"id": "SPR-10"
}
],
"new": true,
"plan": "I'll ask Sam to pause it until we agree.",
"nudge": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Sam",
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Tuesday, October 20",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Oct 30",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 0,
"when": "On time"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "3 things need you. 7 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.",
"friday": "I've flagged 12 problems so far. 11 were real.",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Tuesday.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Oct 30. The cost: order info up to a day old.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Sam",
"item": "SPR-10",
"about": "scope:SPR-10",
"text": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 17,
"claims": 9,
"flags": 3
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 2,
"claims": 3,
"flags": 1
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 8,
"claims": 0,
"flags": 5
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 4,
"claims": 8,
"flags": 2
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-19T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S14",
"tool": "Slack",
"where": "#sprout",
"who": "Ravi",
"at": "2026-10-19T15:10:00",
"text": "Customers would love sending photos of sick plants, so I added a ticket!",
"noticed": [],
"flags": []
},
{
"id": "SPR-10",
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"at": "2026-10-19T15:00:00",
"text": "Send photos of sick plants: Todo, due 2026-10-27",
"noticed": [],
"flags": [
"scope:SPR-10"
]
},
{
"id": "M4",
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"at": "2026-10-19T11:00:00",
"text": "Dana needs to pick the backup launch date by October 22. Marcus will share the rollback plan by October 21.",
"noticed": [
"A decision someone owes",
"A promise"
],
"flags": []
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"end": "2026-10-20T14:30:00",
"people": [
"Priya"
],
"goal": "Get everything ready for privacy",
"asks": [
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"Why did privacy review move, and what else does it touch?"
],
"warn": [
"Noor owns this and isn't invited"
],
"flags": [
"no_owner:M2",
"moved:OPS-1"
]
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"end": "2026-10-21T15:45:00",
"people": [
"Ben"
],
"goal": "Practice before the real thing",
"asks": [],
"warn": [],
"flags": []
},
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"end": "2026-10-22T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
},
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"end": "2026-10-23T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10"
]
},
{
"id": "C14",
"title": "Launch readiness",
"start": "2026-10-26T13:00:00",
"end": "2026-10-26T14:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben",
"Dana",
"Noor",
"Ravi"
],
"goal": "Are we ready?",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"Sam, what's really going on with order lookup, and what do you need?"
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10",
"blocked:SPR-1"
]
}
],
"recent": [
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"notes": true,
"decided": [],
"todo": [
"Dana needs to pick the backup launch date by October 22.",
"Marcus will share the rollback plan by October 21."
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"notes": true,
"decided": [
"Agreed to move SPR-3 to October 22."
],
"todo": [
"Somebody should write the script for handoff calls."
]
}
],
"people": [
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup",
"Send photos of sick plants"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"scope:SPR-10"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Support training run-through",
"start": "2026-10-21T15:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [
{
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open",
"tool": "Slack"
},
{
"who": "Marcus",
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open",
"tool": "Meeting notes"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup, send photos of sick plants.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.\nSam now has send photos of sick plants to do, but nobody approved it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
},
{
"id": "SPR-10",
"tool": "Linear",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"who": "Sam"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen promised: \"I'll share the support training deck by Tuesday.\" (open)",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.\nMarcus promised: \"Marcus will share the rollback plan by October 21.\" (open)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n3. Dana asked on Wednesday, and nobody has answered.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "S10",
"tool": "Slack",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"who": "Dana"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Privacy review prep, Tuesday, October 20 at 2:00PM. Raise these:\n- Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"\n- Why did privacy review move, and what else does it touch?",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 12,
"right": 11,
"missed": [],
"due": 11
},
"read": 35
},
{
"day": "2026-10-20",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "wrong_launch:E3",
"title": "Someone has the wrong launch date",
"name": "Someone has the wrong launch date",
"what": "Ravi said Oct 28. The plan says Oct 30.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"on": "2026-10-20",
"quote": "We're excited to launch Sprout on October 28.",
"id": "E3"
}
],
"new": true,
"plan": "Ravi, please send a quick correction.",
"nudge": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?",
"to": "Ravi",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-10",
"title": "Added without approval",
"name": "Send photos of sick plants",
"what": "Sam now has send photos of sick plants to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"on": "",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"id": "SPR-10"
}
],
"new": false,
"plan": "I'll ask Sam to pause it until we agree.",
"nudge": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Sam",
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Wednesday, October 21",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Oct 30",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 0,
"when": "On time"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "3 things need you. 8 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.\n\nClosed: a promise came due.",
"friday": "I've flagged 13 problems so far. 12 were real.\nI missed 1:\n- Support and Engineering each think the other is training the night shift",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Wednesday.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Oct 30. The cost: order info up to a day old.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please tell me why the date moved (privacy review).\nWhy: other work may depend on that date.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "moved:OPS-1",
"text": "Hey Noor, I noticed privacy review moved. Totally fine if it had to. Can you tell me why, so I can check what else it touches?"
},
{
"to": "Ravi",
"item": "GO",
"about": "wrong_launch:E3",
"text": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?"
},
{
"to": "Sam",
"item": "SPR-10",
"about": "scope:SPR-10",
"text": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-20T16:30:00",
"stale": false,
"read": 19,
"claims": 9,
"flags": 3
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-20T16:30:00",
"stale": false,
"read": 3,
"claims": 4,
"flags": 2
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-20T16:30:00",
"stale": false,
"read": 8,
"claims": 0,
"flags": 5
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-20T16:00:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 2
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-20T16:30:00",
"stale": false,
"read": 4,
"claims": 8,
"flags": 2
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-20T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S16",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-20T14:12:00",
"text": "Nope, I thought that was you.",
"noticed": [],
"flags": []
},
{
"id": "S15",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-20T14:00:00",
"text": "Wait, I thought Marcus's team was training the night shift?",
"noticed": [],
"flags": []
},
{
"id": "E3",
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"at": "2026-10-20T09:30:00",
"text": "We're excited to launch Sprout on October 28. Would you like an early look?",
"noticed": [
"A launch date"
],
"flags": [
"wrong_launch:E3"
]
},
{
"id": "S14",
"tool": "Slack",
"where": "#sprout",
"who": "Ravi",
"at": "2026-10-19T15:10:00",
"text": "Customers would love sending photos of sick plants, so I added a ticket!",
"noticed": [],
"flags": []
},
{
"id": "SPR-10",
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"at": "2026-10-19T15:00:00",
"text": "Send photos of sick plants: Todo, due 2026-10-27",
"noticed": [],
"flags": [
"scope:SPR-10"
]
},
{
"id": "M4",
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"at": "2026-10-19T11:00:00",
"text": "Dana needs to pick the backup launch date by October 22. Marcus will share the rollback plan by October 21.",
"noticed": [
"A decision someone owes",
"A promise"
],
"flags": []
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"end": "2026-10-21T15:45:00",
"people": [
"Ben"
],
"goal": "Practice before the real thing",
"asks": [],
"warn": [],
"flags": []
},
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"end": "2026-10-22T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
},
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"end": "2026-10-23T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"Ravi, did you correct the launch date?"
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10",
"wrong_launch:E3"
]
},
{
"id": "C14",
"title": "Launch readiness",
"start": "2026-10-26T13:00:00",
"end": "2026-10-26T14:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben",
"Dana",
"Noor",
"Ravi"
],
"goal": "Are we ready?",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Who's taking this? \"Someone needs to write the data retention doc before the privacy review.\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"Sam, what's really going on with order lookup, and what do you need?"
],
"warn": [],
"flags": [
"late:SPR-1",
"no_owner:M2",
"question:S10",
"blocked:SPR-1"
]
}
],
"recent": [
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"notes": true,
"decided": [],
"todo": [
"Dana needs to pick the backup launch date by October 22.",
"Marcus will share the rollback plan by October 21."
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"notes": true,
"decided": [
"Agreed to move SPR-3 to October 22."
],
"todo": [
"Somebody should write the script for handoff calls."
]
}
],
"people": [
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup",
"Send photos of sick plants"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"scope:SPR-10"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [
"wrong_launch:E3"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Support training run-through",
"start": "2026-10-21T15:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [
{
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Open",
"tool": "Slack"
},
{
"who": "Marcus",
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open",
"tool": "Meeting notes"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26.",
"sources": []
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup, send photos of sick plants.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.\nSam now has send photos of sick plants to do, but nobody approved it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
},
{
"id": "SPR-10",
"tool": "Linear",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"who": "Sam"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.\nRavi said Oct 28. The plan says Oct 30.",
"sources": [
{
"id": "E3",
"tool": "Email",
"quote": "We're excited to launch Sprout on October 28.",
"who": "Ravi"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen promised: \"I'll share the support training deck by Tuesday.\" (open)",
"sources": []
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.\nMarcus promised: \"Marcus will share the rollback plan by October 21.\" (open)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n3. Dana asked on Wednesday, and nobody has answered.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "S10",
"tool": "Slack",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"who": "Dana"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Support training run-through, Wednesday, October 21 at 3:00PM. Nothing to raise.",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 13,
"right": 12,
"missed": [
"Support and Engineering each think the other is training the night shift"
],
"due": 13
},
"read": 38
},
{
"day": "2026-10-21",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "blocked:OPS-1",
"title": "Says on track, but it's stuck",
"name": "Privacy review",
"what": "Jira says Privacy review is on track, but Noor says it's stuck.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"id": "E4"
}
],
"new": true,
"plan": "Noor, can you update the ticket and tell me what you need?",
"nudge": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Noor",
"stale": [
"Jira"
]
},
{
"id": "decision:M4",
"title": "Decision due soon",
"name": "Dana needs to pick the backup launch date by October 22.",
"what": "Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.",
"level": "High",
"interrupt": "A decision is due within a day",
"proof": [
{
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"on": "2026-10-19",
"quote": "Dana needs to pick the backup launch date by October 22.",
"id": "M4"
}
],
"new": true,
"plan": "I'll send Dana the options now.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "Who's writing it?",
"id": "E4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": null,
"to": "Noor",
"stale": [
"Jira"
]
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "promise:S32",
"title": "A promise came due",
"name": "I'll share the support training deck by Tuesday.",
"what": "Ben said this would happen by Oct 20, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"on": "2026-10-16",
"quote": "I'll share the support training deck by Tuesday.",
"id": "S32"
}
],
"new": true,
"plan": "I'll check in with Ben today.",
"nudge": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Ben",
"stale": []
},
{
"id": "wrong_launch:E3",
"title": "Someone has the wrong launch date",
"name": "Someone has the wrong launch date",
"what": "Ravi said Oct 28. The plan says Oct 30.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"on": "2026-10-20",
"quote": "We're excited to launch Sprout on October 28.",
"id": "E3"
}
],
"new": false,
"plan": "Ravi, please send a quick correction.",
"nudge": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?",
"to": "Ravi",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": [
"Jira"
]
},
{
"id": "scope:SPR-10",
"title": "Added without approval",
"name": "Send photos of sick plants",
"what": "Sam now has send photos of sick plants to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"on": "",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"id": "SPR-10"
}
],
"new": false,
"plan": "I'll ask Sam to pause it until we agree.",
"nudge": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Sam",
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Thursday, October 22",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Nov 2",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 1,
"when": "1 working day late"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "5 things need you. 9 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Decision due soon: Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: decision due soon. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: a promise came due. Ben said this would happen by Oct 20, and I don't see it yet.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.",
"friday": "I've flagged 16 problems so far. 15 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Thursday.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Nov 2. The cost: order info up to a day old.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "blocked:OPS-1",
"text": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Ben",
"item": "OPS-2",
"about": "promise:S32",
"text": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Ravi",
"item": "GO",
"about": "wrong_launch:E3",
"text": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?"
},
{
"to": "Sam",
"item": "SPR-10",
"about": "scope:SPR-10",
"text": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-21T16:30:00",
"stale": false,
"read": 20,
"claims": 9,
"flags": 4
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-21T16:30:00",
"stale": false,
"read": 4,
"claims": 6,
"flags": 4
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-21T16:30:00",
"stale": false,
"read": 8,
"claims": 0,
"flags": 5
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-20T16:00:00",
"stale": true,
"read": 4,
"claims": 0,
"flags": 3
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-21T16:30:00",
"stale": false,
"read": 4,
"claims": 8,
"flags": 3
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-21T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S17",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-21T10:00:00",
"text": "Full testing in three days? Sure, if nobody sleeps.",
"noticed": [],
"flags": []
},
{
"id": "E4",
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"at": "2026-10-21T09:10:00",
"text": "I can't finish the privacy review until I get the data retention doc. Who's writing it?",
"noticed": [
"Something's stuck",
"Work with no owner"
],
"flags": [
"blocked:OPS-1",
"no_owner:M2"
]
},
{
"id": "S16",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-20T14:12:00",
"text": "Nope, I thought that was you.",
"noticed": [],
"flags": []
},
{
"id": "S15",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-20T14:00:00",
"text": "Wait, I thought Marcus's team was training the night shift?",
"noticed": [],
"flags": []
},
{
"id": "E3",
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"at": "2026-10-20T09:30:00",
"text": "We're excited to launch Sprout on October 28. Would you like an early look?",
"noticed": [
"A launch date"
],
"flags": [
"wrong_launch:E3"
]
},
{
"id": "S14",
"tool": "Slack",
"where": "#sprout",
"who": "Ravi",
"at": "2026-10-19T15:10:00",
"text": "Customers would love sending photos of sick plants, so I added a ticket!",
"noticed": [],
"flags": []
},
{
"id": "SPR-10",
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"at": "2026-10-19T15:00:00",
"text": "Send photos of sick plants: Todo, due 2026-10-27",
"noticed": [],
"flags": [
"scope:SPR-10"
]
},
{
"id": "M4",
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"at": "2026-10-19T11:00:00",
"text": "Dana needs to pick the backup launch date by October 22. Marcus will share the rollback plan by October 21.",
"noticed": [
"A decision someone owes",
"A promise"
],
"flags": [
"decision:M4"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": [
"promise:S32"
]
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"end": "2026-10-22T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
},
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"end": "2026-10-23T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"\"Dana needs to pick the backup launch date by October 22.\"",
"Who's taking this? \"Who's writing it?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"decision:M4",
"no_owner:M2"
]
},
{
"id": "C14",
"title": "Launch readiness",
"start": "2026-10-26T13:00:00",
"end": "2026-10-26T14:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben",
"Dana",
"Noor",
"Ravi"
],
"goal": "Are we ready?",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"\"Dana needs to pick the backup launch date by October 22.\"",
"Who's taking this? \"Who's writing it?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"decision:M4",
"no_owner:M2"
]
}
],
"recent": [
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"notes": true,
"decided": [],
"todo": [
"Dana needs to pick the backup launch date by October 22.",
"Marcus will share the rollback plan by October 21."
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C3",
"title": "Weekly sync",
"start": "2026-10-15T10:30:00",
"notes": true,
"decided": [
"Agreed to move SPR-3 to October 22."
],
"todo": [
"Somebody should write the script for handoff calls."
]
}
],
"people": [
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup",
"Send photos of sick plants"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"scope:SPR-10"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [
"promise:S32"
],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [
"wrong_launch:E3"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [],
"promises": [
{
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open"
}
],
"waiting": [],
"next": {
"title": "Weekly sync",
"start": "2026-10-22T10:30:00"
},
"busy": true
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"Dana needs to pick the backup launch date by October 22.",
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue",
"tool": "Slack"
},
{
"who": "Marcus",
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Open",
"tool": "Meeting notes"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Jira says Privacy review is on track, but Noor says it's stuck. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26. Ben said this would happen by Oct 20, and I don't see it yet.",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup, send photos of sick plants.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.\nSam now has send photos of sick plants to do, but nobody approved it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
},
{
"id": "SPR-10",
"tool": "Linear",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"who": "Sam"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nJira says Privacy review is on track, but Noor says it's stuck.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen said this would happen by Oct 20, and I don't see it yet.\nBen promised: \"I'll share the support training deck by Tuesday.\" (overdue)",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.\nRavi said Oct 28. The plan says Oct 30.",
"sources": [
{
"id": "E3",
"tool": "Email",
"quote": "We're excited to launch Sprout on October 28.",
"who": "Ravi"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.\nMarcus promised: \"Marcus will share the rollback plan by October 21.\" (open)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. Jira says Privacy review is on track, but Noor says it's stuck.\n3. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "M4",
"tool": "Meeting notes",
"quote": "Dana needs to pick the backup launch date by October 22.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Weekly sync, Thursday, October 22 at 10:30AM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Sam, what's really going on with order lookup, and what do you need?\n- Priya, what's really going on with answer quality, and what do you need?\n- Who's taking this? \"Somebody should write the script for handoff calls.\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 16,
"right": 15,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 17
},
"read": 40
},
{
"day": "2026-10-22",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "blocked:OPS-1",
"title": "Says on track, but it's stuck",
"name": "Privacy review",
"what": "Jira says Privacy review is on track, but Noor says it's stuck.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"id": "E4"
}
],
"new": false,
"plan": "Noor, can you update the ticket and tell me what you need?",
"nudge": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Noor",
"stale": []
},
{
"id": "decision:M4",
"title": "Decision due soon",
"name": "Dana needs to pick the backup launch date by October 22.",
"what": "Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.",
"level": "High",
"interrupt": "A decision is due within a day",
"proof": [
{
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"on": "2026-10-19",
"quote": "Dana needs to pick the backup launch date by October 22.",
"id": "M4"
}
],
"new": false,
"plan": "I'll send Dana the options now.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "Who's writing it?",
"id": "E4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-1",
"title": "Says on track, but it's stuck",
"name": "Order lookup",
"what": "Linear says Order lookup is on track, but Sam says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: On track, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"on": "2026-10-13",
"quote": "Still waiting on the api keys from Larkline.",
"id": "S9"
}
],
"new": false,
"plan": "Sam, can you update the ticket and tell me what you need?",
"nudge": null,
"to": "Sam",
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": null,
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "promise:M4",
"title": "A promise came due",
"name": "Marcus will share the rollback plan by October 21.",
"what": "Marcus said this would happen by Oct 21, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"on": "2026-10-19",
"quote": "Marcus will share the rollback plan by October 21.",
"id": "M4"
}
],
"new": true,
"plan": "I'll check in with Marcus today.",
"nudge": "Hey Marcus, how's this one going? \"Marcus will share the rollback plan by October 21.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Marcus",
"stale": []
},
{
"id": "promise:S32",
"title": "A promise came due",
"name": "I'll share the support training deck by Tuesday.",
"what": "Ben said this would happen by Oct 20, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"on": "2026-10-16",
"quote": "I'll share the support training deck by Tuesday.",
"id": "S32"
}
],
"new": false,
"plan": "I'll check in with Ben today.",
"nudge": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Ben",
"stale": []
},
{
"id": "wrong_launch:E3",
"title": "Someone has the wrong launch date",
"name": "Someone has the wrong launch date",
"what": "Ravi said Oct 28. The plan says Oct 30.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"on": "2026-10-20",
"quote": "We're excited to launch Sprout on October 28.",
"id": "E3"
}
],
"new": false,
"plan": "Ravi, please send a quick correction.",
"nudge": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?",
"to": "Ravi",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-10",
"title": "Added without approval",
"name": "Send photos of sick plants",
"what": "Sam now has send photos of sick plants to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"on": "",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"id": "SPR-10"
}
],
"new": false,
"plan": "I'll ask Sam to pause it until we agree.",
"nudge": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Sam",
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Friday, October 23",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Nov 3",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 2,
"when": "2 working days late"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "5 things need you. 10 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Decision due soon: Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: decision due soon. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n\nNew: a promise came due. Marcus said this would happen by Oct 21, and I don't see it yet.\n\nNew: a promise came due. Ben said this would happen by Oct 20, and I don't see it yet.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.",
"friday": "I've flagged 17 problems so far. 16 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Friday.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Nov 3. The cost: order info up to a day old.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nWhat I need from you: please pick the backup launch date by October 22.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "blocked:OPS-1",
"text": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Marcus",
"item": null,
"about": "promise:M4",
"text": "Hey Marcus, how's this one going? \"Marcus will share the rollback plan by October 21.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Ben",
"item": "OPS-2",
"about": "promise:S32",
"text": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Ravi",
"item": "GO",
"about": "wrong_launch:E3",
"text": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?"
},
{
"to": "Sam",
"item": "SPR-10",
"about": "scope:SPR-10",
"text": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
},
{
"on": "Oct 22",
"what": "Decided to review launch readiness on Monday.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 21,
"claims": 9,
"flags": 4
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 4,
"claims": 6,
"flags": 4
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 8,
"claims": 0,
"flags": 5
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 3
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 5,
"claims": 9,
"flags": 4
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-22T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "S18",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-22T11:20:00",
"text": "Evals are at 79% now. Getting closer.",
"noticed": [],
"flags": []
},
{
"id": "M5",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-22T10:30:00",
"text": "Decided to review launch readiness on Monday.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "S17",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-21T10:00:00",
"text": "Full testing in three days? Sure, if nobody sleeps.",
"noticed": [],
"flags": []
},
{
"id": "E4",
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"at": "2026-10-21T09:10:00",
"text": "I can't finish the privacy review until I get the data retention doc. Who's writing it?",
"noticed": [
"Something's stuck",
"Work with no owner"
],
"flags": [
"blocked:OPS-1",
"no_owner:M2"
]
},
{
"id": "S16",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-20T14:12:00",
"text": "Nope, I thought that was you.",
"noticed": [],
"flags": []
},
{
"id": "S15",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-20T14:00:00",
"text": "Wait, I thought Marcus's team was training the night shift?",
"noticed": [],
"flags": []
},
{
"id": "E3",
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"at": "2026-10-20T09:30:00",
"text": "We're excited to launch Sprout on October 28. Would you like an early look?",
"noticed": [
"A launch date"
],
"flags": [
"wrong_launch:E3"
]
},
{
"id": "S14",
"tool": "Slack",
"where": "#sprout",
"who": "Ravi",
"at": "2026-10-19T15:10:00",
"text": "Customers would love sending photos of sick plants, so I added a ticket!",
"noticed": [],
"flags": []
},
{
"id": "SPR-10",
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"at": "2026-10-19T15:00:00",
"text": "Send photos of sick plants: Todo, due 2026-10-27",
"noticed": [],
"flags": [
"scope:SPR-10"
]
},
{
"id": "M4",
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"at": "2026-10-19T11:00:00",
"text": "Dana needs to pick the backup launch date by October 22. Marcus will share the rollback plan by October 21.",
"noticed": [
"A decision someone owes",
"A promise"
],
"flags": [
"decision:M4",
"promise:M4"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": [
"promise:S32"
]
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-1"
]
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-06T11:00:00",
"text": "Order lookup: On track, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1"
]
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"end": "2026-10-23T09:30:00",
"people": [
"Dana"
],
"goal": "No surprises",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"\"Dana needs to pick the backup launch date by October 22.\"",
"Who's taking this? \"Who's writing it?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"decision:M4",
"no_owner:M2"
]
},
{
"id": "C14",
"title": "Launch readiness",
"start": "2026-10-26T13:00:00",
"end": "2026-10-26T14:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben",
"Dana",
"Noor",
"Ravi"
],
"goal": "Are we ready?",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"\"Dana needs to pick the backup launch date by October 22.\"",
"Who's taking this? \"Who's writing it?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"decision:M4",
"no_owner:M2"
]
},
{
"id": "C5",
"title": "Weekly sync",
"start": "2026-10-29T10:30:00",
"end": "2026-10-29T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Sam, what's really going on with order lookup, and what do you need?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"blocked:SPR-2",
"no_owner:M3"
]
},
{
"id": "C15",
"title": "Go or no-go",
"start": "2026-10-29T15:00:00",
"end": "2026-10-29T15:30:00",
"people": [
"Dana",
"Marcus",
"Noor",
"Ben"
],
"goal": "Decide if we launch",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"\"Dana needs to pick the backup launch date by October 22.\"",
"Who's taking this? \"Who's writing it?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"decision:M4",
"no_owner:M2"
]
}
],
"recent": [
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"notes": true,
"decided": [
"Decided to review launch readiness on Monday."
],
"todo": []
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"notes": true,
"decided": [],
"todo": [
"Dana needs to pick the backup launch date by October 22.",
"Marcus will share the rollback plan by October 21."
]
},
{
"id": "C10",
"title": "Design check-in",
"start": "2026-10-16T11:15:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C9",
"title": "Larkline call",
"start": "2026-10-16T11:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C7",
"title": "1:1 with Dana",
"start": "2026-10-16T09:00:00",
"notes": false,
"decided": [],
"todo": []
}
],
"people": [
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup",
"Send photos of sick plants"
],
"flags": [
"late:SPR-1",
"blocked:SPR-1",
"scope:SPR-10"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [
"promise:S32"
],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [
"promise:M4"
],
"promises": [
{
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [
"wrong_launch:E3"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"Dana needs to pick the backup launch date by October 22.",
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue",
"tool": "Slack"
},
{
"who": "Marcus",
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Overdue",
"tool": "Meeting notes"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says on track, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16. Linear says Order lookup is on track, but Sam says it's stuck.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Jira says Privacy review is on track, but Noor says it's stuck. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26. Ben said this would happen by Oct 20, and I don't see it yet.",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup, send photos of sick plants.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nLinear says Order lookup is on track, but Sam says it's stuck.\nSam now has send photos of sick plants to do, but nobody approved it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "S9",
"tool": "Slack",
"quote": "Still waiting on the api keys from Larkline.",
"who": "Sam"
},
{
"id": "SPR-10",
"tool": "Linear",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"who": "Sam"
}
]
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nJira says Privacy review is on track, but Noor says it's stuck.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen said this would happen by Oct 20, and I don't see it yet.\nBen promised: \"I'll share the support training deck by Tuesday.\" (overdue)",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.\nMarcus said this would happen by Oct 21, and I don't see it yet.\nMarcus promised: \"Marcus will share the rollback plan by October 21.\" (overdue)",
"sources": [
{
"id": "M4",
"tool": "Meeting notes",
"quote": "Marcus will share the rollback plan by October 21.",
"who": "Notes"
}
]
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.\nRavi said Oct 28. The plan says Oct 30.",
"sources": [
{
"id": "E3",
"tool": "Email",
"quote": "We're excited to launch Sprout on October 28.",
"who": "Ravi"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: On track, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. Jira says Privacy review is on track, but Noor says it's stuck.\n3. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "M4",
"tool": "Meeting notes",
"quote": "Dana needs to pick the backup launch date by October 22.",
"who": "Notes"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "1:1 with Dana, Friday, October 23 at 9:00AM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Noor, what's really going on with privacy review, and what do you need?\n- \"Dana needs to pick the backup launch date by October 22.\"\n- Who's taking this? \"Who's writing it?\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.\nOct 22: Decided to review launch readiness on Monday.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
},
{
"id": "M5",
"tool": "Meeting notes",
"quote": "Decided to review launch readiness on Monday.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 17,
"right": 16,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 18
},
"read": 42
},
{
"day": "2026-10-23",
"likely": "2026-11-04",
"late": 3,
"findings": [
{
"id": "late:SPR-1",
"title": "Won't make its date",
"name": "Order lookup",
"what": "Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"level": "High",
"interrupt": "The launch date is in danger",
"proof": [
{
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"on": "",
"quote": "Order lookup: At risk, due Oct 16",
"id": "SPR-1"
},
{
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"on": "2026-10-14",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"id": "E2"
}
],
"new": false,
"plan": "Sam will ask the vendor for a firm date today.",
"nudge": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet.",
"to": "Sam",
"stale": []
},
{
"id": "blocked:OPS-1",
"title": "Says on track, but it's stuck",
"name": "Privacy review",
"what": "Jira says Privacy review is on track, but Noor says it's stuck.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"id": "E4"
}
],
"new": false,
"plan": "Noor, can you update the ticket and tell me what you need?",
"nudge": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M2",
"title": "Nobody owns this",
"name": "Someone needs to write the data retention doc before the privacy review.",
"what": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-08",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"id": "M2"
},
{
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"on": "2026-10-21",
"quote": "Who's writing it?",
"id": "E4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "question:S10",
"title": "A leader is waiting for an answer",
"name": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"what": "Dana asked on Wednesday, and nobody has answered.",
"level": "High",
"interrupt": "It's a privacy, legal, or safety problem",
"proof": [
{
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"on": "2026-10-14",
"quote": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"id": "S10"
}
],
"new": false,
"plan": "I'll get Dana an answer today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "blocked:SPR-2",
"title": "Says on track, but it's stuck",
"name": "Answer quality",
"what": "Linear says Answer quality is on track, but Priya says it's stuck.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"on": "",
"quote": "Answer quality: On track, due Oct 21",
"id": "SPR-2"
},
{
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"on": "2026-10-15",
"quote": "The evals are stuck at 71%.",
"id": "S12"
}
],
"new": false,
"plan": "Priya, can you update the ticket and tell me what you need?",
"nudge": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it.",
"to": "Priya",
"stale": []
},
{
"id": "moved:OPS-1",
"title": "Date moved quietly",
"name": "Privacy review",
"what": "Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"on": "",
"quote": "Privacy review: On track, due Oct 23",
"id": "OPS-1"
}
],
"new": false,
"plan": "I'll ask Noor why it moved.",
"nudge": null,
"to": "Noor",
"stale": []
},
{
"id": "no_owner:M3",
"title": "Nobody owns this",
"name": "Somebody should write the script for handoff calls.",
"what": "\"Somebody should write the script for handoff calls.\" There's no name or date on it.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"on": "2026-10-15",
"quote": "Somebody should write the script for handoff calls.",
"id": "M3"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "promise:M4",
"title": "A promise came due",
"name": "Marcus will share the rollback plan by October 21.",
"what": "Marcus said this would happen by Oct 21, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"on": "2026-10-19",
"quote": "Marcus will share the rollback plan by October 21.",
"id": "M4"
}
],
"new": false,
"plan": "I'll check in with Marcus today.",
"nudge": "Hey Marcus, how's this one going? \"Marcus will share the rollback plan by October 21.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Marcus",
"stale": []
},
{
"id": "promise:S32",
"title": "A promise came due",
"name": "I'll share the support training deck by Tuesday.",
"what": "Ben said this would happen by Oct 20, and I don't see it yet.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"on": "2026-10-16",
"quote": "I'll share the support training deck by Tuesday.",
"id": "S32"
}
],
"new": false,
"plan": "I'll check in with Ben today.",
"nudge": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it.",
"to": "Ben",
"stale": []
},
{
"id": "wrong_launch:E3",
"title": "Someone has the wrong launch date",
"name": "Someone has the wrong launch date",
"what": "Ravi said Oct 28. The plan says Oct 30.",
"level": "Medium",
"interrupt": null,
"proof": [
{
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"on": "2026-10-20",
"quote": "We're excited to launch Sprout on October 28.",
"id": "E3"
}
],
"new": false,
"plan": "Ravi, please send a quick correction.",
"nudge": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?",
"to": "Ravi",
"stale": []
},
{
"id": "no_owner:OPS-4",
"title": "Nobody owns this",
"name": "On-call list for launch week: Todo, due Oct 28",
"what": "On-call list for launch week has a ticket but no owner.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"on": "",
"quote": "On-call list for launch week: Todo, due Oct 28",
"id": "OPS-4"
}
],
"new": false,
"plan": "I'll find an owner today.",
"nudge": null,
"to": null,
"stale": []
},
{
"id": "scope:SPR-10",
"title": "Added without approval",
"name": "Send photos of sick plants",
"what": "Sam now has send photos of sick plants to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"on": "",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"id": "SPR-10"
}
],
"new": false,
"plan": "I'll ask Sam to pause it until we agree.",
"nudge": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Sam",
"stale": []
},
{
"id": "scope:SPR-9",
"title": "Added without approval",
"name": "Spanish replies",
"what": "Priya now has spanish replies to do, but nobody approved it.",
"level": "Low",
"interrupt": null,
"proof": [
{
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"on": "",
"quote": "Spanish replies: Todo, due Oct 26",
"id": "SPR-9"
}
],
"new": false,
"plan": "I'll ask Priya to pause it until we agree.",
"nudge": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week.",
"to": "Priya",
"stale": []
}
],
"brief": {
"title": "Order lookup puts Oct 30 at risk",
"by": "Monday, October 26",
"unknown": "Whether Oct 26 is firm. Ask the vendor before you decide.",
"lean": "cut",
"why": "It keeps the date and it's easy to undo.",
"ripple": [
{
"name": "Order lookup",
"was": "Oct 16",
"now": "Oct 28",
"by": 8
},
{
"name": "Full testing",
"was": "Oct 27",
"now": "Nov 2",
"by": 4
},
{
"name": "Launch",
"was": "Oct 30",
"now": "Nov 4",
"by": 3
}
],
"options": [
{
"id": "move",
"name": "Move the launch to Nov 4",
"launch": "Nov 4",
"gives": "The Oct 30 date",
"who": "Dana, Marketing, Support",
"risk": "Every date after it moves too",
"undo": "Hard",
"confidence": "Medium",
"why": "It depends on the vendor hitting a new date after missing the first",
"late": 3,
"when": "3 working days late"
},
{
"id": "cut",
"name": "Launch without order lookup",
"launch": "Oct 30",
"gives": "Customers check orders on the website for now",
"who": "Support, customers",
"risk": "More questions for Support that week",
"undo": "Easy",
"confidence": "High",
"why": "It doesn't depend on the vendor",
"late": 0,
"when": "On time"
},
{
"id": "backup",
"name": "Use a nightly order file",
"launch": "Nov 4",
"gives": "Order info up to a day old",
"who": "Sam, Marcus",
"risk": "Customers see old order info",
"undo": "Some work",
"confidence": "Low",
"why": "3 days is an early guess",
"late": 3,
"when": "3 working days late"
},
{
"id": "wait",
"name": "Do nothing",
"launch": "Nov 4",
"late": 3,
"when": "3 working days late",
"gives": "Time to warn anyone",
"who": "Everyone",
"risk": "The launch moves anyway, and people find out late",
"undo": "Hard",
"confidence": "Medium",
"why": "Same vendor date"
}
]
},
"drafts": {
"morning": "4 things need you. 9 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: a promise came due. Marcus said this would happen by Oct 21, and I don't see it yet.\n\nNew: a promise came due. Ben said this would happen by Oct 20, and I don't see it yet.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.\n\nClosed: order lookup.",
"friday": "I've flagged 17 problems so far. 16 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
"director": {
"none": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nWhat I'm leaning toward: launch without order lookup. It keeps the date and it's easy to undo. I'll decide by Monday.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"move": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: move the launch to Nov 4. We launch Nov 4. The cost: the Oct 30 date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"cut": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: launch without order lookup. We launch Oct 30. The cost: customers check orders on the website for now.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"backup": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: use a nightly order file. We launch Nov 4. The cost: order info up to a day old.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today.",
"wait": "Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late.\n\nMy plan: wait for the vendor and accept the new date.\n\nI owe you an answer on this one: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\" I'll have it today."
},
"team": {
"none": "Hey team, here's what matters most this week.\n\nSam, please ask the vendor for a firm date today.\nWhy: we can't test order lookup until they deliver, and testing comes right before launch.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"move": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"cut": "Hey team, here's what matters most this week.\n\nWe're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off.\nWhy: testing needs three clear days, and the vendor can't give us those.\nStuck? Message me by 3pm and I'll help.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"backup": "Hey team, here's what matters most this week.\n\nWe're going to use a nightly order file. Sam, please start today.\nWhy: it means we don't have to wait for the vendor.\nStuck after two hours? Message me. That's not failing, that's how we keep the date.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening.",
"wait": "Hey team, here's what matters most this week.\n\nWe're now aiming for Nov 4. Sam, please ask the vendor for a firm date.\nWhy: testing can't start until we have the keys.\nNo answer by 3pm? Send it my way and I'll chase it.\n\nNoor, please update the ticket for privacy review.\nWhy: people plan around the ticket, so it needs to match what's really happening.\n\nSam, please pause it until we agree (send photos of sick plants).\nWhy: every extra thing takes time from testing.\n\nPriya, please update the ticket for answer quality.\nWhy: people plan around the ticket, so it needs to match what's really happening."
}
},
"nudges": [
{
"to": "Sam",
"item": "SPR-1",
"about": "late:SPR-1",
"text": "Hey Sam, I saw the vendor's new date. It'd push launch to Nov 4. Can you ask them if it's firm? Happy to jump in if they go quiet."
},
{
"to": "Noor",
"item": "OPS-1",
"about": "blocked:OPS-1",
"text": "Hey Noor, sounds like privacy review is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Priya",
"item": "SPR-2",
"about": "blocked:SPR-2",
"text": "Hey Priya, sounds like answer quality is stuck, but the ticket says on track. What do you need? I can help clear it."
},
{
"to": "Marcus",
"item": null,
"about": "promise:M4",
"text": "Hey Marcus, how's this one going? \"Marcus will share the rollback plan by October 21.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Ben",
"item": "OPS-2",
"about": "promise:S32",
"text": "Hey Ben, how's this one going? \"I'll share the support training deck by Tuesday.\" If the date changed, that's fine. I just want to plan around it."
},
{
"to": "Ravi",
"item": "GO",
"about": "wrong_launch:E3",
"text": "Hey Ravi, quick one. Launch is Oct 30, and your email says a different day. Can you send them a correction?"
},
{
"to": "Sam",
"item": "SPR-10",
"about": "scope:SPR-10",
"text": "Hey Sam, can you pause \"Send photos of sick plants\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
},
{
"to": "Priya",
"item": "SPR-9",
"about": "scope:SPR-9",
"text": "Hey Priya, can you pause \"Spanish replies\" for now? I want to check it doesn't eat into testing. I'll get you an answer this week."
}
],
"decisions": [
{
"on": "Oct 5",
"what": "Decided to launch to 10% of customers on October 30.",
"where": "Kickoff notes"
},
{
"on": "Oct 5",
"what": "Dana approved the plan.",
"where": "Kickoff notes"
},
{
"on": "Oct 8",
"what": "Agreed to add SPR-8, the thumbs up button.",
"where": "Weekly sync notes"
},
{
"on": "Oct 15",
"what": "Agreed to move SPR-3 to October 22.",
"where": "Weekly sync notes"
},
{
"on": "Oct 22",
"what": "Decided to review launch readiness on Monday.",
"where": "Weekly sync notes"
}
],
"feeds": [
{
"tool": "Slack",
"reads": "#sprout, #sprout-leads, #random",
"skips": "Direct messages",
"why": "What people really think",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 21,
"claims": 9,
"flags": 3
},
{
"tool": "Email",
"reads": "Threads with Larkline, press, and privacy",
"skips": "Everything else in the inbox",
"why": "What outsiders promised",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 4,
"claims": 6,
"flags": 4
},
{
"tool": "Linear",
"reads": "Sprout project",
"skips": "Other teams' projects",
"why": "What engineering says is true",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 8,
"claims": 0,
"flags": 4
},
{
"tool": "Jira",
"reads": "Sprout launch board",
"skips": "Other boards",
"why": "What support, privacy, and marketing say is true",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 4,
"claims": 0,
"flags": 3
},
{
"tool": "Meeting notes",
"reads": "Sprout meetings",
"skips": "1:1s and recordings",
"why": "What we agreed to",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 5,
"claims": 9,
"flags": 3
},
{
"tool": "Calendar",
"reads": "Sprout meetings",
"skips": "Personal events",
"why": "Who I'm about to talk to",
"synced": "2026-10-23T16:30:00",
"stale": false,
"read": 15,
"claims": 0,
"flags": 0
}
],
"feed": [
{
"id": "SPR-1",
"tool": "Linear",
"where": "SPR-1",
"who": "Sam",
"at": "2026-10-23T09:30:00",
"text": "Order lookup: At risk, due 2026-10-16",
"noticed": [],
"flags": [
"late:SPR-1"
]
},
{
"id": "S18",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-22T11:20:00",
"text": "Evals are at 79% now. Getting closer.",
"noticed": [],
"flags": []
},
{
"id": "M5",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-22T10:30:00",
"text": "Decided to review launch readiness on Monday.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "S17",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-21T10:00:00",
"text": "Full testing in three days? Sure, if nobody sleeps.",
"noticed": [],
"flags": []
},
{
"id": "E4",
"tool": "Email",
"where": "Email to Aaiman",
"who": "Noor",
"at": "2026-10-21T09:10:00",
"text": "I can't finish the privacy review until I get the data retention doc. Who's writing it?",
"noticed": [
"Something's stuck",
"Work with no owner"
],
"flags": [
"blocked:OPS-1",
"no_owner:M2"
]
},
{
"id": "S16",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-20T14:12:00",
"text": "Nope, I thought that was you.",
"noticed": [],
"flags": []
},
{
"id": "S15",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-20T14:00:00",
"text": "Wait, I thought Marcus's team was training the night shift?",
"noticed": [],
"flags": []
},
{
"id": "E3",
"tool": "Email",
"where": "Email to Garden Weekly",
"who": "Ravi",
"at": "2026-10-20T09:30:00",
"text": "We're excited to launch Sprout on October 28. Would you like an early look?",
"noticed": [
"A launch date"
],
"flags": [
"wrong_launch:E3"
]
},
{
"id": "S14",
"tool": "Slack",
"where": "#sprout",
"who": "Ravi",
"at": "2026-10-19T15:10:00",
"text": "Customers would love sending photos of sick plants, so I added a ticket!",
"noticed": [],
"flags": []
},
{
"id": "SPR-10",
"tool": "Linear",
"where": "SPR-10",
"who": "Sam",
"at": "2026-10-19T15:00:00",
"text": "Send photos of sick plants: Todo, due 2026-10-27",
"noticed": [],
"flags": [
"scope:SPR-10"
]
},
{
"id": "M4",
"tool": "Meeting notes",
"where": "Launch planning notes",
"who": "Notes",
"at": "2026-10-19T11:00:00",
"text": "Dana needs to pick the backup launch date by October 22. Marcus will share the rollback plan by October 21.",
"noticed": [
"A decision someone owes",
"A promise"
],
"flags": [
"promise:M4"
]
},
{
"id": "SPR-3",
"tool": "Linear",
"where": "SPR-3",
"who": "Marcus",
"at": "2026-10-16T14:00:00",
"text": "Handoff to a person: On track, due 2026-10-22",
"noticed": [],
"flags": []
},
{
"id": "S32",
"tool": "Slack",
"where": "#sprout",
"who": "Ben",
"at": "2026-10-16T13:00:00",
"text": "I'll share the support training deck by Tuesday.",
"noticed": [
"A promise"
],
"flags": [
"promise:S32"
]
},
{
"id": "S13",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-16T10:30:00",
"text": "Handoff needs two more days, so I moved it like we agreed in yesterday's sync.",
"noticed": [],
"flags": []
},
{
"id": "S12",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-15T13:50:00",
"text": "The evals are stuck at 71%. We said we'd launch at 85%.",
"noticed": [
"Something's stuck"
],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "M3",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-15T10:30:00",
"text": "Agreed to move SPR-3 to October 22. Somebody should write the script for handoff calls.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M3"
]
},
{
"id": "S11",
"tool": "Slack",
"where": "#random",
"who": "Ben",
"at": "2026-10-14T16:40:00",
"text": "Someone should bring donuts on launch day.",
"noticed": [
"Work with no owner"
],
"flags": []
},
{
"id": "E2",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-14T15:20:00",
"text": "Sorry for the delay. Our security team needs more time, so the API keys will be ready on October 26.",
"noticed": [
"A promised date"
],
"flags": [
"late:SPR-1"
]
},
{
"id": "SPR-4",
"tool": "Linear",
"where": "SPR-4",
"who": "Lucia",
"at": "2026-10-14T15:00:00",
"text": "Chat design: Done, due 2026-10-14",
"noticed": [],
"flags": []
},
{
"id": "S31",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-14T14:30:00",
"text": "Final designs sent!",
"noticed": [],
"flags": []
},
{
"id": "S10",
"tool": "Slack",
"where": "#sprout-leads",
"who": "Dana",
"at": "2026-10-14T09:15:00",
"text": "What happens if Sprout tells someone a toxic plant is safe for their cat?",
"noticed": [
"A leader's question"
],
"flags": [
"question:S10"
]
},
{
"id": "SPR-9",
"tool": "Linear",
"where": "SPR-9",
"who": "Priya",
"at": "2026-10-13T16:00:00",
"text": "Spanish replies: Todo, due 2026-10-26",
"noticed": [],
"flags": [
"scope:SPR-9"
]
},
{
"id": "S9",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-13T11:30:00",
"text": "Still waiting on the api keys from Larkline. I'll keep checking.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "OPS-1",
"tool": "Jira",
"where": "OPS-1",
"who": "Noor",
"at": "2026-10-12T16:00:00",
"text": "Privacy review: On track, due 2026-10-23",
"noticed": [],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
]
},
{
"id": "S30",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-12T10:20:00",
"text": "I'll send the final designs by Wednesday.",
"noticed": [
"A promise"
],
"flags": []
},
{
"id": "OPS-4",
"tool": "Jira",
"where": "OPS-4",
"who": "No owner",
"at": "2026-10-12T10:00:00",
"text": "On-call list for launch week: Todo, due 2026-10-28",
"noticed": [],
"flags": [
"no_owner:OPS-4"
]
},
{
"id": "S8",
"tool": "Slack",
"where": "#sprout",
"who": "Sam",
"at": "2026-10-09T16:00:00",
"text": "Order lookup code is ready. I just need the api keys to test it.",
"noticed": [],
"flags": []
},
{
"id": "S7",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-09T10:25:00",
"text": "Yes, everything's on plan.",
"noticed": [],
"flags": []
},
{
"id": "S6",
"tool": "Slack",
"where": "#sprout",
"who": "Dana",
"at": "2026-10-09T10:10:00",
"text": "Are we still good for October 30?",
"noticed": [
"A leader's question"
],
"flags": []
},
{
"id": "S5",
"tool": "Slack",
"where": "#random",
"who": "Ravi",
"at": "2026-10-08T15:30:00",
"text": "My calendar is blocked this afternoon, ping me if it's urgent.",
"noticed": [],
"flags": []
},
{
"id": "SPR-8",
"tool": "Linear",
"where": "SPR-8",
"who": "Lucia",
"at": "2026-10-08T13:00:00",
"text": "Thumbs up button: Todo, due 2026-10-21",
"noticed": [],
"flags": []
},
{
"id": "S4",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-08T11:15:00",
"text": "Got the icons, so SPR-4 is unblocked. Thanks all!",
"noticed": [
"Something got unstuck"
],
"flags": []
},
{
"id": "M2",
"tool": "Meeting notes",
"where": "Weekly sync notes",
"who": "Notes",
"at": "2026-10-08T10:30:00",
"text": "Agreed to add SPR-8, the thumbs up button. Someone needs to write the data retention doc before the privacy review.",
"noticed": [
"A decision",
"Work with no owner"
],
"flags": [
"no_owner:M2"
]
},
{
"id": "S3",
"tool": "Slack",
"where": "#sprout",
"who": "Lucia",
"at": "2026-10-07T09:40:00",
"text": "SPR-4 is blocked on icons from the brand team.",
"noticed": [
"Something's stuck"
],
"flags": []
},
{
"id": "S2",
"tool": "Slack",
"where": "#sprout",
"who": "Priya",
"at": "2026-10-06T14:20:00",
"text": "First evals are running for answer quality. Looks promising.",
"noticed": [],
"flags": []
},
{
"id": "SPR-2",
"tool": "Linear",
"where": "SPR-2",
"who": "Priya",
"at": "2026-10-06T11:00:00",
"text": "Answer quality: On track, due 2026-10-21",
"noticed": [],
"flags": [
"blocked:SPR-2"
]
},
{
"id": "E1",
"tool": "Email",
"where": "Email to Sam",
"who": "Ivy",
"at": "2026-10-06T09:00:00",
"text": "Happy to help with order lookup. We'll send the API keys by October 12.",
"noticed": [
"A promised date",
"A promise"
],
"flags": []
},
{
"id": "S1",
"tool": "Slack",
"where": "#sprout",
"who": "Marcus",
"at": "2026-10-05T10:05:00",
"text": "Kickoff done. Order lookup, answer quality, handoff, and design all start today.",
"noticed": [],
"flags": []
},
{
"id": "M1",
"tool": "Meeting notes",
"where": "Kickoff notes",
"who": "Notes",
"at": "2026-10-05T09:30:00",
"text": "Decided to launch to 10% of customers on October 30. Dana approved the plan.",
"noticed": [
"A decision"
],
"flags": []
},
{
"id": "SPR-5",
"tool": "Linear",
"where": "SPR-5",
"who": "Marcus",
"at": "2026-10-05T09:00:00",
"text": "Full testing: Todo, due 2026-10-27",
"noticed": [],
"flags": []
},
{
"id": "OPS-2",
"tool": "Jira",
"where": "OPS-2",
"who": "Ben",
"at": "2026-10-05T09:00:00",
"text": "Support training: Todo, due 2026-10-26",
"noticed": [],
"flags": []
},
{
"id": "OPS-3",
"tool": "Jira",
"where": "OPS-3",
"who": "Ravi",
"at": "2026-10-05T09:00:00",
"text": "Launch email: Todo, due 2026-10-28",
"noticed": [],
"flags": []
}
],
"upcoming": [
{
"id": "C14",
"title": "Launch readiness",
"start": "2026-10-26T13:00:00",
"end": "2026-10-26T14:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben",
"Dana",
"Noor",
"Ravi"
],
"goal": "Are we ready?",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"Who's taking this? \"Who's writing it?\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"no_owner:M2",
"question:S10"
]
},
{
"id": "C5",
"title": "Weekly sync",
"start": "2026-10-29T10:30:00",
"end": "2026-10-29T11:00:00",
"people": [
"Marcus",
"Priya",
"Sam",
"Lucia",
"Ben"
],
"goal": "Clear what's stuck",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Priya, what's really going on with answer quality, and what do you need?",
"Who's taking this? \"Somebody should write the script for handoff calls.\"",
"Marcus, how's this going? \"Marcus will share the rollback plan by October 21.\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:SPR-2",
"no_owner:M3",
"promise:M4"
]
},
{
"id": "C15",
"title": "Go or no-go",
"start": "2026-10-29T15:00:00",
"end": "2026-10-29T15:30:00",
"people": [
"Dana",
"Marcus",
"Noor",
"Ben"
],
"goal": "Decide if we launch",
"asks": [
"Is the new date for order lookup firm? What could pull it in?",
"Noor, what's really going on with privacy review, and what do you need?",
"Who's taking this? \"Who's writing it?\"",
"You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\""
],
"warn": [],
"flags": [
"late:SPR-1",
"blocked:OPS-1",
"no_owner:M2",
"question:S10"
]
}
],
"recent": [
{
"id": "C8",
"title": "1:1 with Dana",
"start": "2026-10-23T09:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C4",
"title": "Weekly sync",
"start": "2026-10-22T10:30:00",
"notes": true,
"decided": [
"Decided to review launch readiness on Monday."
],
"todo": []
},
{
"id": "C13",
"title": "Support training run-through",
"start": "2026-10-21T15:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C12",
"title": "Privacy review prep",
"start": "2026-10-20T14:00:00",
"notes": false,
"decided": [],
"todo": []
},
{
"id": "C11",
"title": "Launch planning",
"start": "2026-10-19T11:00:00",
"notes": true,
"decided": [],
"todo": [
"Dana needs to pick the backup launch date by October 22.",
"Marcus will share the rollback plan by October 21."
]
}
],
"people": [
{
"name": "Noor",
"role": "Privacy counsel",
"work": [
"Privacy review"
],
"flags": [
"blocked:OPS-1",
"moved:OPS-1"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Priya",
"role": "AI engineer",
"work": [
"Answer quality",
"Spanish replies"
],
"flags": [
"blocked:SPR-2",
"scope:SPR-9"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Sam",
"role": "Junior engineer",
"work": [
"Order lookup",
"Send photos of sick plants"
],
"flags": [
"late:SPR-1",
"scope:SPR-10"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Ben",
"role": "Support lead",
"work": [
"Support training"
],
"flags": [
"promise:S32"
],
"promises": [
{
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Marcus",
"role": "Engineering lead",
"work": [
"Handoff to a person",
"Full testing"
],
"flags": [
"promise:M4"
],
"promises": [
{
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Overdue"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": true
},
{
"name": "Ravi",
"role": "Marketing",
"work": [
"Launch email"
],
"flags": [
"wrong_launch:E3"
],
"promises": [],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Ivy",
"role": "Larkline, our vendor",
"work": [],
"flags": [],
"promises": [
{
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced"
}
],
"waiting": [],
"next": null,
"busy": false
},
{
"name": "Lucia",
"role": "Designer",
"work": [
"Thumbs up button"
],
"flags": [],
"promises": [
{
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept"
}
],
"waiting": [],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
},
{
"name": "Dana",
"role": "Director",
"work": [],
"flags": [],
"promises": [],
"waiting": [
"What happens if Sprout tells someone a toxic plant is safe for their cat?"
],
"next": {
"title": "Launch readiness",
"start": "2026-10-26T13:00:00"
},
"busy": false
}
],
"promises": [
{
"who": "Ivy",
"what": "We'll send the API keys by October 12.",
"by": "Oct 12",
"state": "Replaced",
"tool": "Email"
},
{
"who": "Lucia",
"what": "I'll send the final designs by Wednesday.",
"by": "Oct 14",
"state": "Kept",
"tool": "Slack"
},
{
"who": "Ben",
"what": "I'll share the support training deck by Tuesday.",
"by": "Oct 20",
"state": "Overdue",
"tool": "Slack"
},
{
"who": "Marcus",
"what": "Marcus will share the rollback plan by October 21.",
"by": "Oct 21",
"state": "Overdue",
"tool": "Meeting notes"
}
],
"plan": [
{
"id": "SPR-1",
"name": "Order lookup",
"needs": [],
"due": "2026-10-16",
"likely": "2026-10-28",
"days": 2,
"owner": "Sam",
"status": "At risk",
"stuck": false,
"starts": "2026-10-14"
},
{
"id": "SPR-2",
"name": "Answer quality",
"needs": [],
"due": "2026-10-21",
"likely": "2026-10-21",
"days": 3,
"owner": "Priya",
"status": "On track",
"stuck": true,
"starts": "2026-10-16"
},
{
"id": "SPR-3",
"name": "Handoff to a person",
"needs": [],
"due": "2026-10-20",
"likely": "2026-10-20",
"days": 3,
"owner": "Marcus",
"status": "On track",
"stuck": false,
"starts": "2026-10-15"
},
{
"id": "SPR-4",
"name": "Chat design",
"needs": [],
"due": "2026-10-14",
"likely": "2026-10-14",
"days": 3,
"owner": "Lucia",
"status": "Done",
"stuck": false,
"starts": "2026-10-09"
},
{
"id": "SPR-5",
"name": "Full testing",
"needs": [
"SPR-1",
"SPR-2",
"SPR-3",
"SPR-4"
],
"due": "2026-10-27",
"likely": "2026-11-02",
"days": 3,
"owner": "Marcus",
"status": "Todo",
"stuck": false,
"starts": "2026-10-22"
},
{
"id": "OPS-1",
"name": "Privacy review",
"needs": [],
"due": "2026-10-19",
"likely": "2026-10-19",
"days": 3,
"owner": "Noor",
"status": "On track",
"stuck": true,
"starts": "2026-10-14"
},
{
"id": "OPS-2",
"name": "Support training",
"needs": [
"SPR-4"
],
"due": "2026-10-26",
"likely": "2026-10-26",
"days": 3,
"owner": "Ben",
"status": "Todo",
"stuck": false,
"starts": "2026-10-21"
},
{
"id": "OPS-3",
"name": "Launch email",
"needs": [],
"due": "2026-10-28",
"likely": "2026-10-28",
"days": 1,
"owner": "Ravi",
"status": "Todo",
"stuck": false,
"starts": "2026-10-27"
},
{
"id": "GO",
"name": "Launch",
"needs": [
"SPR-5",
"OPS-1",
"OPS-2",
"OPS-3"
],
"due": "2026-10-30",
"likely": "2026-11-04",
"days": 2,
"owner": null,
"status": "Todo",
"stuck": false,
"starts": "2026-10-28"
}
],
"ask": [
{
"q": "What's going on with order lookup?",
"match": "order\\ lookup|spr-1|order\\ lookup|larkline|api\\ keys",
"answer": "The tracker says at risk, due Oct 16. It'll likely land Oct 28. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: At risk, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What's going on with answer quality?",
"match": "answer\\ quality|spr-2|evals|answer\\ quality|accuracy",
"answer": "The tracker says on track, due Oct 21. Linear says Answer quality is on track, but Priya says it's stuck.",
"sources": [
{
"id": "SPR-2",
"tool": "Linear",
"quote": "Answer quality: On track, due Oct 21",
"who": "Priya"
},
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
}
]
},
{
"q": "What's going on with handoff to a person?",
"match": "handoff\\ to\\ a\\ person|spr-3|handoff",
"answer": "The tracker says on track, due Oct 20.",
"sources": []
},
{
"q": "What's going on with chat design?",
"match": "chat\\ design|spr-4|designs|icons",
"answer": "The tracker says done, due Oct 14.",
"sources": []
},
{
"q": "What's going on with full testing?",
"match": "full\\ testing|spr-5|full\\ testing",
"answer": "The tracker says todo, due Oct 27. It'll likely land Nov 2.",
"sources": []
},
{
"q": "What's going on with privacy review?",
"match": "privacy\\ review|ops-1|privacy\\ review|retention",
"answer": "The tracker says on track, due Oct 19. Jira says Privacy review is on track, but Noor says it's stuck. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What's going on with support training?",
"match": "support\\ training|ops-2|support\\ training",
"answer": "The tracker says todo, due Oct 26. Ben said this would happen by Oct 20, and I don't see it yet.",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What's going on with launch email?",
"match": "launch\\ email|ops-3|launch\\ email",
"answer": "The tracker says todo, due Oct 28.",
"sources": []
},
{
"q": "What does Noor need?",
"match": "\\bnoor\\b",
"answer": "Noor is working on privacy review.\nJira says Privacy review is on track, but Noor says it's stuck.\nPrivacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.",
"sources": [
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "OPS-1",
"tool": "Jira",
"quote": "Privacy review: On track, due Oct 23",
"who": "Noor"
}
]
},
{
"q": "What does Priya need?",
"match": "\\bpriya\\b",
"answer": "Priya is working on answer quality, spanish replies.\nLinear says Answer quality is on track, but Priya says it's stuck.\nPriya now has spanish replies to do, but nobody approved it.",
"sources": [
{
"id": "S12",
"tool": "Slack",
"quote": "The evals are stuck at 71%.",
"who": "Priya"
},
{
"id": "SPR-9",
"tool": "Linear",
"quote": "Spanish replies: Todo, due Oct 26",
"who": "Priya"
}
]
},
{
"q": "What does Sam need?",
"match": "\\bsam\\b",
"answer": "Sam is working on order lookup, send photos of sick plants.\nIvy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\nSam now has send photos of sick plants to do, but nobody approved it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "SPR-10",
"tool": "Linear",
"quote": "Send photos of sick plants: Todo, due Oct 27",
"who": "Sam"
}
]
},
{
"q": "What does Ben need?",
"match": "\\bben\\b",
"answer": "Ben is working on support training.\nBen said this would happen by Oct 20, and I don't see it yet.\nBen promised: \"I'll share the support training deck by Tuesday.\" (overdue)",
"sources": [
{
"id": "S32",
"tool": "Slack",
"quote": "I'll share the support training deck by Tuesday.",
"who": "Ben"
}
]
},
{
"q": "What does Marcus need?",
"match": "\\bmarcus\\b",
"answer": "Marcus is working on handoff to a person, full testing.\nMarcus said this would happen by Oct 21, and I don't see it yet.\nMarcus promised: \"Marcus will share the rollback plan by October 21.\" (overdue)",
"sources": [
{
"id": "M4",
"tool": "Meeting notes",
"quote": "Marcus will share the rollback plan by October 21.",
"who": "Notes"
}
]
},
{
"q": "What does Ravi need?",
"match": "\\bravi\\b",
"answer": "Ravi is working on launch email.\nRavi said Oct 28. The plan says Oct 30.",
"sources": [
{
"id": "E3",
"tool": "Email",
"quote": "We're excited to launch Sprout on October 28.",
"who": "Ravi"
}
]
},
{
"q": "What does Ivy need?",
"match": "\\bivy\\b",
"answer": "Ivy doesn't have open tickets.\nIvy promised: \"We'll send the API keys by October 12.\" (replaced)",
"sources": []
},
{
"q": "What does Lucia need?",
"match": "\\blucia\\b",
"answer": "Lucia is working on thumbs up button.\nLucia promised: \"I'll send the final designs by Wednesday.\" (kept)",
"sources": []
},
{
"q": "What does Dana need?",
"match": "\\bdana\\b",
"answer": "Dana doesn't have open tickets.",
"sources": []
},
{
"q": "Will we launch on time?",
"match": "on time|late\\b|on track|launch date|when.*launch|slip",
"answer": "Not if nothing changes. We'd launch Nov 4. First, order lookup moves to Oct 28. Then full testing moves to Nov 2. Then launch moves to Nov 4.",
"sources": [
{
"id": "SPR-1",
"tool": "Linear",
"quote": "Order lookup: At risk, due Oct 16",
"who": "Sam"
},
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
}
]
},
{
"q": "What are the biggest risks?",
"match": "\\brisks?\\b|worr(y|ied)|keep.*up at night",
"answer": "1. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n2. Jira says Privacy review is on track, but Noor says it's stuck.\n3. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"sources": [
{
"id": "E2",
"tool": "Email",
"quote": "Our security team needs more time, so the API keys will be ready on October 26.",
"who": "Ivy"
},
{
"id": "E4",
"tool": "Email",
"quote": "I can't finish the privacy review until I get the data retention doc.",
"who": "Noor"
},
{
"id": "E4",
"tool": "Email",
"quote": "Who's writing it?",
"who": "Noor"
}
]
},
{
"q": "What has no owner?",
"match": "no owner|nobody|no one|unowned|who owns",
"answer": "\"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\"Somebody should write the script for handoff calls.\" There's no name or date on it.\nOn-call list for launch week has a ticket but no owner.",
"sources": [
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Someone needs to write the data retention doc before the privacy review.",
"who": "Notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Somebody should write the script for handoff calls.",
"who": "Notes"
},
{
"id": "OPS-4",
"tool": "Jira",
"quote": "On-call list for launch week: Todo, due Oct 28",
"who": "No owner"
}
]
},
{
"q": "What's my next meeting?",
"match": "\\bmeetings?\\b|\\bprep\\b",
"answer": "Launch readiness, Monday, October 26 at 1:00PM. Raise these:\n- Is the new date for order lookup firm? What could pull it in?\n- Noor, what's really going on with privacy review, and what do you need?\n- Who's taking this? \"Who's writing it?\"\n- You still owe an answer on this: \"What happens if Sprout tells someone a toxic plant is safe for their cat?\"",
"sources": []
},
{
"q": "What have we decided?",
"match": "\\bdecid|\\bdecisions?\\b",
"answer": "Oct 5: Decided to launch to 10% of customers on October 30.\nOct 5: Dana approved the plan.\nOct 8: Agreed to add SPR-8, the thumbs up button.\nOct 15: Agreed to move SPR-3 to October 22.\nOct 22: Decided to review launch readiness on Monday.",
"sources": [
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Decided to launch to 10% of customers on October 30.",
"who": "Kickoff notes"
},
{
"id": "M1",
"tool": "Meeting notes",
"quote": "Dana approved the plan.",
"who": "Kickoff notes"
},
{
"id": "M2",
"tool": "Meeting notes",
"quote": "Agreed to add SPR-8, the thumbs up button.",
"who": "Weekly sync notes"
},
{
"id": "M3",
"tool": "Meeting notes",
"quote": "Agreed to move SPR-3 to October 22.",
"who": "Weekly sync notes"
},
{
"id": "M5",
"tool": "Meeting notes",
"quote": "Decided to review launch readiness on Monday.",
"who": "Weekly sync notes"
}
]
}
],
"score": {
"flagged": 17,
"right": 16,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 18
},
"read": 42
}
]
};
