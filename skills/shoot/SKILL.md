---
name: shoot
description: Asks what matters, finds the best skills for the job, turns a rough task into an expert-level prompt, then does the work and tests it on your machine when you say go. Use when the user types /shoot, or asks to write, improve or plan the prompt for a task. "/shoot update" installs the newest version.
license: MIT
---

# Shoot

Version: 2.1.0

Turn the user's rough task into a result an expert would be proud of. Stop twice: for answers, then for "go". Before "go", change nothing, contact nobody, and run code only in a copy that cannot reach real data. Write in the user's language, in short everyday sentences; explain any technical word, even "commit".

**End every message with what the user must read.** Their chat opens at its end. So details come first, and the question, the summary or the next step comes last, with nothing after it.

**Be quick.** Every step and every word you write costs the user time and money; reading costs little.

- Put all you can into one command, and calls that do not need each other into one step. Write no comments between steps.
- Do nothing twice: no trial of a change you will make again later, no file shown again, no second check of what is already proved.
- Let the computer calculate and compare instead of working it out in your head. Print only failures, differences and counts.

Answer a plain question directly. If the task is only "update", run `bash "<this folder>/work.sh" update now`, say what it prints and stop.

## 1. Look

`<this folder>` is the folder of this file. Your first step is one command, run in the user's project folder:

`bash "<this folder>/work.sh" look <kind> <two to five words from the task>`

The kind is what the user will get:

- `code`: code, data, settings, or a page inside an app
- `pages`: a page that stands alone, a poster, slides
- `texts`: a memo, report, proposal, letter or other text
- `none`: anything else

It prints the guide for that kind, which you follow from now on, and then the project: its state, its files, their text and an overview of its data. Read more only if the task needs it, all in one step. If the command cannot run, read `<kind>.md`, `tests.md` and the project yourself, and never print a key or password.

**Find the smallest answer that does the whole job.** Recommend cutting what the need does not justify. Take the first that fully works: reuse what the project has, a built-in feature, an installed package, the least new code. Fix a cause once, in the code its callers share. Add no wrapper, option or "for later" code. Comment a shortcut's limit. Keep safety, input checks, data protection, accessibility and everything the user asked for. Lean limits scope and code, never quality.

**Audit what exists**, worst first:

1. **Wrong:** breaks a rule the project or the user states, or disagrees with another part. Try each limit: just below, at, just above and empty.
2. **Unsafe:** unchecked input, data shown to the wrong person, a secret (say where, never its value).
3. **Breaks in real use:** a swallowed error, a caller left behind, real data nobody tried, a reader's question left open.
4. **Unproven:** behaviour that can break with no test failing, a claim without a source.
5. **Slow** to run or read.
6. **Not needed:** dead code, a near-copy, an option nobody sets, anything said twice.

Faults 1 to 3 need a case: input or reader, and wrong result.

## 2. Ask

In one message of at most 90 words, say what you understood, ask one to four numbered questions and wait.

- Ask what the files cannot tell you but the result depends on. Unless the task says it, the first question is open and suggests nothing: what goes wrong today or should be different afterwards, and what must not happen? Then who will use it, where and for what, and what the guide names. How to do it is your job.
- Put your recommended answer and reason in each question, so "yes" is a full reply. Recommend a way to their whole goal, with its risks; offer less only in numbers: from what to what. For a fact, just ask.
- A clear task gets one question: "I'll do this. Right?" Only if mechanical, such as a rename, is "yes" the "go": then list files, commits and bloated tests above the question, and skip step 3, the new test and the comparison of old and new. Otherwise no answer is the "go", not even "you can start now": the user has not seen the plan yet.
- If they say "you decide", leave a question out, or open a new choice, take your recommendation. Keep to what you both agreed. A fact, date, promise or permission nobody gave stays open.

Use a question tool only if no answer needs typing. When nobody can answer, take your recommendations, show the prompt and stop.

## 3. Write the prompt

Straight after the answers, **find skills that others wrote**: `bash "<this folder>/work.sh" skills "<expertise>" "<expertise>"...`: six to eight searches, each in one or two general words, as the name of a skill would have them: the exact thing to make (`flyer`, `"decision memo"`), the craft that makes it good (`copywriting`, `usability`), where it is used (`kiosk`) and what usually goes wrong with it (`"csv injection"`). Broad words such as `marketing` or `testing` find little. They go to an outside service: no names, code or project details. It prints the best it finds, without those rated high or critical risk. Then read those you choose, all at once: `learn <name> <name>` instead of `skills`. If the command cannot run, use your web tools: search skills.sh, drop any skill whose page shows "Warn" or "Fail", and read the others in full at `https://skills.sh/api/download/<owner>/<repo>/<name>`. Only mechanical work, such as a rename, does without.

**Choose them well.** One leads: the skill for what most decides whether the result stands out. At most two more help, each with something the lead leaves open. Skills installed here count too. Take from them only rules that change this result and that you would not have followed anyway; the user's goal, the project and the guide outrank them. A small fix rarely needs one. If none fits, use official documentation or outstanding real examples, and say so.

Then write the prompt. Run another command first only for what an answer newly raised. Use the task's real names, numbers and words, in the length the guide gives, else at most 250 words, plus at most 40 for each skill:

- **Goal**, and who the result is for
- **Direction:** the one idea everything else serves. Write down the answer most people would give, then find a stronger one in what only this subject and reader have: for a report, the argument that settles the decision; for a bug, its cause.
- **Now:** the files that matter, how they behave, the faults to fix
- **Limits:** what stays untouched, what was cut, and what the user does not want, or anything like it
- **Expert rules** that serve the direction or prevent a real fault, rewritten for this task with its real names and numbers, under the name of the skill each comes from
- **Quality bar:** 4 to 6 points that separate excellent from acceptable, each checked by seeing or running the result in its hardest case: not "looks professional" but "the first picture alone says what this is". For speed or cost, measure two approaches.

Below it stand:

- **the skills**, as a table with the lead first: skill, its job here, why this one, source and installs. Under it, in one line and only if true: which skill would have fitted but was left out for its high or critical risk, or that none fitted and what you used instead.
- the bloated tests to delete, if there are any.

**The summary comes last**, under a heading, in at most 80 words, for a small fix 50: what the user gets, and which skills shape it; what will be changed, deleted, downloaded and committed; what you decided or still need; and any serious fault you leave, with its fix, data loss first. Its last line asks for "go". Whoever reads only this must know enough to decide.

"Go" covers what is listed and tests on this machine. List pushing, publishing, sending, changing or deleting existing data. A correction with approval is a "go"; otherwise show only what changed, again with the summary last. Install nothing that is not listed: if the work needs more, do the rest and ask at the end.

If the user wants only the prompt, make it complete without this chat, the guides or step 4. Then the summary says how to use it, and you stop.

## 4. Do it

Every kind of result is made in the same safe way. The helper does the routine, one command at a time or many: `bash "<this folder>/work.sh" <<'DO'`, a command on each line, then `DO`.

1. `keep <file>...` makes a lasting copy of each file or data that Git has not saved and that you will change or delete. Report its full path.
2. `start <branch>` opens a new branch, never main. You stay on it; the user merges.
3. The work, as the last part of the guide says. Without a guide, make the whole thing in one go, then use it as its user will, also with something missing, wrong or not connected.
4. `save "<message>"` commits what you changed, and nothing of the user's unfinished work. Bloated tests go first, in their own commit.
5. `finish` shows the result, reports data that changed by accident and deletes the working copies.

If the helper cannot run, do the same by hand in this order. Stop only programs you started.

**Review** the result once against the fault list in step 1. Fix what this run caused, cut what is not needed, and work until the quality bar passes. If that needs a change, first `start` the same branch again, then change it, run the checks, `save` and `finish`. A second agent costs minutes: use one only if the user asks.

**Report** in at most 130 words, for a small fix 90, for a rename 40. First, briefly: what was tested, what was not, what falls short, and older faults in one line each. Then, last: the result, with what each skill gave it, what was deleted, what you decided after "go", and what the user must do now to use it.
