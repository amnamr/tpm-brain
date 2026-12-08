# Decisions

### The agent lays out options. A person picks.
I could have given it a rule like "protect the date." But the right call depends on things it can't see, like a promise I made in a hallway. So it shows the tradeoffs, says what it doesn't know, and shares its lean last.

### Doing nothing is always an option
Not deciding is a decision. It's on the list with its real cost.

### Rules first, AI second
Comparing a ticket's date with an email's date doesn't need AI. Rules are free, private, and give the same answer every time. AI is for what rules can't do, like sarcasm. It's off by default because it sends messages to an outside service.

### The reader points. The source speaks.
Whatever reads the messages, rules or Claude, only gets to point at a quote. Code checks that it's really there, and takes the name and date from the source. A made-up quote can't become a risk.

### It can't send anything
Not "it asks first." There's no code that sends. A follow-up in my name that I didn't read could cost me someone's trust, and that's slow to get back.

### Follow up in private, with the impact worked out
That's how I do it. Nobody likes being chased in a channel, and "this moves launch to Nov 4" is more useful than "any update?"

### Only four things can interrupt
If everything's urgent, people stop reading. Everything else waits for its slot.

### It says when it's out of date
A wrong answer from stale data looks exactly like a right one. So each source shows when it last synced, and flags that rely on an old one say so.

### It doesn't read everything
No direct messages, 1:1 notes, or personal calendar. People need places to think out loud. An agent that reads those would make everyone more careful and less honest, and then it'd know less.

### The people page isn't a scoreboard
It shows who's stuck and who's carrying a lot, so I know who to help. There's no ranking and no score.

### One agent, not a team of them
I could have given each program its own agent and let them argue. It sounds cool, but it's harder to follow and harder to trust. One agent that shows every step is easier to check.

### The second opinion is code
The orchestrator doesn't grade its own plans. Separate rules do: a legal date can't move, someone new doesn't do work that can't be undone, and nobody gets two extra things. Those hold even when Claude is driving.

### It starts from what I picked
When a plan breaks, it tries to save my plan before it suggests a new one. People have already started on it.

### It doesn't know people
It assumes one thing at a time and one extra day to hand work over. It can't see that someone's burnt out or on vacation. So every plan ends with a question to the person, not an assignment.

## How much to trust the score

16 of 18 sounds good. Here's why to be careful:

- **The test isn't independent.** Claude and I wrote the story, the answers, and the rules. A program it's never seen would be harder.
- **It's one small program.** About twenty Slack messages, not eighteen thousand.
- **The messages are tidy.** Real ones have typos, threads, and inside jokes.
- **The real test is usefulness.** Did I act on the flag? Did it save the date? I can't know that until I run it on something real.
