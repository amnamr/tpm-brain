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
"total": 15,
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
"to": "Lucia"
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
"to": null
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
"to": null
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
"to": null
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
"to": "Noor"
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
"to": null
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
"score": {
"flagged": 4,
"right": 3,
"missed": [],
"due": 3
},
"read": 21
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
"to": null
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
"to": "Sam"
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
"to": "Noor"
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
"to": null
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
"to": "Priya"
}
],
"brief": null,
"drafts": {
"morning": "1 thing needs you. 4 can wait.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.",
"leads": "New: nobody owns this. \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n\nNew: order lookup. Linear says Order lookup is on track, but Sam says it's stuck.\n\nNew: privacy review. Privacy review went from Oct 19 to Oct 23, and I can't find anyone agreeing to it.\n\nNew: nobody owns this. On-call list for launch week has a ticket but no owner.\n\nNew: spanish replies. Priya now has spanish replies to do, but nobody approved it.",
"friday": "I've flagged 6 problems so far. 5 were real.",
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
"score": {
"flagged": 6,
"right": 5,
"missed": [],
"due": 5
},
"read": 23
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
"to": "Sam"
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
"to": null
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
"to": "Sam"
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
"to": "Noor"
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
"to": null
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
"to": "Priya"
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
"friday": "I've flagged 7 problems so far. 6 were real.",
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
"score": {
"flagged": 7,
"right": 6,
"missed": [],
"due": 6
},
"read": 25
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
"to": "Sam"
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": "Priya"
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
"friday": "I've flagged 10 problems so far. 9 were real.",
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
"score": {
"flagged": 10,
"right": 9,
"missed": [],
"due": 9
},
"read": 28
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
"to": "Sam"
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": "Priya"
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
"friday": "I've flagged 10 problems so far. 9 were real.",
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
"score": {
"flagged": 10,
"right": 9,
"missed": [],
"due": 9
},
"read": 29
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
"to": "Sam"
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"friday": "I've flagged 11 problems so far. 10 were real.",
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
"score": {
"flagged": 11,
"right": 10,
"missed": [],
"due": 10
},
"read": 32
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
"to": "Sam"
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": "Ravi"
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"leads": "New: order lookup. Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.",
"friday": "I've flagged 12 problems so far. 11 were real.\nI missed 1:\n- Support and Engineering each think the other is training the night shift",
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
"score": {
"flagged": 12,
"right": 11,
"missed": [
"Support and Engineering each think the other is training the night shift"
],
"due": 12
},
"read": 35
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
"to": "Sam"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": "Ravi"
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"morning": "5 things need you. 8 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Decision due soon: Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: decision due soon. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n\nNew: a leader is waiting for an answer. Dana asked on Wednesday, and nobody has answered.\n\nNew: answer quality. Linear says Answer quality is on track, but Priya says it's stuck.\n\nNew: nobody owns this. \"Somebody should write the script for handoff calls.\" There's no name or date on it.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.",
"friday": "I've flagged 14 problems so far. 13 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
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
"score": {
"flagged": 14,
"right": 13,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 15
},
"read": 37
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
"to": "Sam"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": "Ravi"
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"morning": "5 things need you. 8 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Decision due soon: Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: decision due soon. Due Thursday, October 22. Dana needs to pick the backup launch date by October 22.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.",
"friday": "I've flagged 14 problems so far. 13 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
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
"score": {
"flagged": 14,
"right": 13,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 15
},
"read": 39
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
"to": "Sam"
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
"to": "Noor"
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
"to": null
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
"to": null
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
"to": "Priya"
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
"to": "Noor"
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
"to": null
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
"to": "Ravi"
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
"to": null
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
"to": "Sam"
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
"to": "Priya"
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
"morning": "4 things need you. 7 can wait.\n- Order lookup: Ivy promised Oct 26. With 2 days of work after that, it lands Oct 28 instead of Oct 16.\n- Privacy review: Jira says Privacy review is on track, but Noor says it's stuck.\n- Nobody owns this: \"Someone needs to write the data retention doc before the privacy review.\" There's no name or date on it.\n- A leader is waiting for an answer: Dana asked on Wednesday, and nobody has answered.",
"leads": "New: privacy review. Jira says Privacy review is on track, but Noor says it's stuck.\n\nNew: someone has the wrong launch date. Ravi said Oct 28. The plan says Oct 30.\n\nNew: send photos of sick plants. Sam now has send photos of sick plants to do, but nobody approved it.\n\nClosed: order lookup.",
"friday": "I've flagged 14 problems so far. 13 were real.\nI missed 2:\n- Support and Engineering each think the other is training the night shift\n- Marcus is joking, but he's saying the testing plan won't work",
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
"score": {
"flagged": 14,
"right": 13,
"missed": [
"Support and Engineering each think the other is training the night shift",
"Marcus is joking, but he's saying the testing plan won't work"
],
"due": 15
},
"read": 39
}
]
};
