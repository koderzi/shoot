# Shoot

Turns a rough task into an expert-level prompt, backed by the best skills that others have published for it. When you say "go", it does the work and tests it on your machine.

## Why we made it

Your agent can already do a bit of everything. What a short request seldom gives it is the know-how of someone who does this one kind of work every day. Much of that know-how is already written down: people publish it as skills, thousands of them. But you would have to know that a skill exists, find it, check that it is safe, and tell your agent how to use it for your task.

Shoot does that for you. For each task it looks for the skills that fit, checks how risky they are, chooses the best, and builds the prompt on them.

**So Shoot itself holds no prompt for any particular kind of task.** It has no rules of its own for how a web page should look, how a letter should persuade or how a script should be written. It only knows how to work, by four conventions that hold through the whole task: stay aligned with you, review and audit what is there, work by the right skills, and test the result. The expertise comes fresh from the skill it finds, so Shoot is not limited to the tasks we thought of, and it gets better as the published skills do.

## Why "Shoot"

It is a sharpshooter, but for prompts. A sharpshooter does not win by firing more. They study the target, pick the right gear, line it up, and take one good shot.

Most prompts are fired from the hip: a few quick words, a decent result, then round after round of "no, not like that". Shoot takes aim first:

1. **Align: find the target.** It reads what your task touches and asks until you both mean the same thing. There are two kinds of questions: does each part of your request need to exist, or can it be smaller, and what is still open? What only you know, such as what goes wrong today, it asks first in one chat message, so you can answer in your own words. The choices still open come after that: in apps with pop-up questions, such as Claude Code, one by one, each with choices to click and room to type your own answer; elsewhere in the chat. A clear task gets one, a vague one may get ten, and only mechanical work, such as a rename, gets none. Say "enough" to stop earlier. Most come with a suggested answer, so "yes" is often enough. If you don't know, say "you decide". Later, when something it finds or something you say no longer fits what you agreed, it asks again.
2. **Review and audit: study the ground.** To do the task well, it must know how far the task reaches. So it checks what is there today: all the task touches, what depends on it, and what is already wrong, worst first.
3. **Skills: pick the gear.** It searches [skills.sh](https://skills.sh) for skills (instruction files for AI tools) that others have published for this kind of work. Anyone can publish there, so it leaves out those rated high or critical risk. It reads the most promising ones and compares them. If one covers your task, it works by that one. If it takes several and they overlap or disagree, it can digest them into one new skill made for your task: the best of each, in one order, with their contradictions settled. A table shows you which it uses and why. Such a digest is a working copy; say "keep the skill" if you want to have it. For a small fix often none fits, and it says so. With them it writes the full prompt, with one clear direction and a quality bar you can check. What you need to decide stands at the end: what you will get, what will be changed, deleted, downloaded and committed (saved in Git), and what Shoot decided for you. **Nothing changes until you say "go".** To change the plan, say what is wrong. If you want only the prompt, say "only the prompt".
4. **Test: check the hit.** A task is complete only when a test has shown that the result is right and nothing else broke. It runs your project's own tests on your machine, not on GitHub, and in a copy of the project with a copy of its data. For code, it compares old and new results on your real records. It reviews the result against that skill and fixes what misses. The last full run is on the finished commit, and it tells you which one passed. Tests that catch nothing are waste, so it cleans those up too.

A mechanical job such as a rename gets a short list of what will change instead of the full prompt, and then your "go".

If your project uses Git, the work lands on a new branch: a second version of your project beside the main one. Your folder then shows the new version. The main one stays as it was until you are happy and tell your agent "merge it into my main version". Data that Git does not save, such as a database, changes for real after your "go".

Before Shoot changes or deletes files that Git has not saved, it copies them to `shoot-backups` in your home folder and tells you where. These copies can hold customer data, so delete them when you no longer need them. While it works, do not edit files in the same folder. An AI does not always follow its rules, so keep a backup of your own too.

### Nothing goes live by itself

"Go" and "merge" never mean "release". Shoot puts a change on your server or website only when you tell it to, once for each time you say so, however small the change is.

Some projects release every push or merge by themselves. When Shoot finds that, it tells you before it pushes or merges, and offers to change it so that a release starts by hand. It cannot always see this: a host such as Vercel can be set up outside your files.

If your project has rules of its own (`CLAUDE.md`, `AGENTS.md` or `CONTRIBUTING.md`), they come before Shoot's on how to work. They cannot switch off what protects you: waiting for your "go", your data, your keys and releases.

### It also cleans up your tests

Tests are small programs that check your code. Whenever a task changes code, Shoot goes through the test files it finds, looks for tests that catch nothing, such as a copy of another test, and shows you their names before you say "go". Saved results, tests that keep documents and code in step, and runs of the whole app stay. If it is not sure about one, or Git has not saved it, that test stays. So in a project without Git, none are removed. In a very large project it may stop early, and tells you where.

They are removed in a commit of their own, so your agent can bring them back without losing the rest. To keep them all, say "go, keep the tests".

## Always on

Shoot can also work without `/shoot`. This is off until you switch it on:

| You type | What happens |
|---|---|
| `/shoot on` | on in this session only |
| `/shoot on all` | on in every session, now and later |
| `/shoot off` | off in this session only |
| `/shoot off all` | off in every session, now and later |

`/shoot` with a task works in each of these.

While it is on, each task that makes or changes something follows the same four conventions. Your agent keeps aligning with you: it asks at the start of each new task, and again whenever something it finds, or something you say, no longer fits what you agreed. A plain question gets a plain answer.

`/shoot` adds the rest: the full written prompt, the plan, and waiting for your "go". Without `/shoot`, your request and your answers are the "go". Your agent still asks before it deletes a test or your data, and before it pushes, publishes or sends anything. If nobody can answer, as in a scheduled job, it takes its own recommendations, does the work and lists them, but leaves those things undone.

- **What it does unasked:** in a project with Git, each task that changes something lands on a new branch and is committed there. Shoot also looks for its own updates, at most once an hour.
- **Where it is saved:** in the small file `.shoot-always` in your home folder, so an update does not reset it. The environment variable `SHOOT_ALWAYS=1` or `0` counts before "on all".
- **Claude on the web:** each session there starts on a fresh machine, so "on all" needs a variable in your cloud environment instead. Your agent proposes it and you approve it once; "off all" removes it the same way. Or add `SHOOT_ALWAYS=1` yourself under "Environment variables". This has not been tested in a real web session yet.
- **The price:** about 350 words at the start of each session, and once more the whole skill, about 3,400 words, when the first real task comes. Tasks take longer than without it.
- **Similar plugins,** such as ponytail: switch them off, or your agent follows two sets of rules.

**Codex** can load the same start script, but only after you trust it: type `/hooks`. Nobody has tested always-on there yet, and "on" may end when a long chat is shortened; "on all" does not.

In other apps, use "on all" and add this line to your `AGENTS.md`, with the real folder; nobody has tested this either: `At the start of each session, run "bash <folder of the shoot skill>/always.sh" and work by what it prints.`

## Install

You need one of these AI tools. This version was tested with whole tasks only in Claude Code on Linux. Nobody has tried it on a real Mac or on Windows yet, or with whole tasks in Codex. Use a large model if you can: the smallest one makes more mistakes. Check sums of money yourself, whatever the model.

Type the commands in your computer's terminal. If one says that Git was not found, install [Git](https://git-scm.com/downloads) (free), open a new terminal and try again.

**Claude Code**

```bash
claude plugin marketplace add koderzi/shoot
claude plugin install shoot@shoot
```

**Codex**

```bash
codex plugin marketplace add koderzi/shoot
codex plugin add shoot@shoot
```

Codex runs commands without internet unless you allow it. Shoot then searches for skills only as far as Codex's own web search reaches, and does not update itself.

**OpenCode, Cursor, Gemini CLI, GitHub Copilot and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)** (needs Node.js 22.20 or newer)

```bash
npx skills add koderzi/shoot
```

Run it in your project's folder, or add `-g` to install it for all your projects.

**A chat app that takes skills as a file:** [download this repo](https://github.com/koderzi/shoot/archive/refs/heads/master.zip), unpack it, zip the folder `skills/shoot` in it, and upload that zip in the app's skill settings.

**Any other agent that supports skills:** copy the `skills/shoot` folder into its skills folder.

## Use

Open your AI tool in your project's folder (close it first if it was open). For something new, make an empty folder, put any notes and pictures in it, and open the tool there. Then type this in its chat:

```
/shoot make a landing page for my bakery app
```

In Claude Code, type `/shoot:shoot` wherever this page says `/shoot`. In Codex, type `$` and pick `shoot`. Anywhere else, ask for the "shoot" skill.

Here is a real run of version 2.1.0, which asked all its questions in one message, on the small website of a sample choir, with an AI playing Moira, its secretary. Only the full plan in the middle, and the start and the end of the last message, are left out. Shoot worked for three minutes in all.

> **You:** /shoot people keep forgetting their password, add a way to reset it
>
> **Shoot:** I understood: members who forget their password should get back in by themselves, without ringing Moira.
>
> 1. What happens today when someone forgets, and what must not happen with the new way?
> 2. My plan: "Forgot your password?" emails a link that works once, for one hour. Five pairs of members share an email address, so members type their login name and the email names whose password it resets. Two have no email and still ring Moira. Right?
> 3. What is the site's exact web address? The link needs it.
>
> **You:** 1. They ring me, three or four a week, and I type a new password for them in the members' list. People who've left the choir mustn't get back in, nobody outside must be able to find out who's in it, and nothing should change for those who know their password.
> 2. Not quite: many of them don't remember their login name either, only their email address.
> 3. You decide, I don't know that sort of thing (my nephew built the page).
>
> **Shoot:** *(the full plan, and below it:)*
>
> | Skill | Its job here | Why this one | Source | Installs |
> |---|---|---|---|---|
> | security-ux (lead) | Clear steps and wording | Members must manage alone | aladicf/better-web-ui | 711 |
> | email-and-password-best-practices | Gives nothing away | You want membership kept private | better-auth/skills | 54,134 |
>
> Left out for its critical risk rating: `hunt-forgot-password`.
>
> **Tests to delete:** none. All four existing checks are useful.
>
> **Summary**
>
> **Members get:** "Forgot your password or login name?", then an emailed code and their login name. Two skills shape the wording and privacy.
>
> **Changes:** the login page, `lib/auth.php`, styling, tests, README; new `reset.php` and a lock on the member file. Saved (committed) on a separate branch. Nothing deleted or downloaded.
>
> **Serious:** your member list may be downloadable now. The lock works only on some web hosts, so your nephew must check.
>
> **Still needed:** he puts it online, without overwriting the live member file.
>
> Say "go" to start.
>
> **You:** go
>
> **Shoot:** *(what was tested, what was not, and one limit; then:)*
>
> Members can now get back in with only their email address. *security-ux* shaped the clear steps; *email-and-password-best-practices* keeps membership private. People who left get no code. Nothing was deleted.
>
> I also decided: a failed login now points to the new link, not your phone number.
>
> *(Then three steps for the nephew who puts it online.)*

## Update

Shoot keeps itself up to date. When you call it, or when always-on starts on a task, a small script compares your version with this repo, at most once an hour. If yours is the newest, neither you nor your agent hears about it. If there is a newer one, it is installed first, and your agent works with it right away.

| Installed as | What the update does |
|---|---|
| Claude Code or Codex plugin | runs the app's own update command |
| `npx skills`, or a copied folder | replaces Shoot's own files, also if you changed them; other files in the folder stay |
| A folder that is saved in your own project's Git | nothing: you get one line that says there is a new version |
| Uploaded to a chat app | nothing, if the app gives it no internet or runs no scripts: upload the new version again |

`/shoot update` checks at once and installs a newer version right away. An update changes instructions that run on your machine. If you want to [read the changes](https://github.com/koderzi/shoot/commits/master) first, set the environment variable `SHOOT_NO_UPDATE=1`, do not use `/shoot update`, and update by hand:

| Installed as | Command |
|---|---|
| Claude Code plugin | `claude plugin marketplace update shoot`, then `claude plugin update shoot@shoot`, then restart |
| Codex plugin | `codex plugin marketplace upgrade shoot`, then a new chat |
| `npx skills` | `npx skills update shoot` |

## Privacy

Shoot has no server, account or tracking of its own, and its author receives nothing from you. It does use the internet for these things:

- **Update:** it reads this repo's version from GitHub and downloads a newer one, as described above.
- **Skill search:** for every task that is more than mechanical, also without `/shoot` while always-on is on, unless you say "no skill search". It sends general search terms of one or two words to [skills.sh](https://skills.sh), and is told to leave out names, code and project details. It asks the same site how risky the best ones are and leaves out those with high or critical risk. It reads the chosen ones without installing them; copies may stay in your computer's temporary folder. The `skills` tool it uses for this sends its own anonymous usage data; set `DISABLE_TELEMETRY=1` to turn that off.
- **Research:** when a task needs it, your agent may search the web or open pages.
- **The work:** after your "go" it may download what the work and its tests need, such as fonts or a small test driver. The plan lists it. It uploads or publishes your work, sends messages or installs a skill only if the plan says so or, with always-on, you say so.

To find the cause of a wrong number, your agent reads your data, as it would without Shoot. It is told never to print a password or key.

It is also told to run tests and trials only in a copy of your project, with a copy of the data and made-up keys, and with real databases, mail and other servers switched off. These are instructions to your agent, not a lock.

Those sites, and the AI app you run Shoot in, have their own privacy policies.

## What is in it

| File | What it is |
|---|---|
| [`skills/shoot/SKILL.md`](skills/shoot/SKILL.md) | the whole skill |
| [`skills/shoot/update.sh`](skills/shoot/update.sh) | the automatic update; needs Bash, Perl, curl and Git (on Windows all four come with Git) |
| [`skills/shoot/always.sh`](skills/shoot/always.sh) | the always-on switch and its rules |
| [`hooks/hooks.json`](hooks/hooks.json) | prints those rules when a session starts, if you switched them on, and, in Claude Code, runs the update when you call Shoot |

## For maintainers

**Keep task prompts out.** `SKILL.md` says how to work, never how to do one kind of task. When a result is weak, do not add a rule for that task: improve how Shoot asks, or how it finds, chooses and uses skills, so that every task gains. Measure it the same way: on tasks the skill was never tuned on, with the found skills against without them.

To release: change the skill, raise `Version:` in `SKILL.md` and `version` in `.claude-plugin/plugin.json` to the same number, run `claude plugin validate .`, and push to `master`. Everyone who calls Shoot gets it within the hour, so test before you push. Without the higher number nobody gets it.

Four conventions are the frame: alignment, review and audit, skills, test. They hold through the whole task and are not steps to tick off. Alignment uses ponytail's ultra level (question whether each part is needed) and Matt Pocock's [grilling](https://www.skills.sh/mattpocock/skills/grilling) (ask along the tree of decisions until nothing is open). The lean rule, the fault list and the review started from ponytail (its ultra level, audit and review), and the skill search from find-skills. All are now this skill's own text, so bring over useful upstream changes by hand. Last reviewed:

| Source | Commit | Changes since |
|---|---|---|
| [ponytail](https://github.com/DietrichGebert/ponytail) (MIT, © 2026 DietrichGebert) | `c018488` | [compare](https://github.com/DietrichGebert/ponytail/compare/c01848810e99...HEAD), [history](https://github.com/DietrichGebert/ponytail/commits/HEAD/skills) |
| [find-skills](https://github.com/vercel-labs/skills) (MIT, © 2026 Vercel, Inc.) | `cf40f6e` | [compare](https://github.com/vercel-labs/skills/compare/cf40f6eb937e...HEAD), [history](https://github.com/vercel-labs/skills/commits/HEAD/skills/find-skills/SKILL.md) |

After a review, update the commit and links in this table.

The test clean-up and the wording also draw on [test-audit](https://www.skills.sh/t0msilver/skills/test-audit), [test-diet](https://www.skills.sh/legout/skills/test-diet), [prune-tests](https://www.skills.sh/caldoai/skills/prune-tests) and [writing-for-agents](https://www.skills.sh/mattpocock/skills/writing-for-agents).

## License

[MIT](LICENSE)
