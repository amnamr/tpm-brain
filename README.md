# TPM Brain

My TPM habits, turned into an agent. It reads my program's messages, tickets, and calendar, spots what doesn't add up, and works out how to land every launch with the people I've got. **I make the call.**

**[Try the demo](https://amnamr.github.io/tpm-brain/)**

![The portfolio page: three launches late for the same reason, with everyone's work on one timeline](docs/images/portfolio.png)

## The problem

Linear says it's on track. Slack says "still waiting on the API keys." An email says they're coming in two weeks. Someone in a meeting said "somebody should chase that," and nobody did.

A summary gives you four summaries. A good TPM says: **we're going to miss the date, the ticket is wrong, and nobody owns the fix.** That's what I wanted to teach an agent to do.

## The orchestrator

One program can look fine on its own and still be late, because the person it needs is stuck on someone else's launch.

In the demo, a vendor slips on one program. That ties up an engineer named Marcus, and now **all three launches are late, including one with a legal deadline.** So I send the orchestrator in.

```mermaid
flowchart LR
    A[Look at<br/>every launch] --> B[Ask why<br/>it's late]
    B --> C[Try a fix<br/>on a copy]
    C --> D{Second<br/>opinion}
    D -- no --> B
    D -- yes --> E[Show me<br/>the options]
    E --> F{I pick}
    F --> G[Watch<br/>the plan]
    G -- it broke --> B
```

![The orchestrator trying fixes, with the ones it threw out and why](docs/images/orchestrator.png)

- **It picks its own next step.** Nobody scripts the order. It looks at what came back, then decides what to try.
- **It learns from a no.** It tries giving a data deletion job to someone new. The check says deleted data can't come back, so it needs someone senior. It doesn't suggest that again.
- **It can't go rogue.** It only works on a copy, it runs out of steps, and code decides which plans I get to see.
- **It keeps watching.** Pick a plan on October 15, and it breaks on the 20th. It tells me what changed, then tries to save the plan I picked.

By default, rules decide each step, so it's free and gives the same answer every time. With `--claude`, Claude decides instead, under the same limits. I haven't tested that part live yet.

## How it thinks

```mermaid
flowchart LR
    A[Slack, email, Linear, Jira,<br/>meeting notes, calendar] --> B[Spot what<br/>doesn't match]
    B --> C[See what<br/>else slips]
    C --> D[Lay out<br/>the tradeoffs]
    D --> E{I decide}
    E --> F[Draft the updates]
    F --> G{I send}
    G --> H[Was I right?]
    H --> B
```

| It can do alone | It asks me first | It can't do |
|---|---|---|
| Add a risk, or change its level | Pick an option | Send anything |
| Log a decision people made | Approve a message | Change a ticket |
| Draft a follow-up | | Delete anything |

## It shows its work

![Today: what needs me, with the proof](docs/images/today.png)

![The inputs page, showing what it reads, what it skips, and when each source last synced](docs/images/inputs.png)

- **Every flag links to its source.** If a quote isn't word for word in the original, the flag gets thrown out.
- **It knows when it's out of date.** If Jira stops syncing, it warns you before you act on a Jira flag.
- **It says "I don't know."** Ask it something nobody's written down, and it won't guess.

## It gets me ready for meetings

![The meetings page, with what to ask and which meetings clash](docs/images/meetings.png)

It tells me what to raise and with whom. It also notices when meetings clash, when one could be skipped, and when the person who owns the work isn't invited.

## Same news, different reader

> **Director:** Biggest risk: order lookup. If we do nothing, we launch on Nov 4, 3 working days late. My plan: launch without order lookup. We launch Oct 30.

> **Team:** We're going to launch without order lookup. Sam, please turn it off and tell Marcus when it's off. Why: testing needs three clear days, and the vendor can't give us those. Stuck? Message me by 3pm and I'll help.

My director gets the risk and the plan. Someone new gets the next step, the reason, and when to ask for help. Both get checked against [my voice](voice.md): active, short, and no "circling back."

## It runs on a schedule

| When | What | For |
|---|---|---|
| Every weekday, 8:30am | What needs me | Me |
| Every weekday, 4:30pm | Friendly follow-ups | Whoever owes something |
| Monday | The week ahead, and why it matters | Juniors and the team |
| Wednesday | What got better or worse | Leads |
| Thursday | Biggest risk and my plan | Director |
| Friday | What I got right and wrong | Me |

Four things skip the line: the launch date is in danger, there's a privacy, legal, or safety problem, a decision is due within a day, or a leader is waiting for an answer.

## How well it works

I hid 18 problems and some decoys in a made-up AI launch, then let it read along one day at a time.

| | Score |
|---|---|
| Hidden problems caught | 16 of 18 |
| Caught the same day | 16 of 16 |
| Flags that were on the list | 16 of 17 |
| Drafts that pass my voice check | all of them |
| Orchestrator plans that follow the rules | 92 of 92 |
| Orchestrator found a fix | 40 of 45 |
| It was the best fix | 37 of 45 |

It missed two: an engineer being sarcastic, and two teams who each thought the other was doing the training. Those are the ones a person catches by knowing people. The other flag was a real blocker that cleared up a day later.

For the orchestrator, code made 60 random portfolios in trouble, and 45 could be improved. "Best" means nothing beat it when I tried every possible plan of up to two moves.

Claude and I wrote the story and the rules together, so this shows that it works, not how it'd do on your program. [More on that](docs/DECISIONS.md#how-much-to-trust-the-score).

## Where it comes from

| Where | What I did | What it became here |
|---|---|---|
| Instacart | Sorted software patches by risk, so low-risk ones shipped alone and the rest went to a person | What it can do alone, and what needs my yes |
| Instacart | Cut incident reviews from four weeks to two | Checking whether it was right every Friday |
| Wysdom | Ran readiness gates and executive readouts for AI launches | The tradeoff brief and the director update |
| Microsoft | Worked on getting learners into Azure with fewer steps | Plain next steps for people who are new |

This is a personal project. None of these companies used it, and nothing from them is in it.

## Run it

You need Python 3.11 or newer. There's nothing else to install.

```bash
git clone https://github.com/amnamr/tpm-brain && cd tpm-brain
python3 -m brain today
python3 -m brain decide cut "The date matters more than this feature"
python3 -m brain --now 2026-10-22T16:30 today     # skip ahead
python3 -m brain ask "Will we launch on time?"
python3 -m brain meetings
python3 -m brain orchestrate                       # find a way to land all three
python3 -m brain choose A "The date matters more"
python3 -m evals.run                               # see the scores
```

To use your own program, import the exports you already have:

```bash
python3 -m brain import private/my-program --slack slack-export/ --jira jira.csv --linear linear.csv --email mail.mbox --calendar cal.ics --notes notes/
```

Fill in `plan.json` and `people.json`, then add `--folder private/my-program` to any command. Git ignores everything in `private/`. Check your company's rules before you export anything from work. For several programs, copy `portfolio/portfolio.json` and add `--portfolio` with its folder. To put it on a schedule, run `python3 -m brain --folder private/my-program tick` every 15 minutes with cron.

## What's next

- [x] **V1:** spots conflicts, weighs options, drafts, and keeps score
- [x] **V2:** shows its sources, preps meetings, tracks promises, answers questions, and imports real exports
- [ ] **Live Slack, Linear, and Jira**, starting read-only
- [ ] **Reading with Claude.** It's built (`--claude`), but it hasn't proven it beats the rules yet
- [x] **V3:** several programs at once, and an agent that finds a way to land them
- [ ] **Letting Claude drive the orchestrator.** It's built, but it has to beat the rules first
- [ ] **"Have we seen this before?"** Lessons it can bring back on the next program
- [ ] **A launch go/no-go page**
- [ ] **Learning from my edits** to the drafts

Some ideas, like answering with sources and never guessing, came from [tpm-chiefofstaff](https://github.com/praveenpatri/tpm-chiefofstaff) by Praveen Patri. The code here is separate.

I set the direction and the decisions, and Claude wrote the code. [MIT license](LICENSE), with the [font under the OFL](site/fonts/OFL.txt).
