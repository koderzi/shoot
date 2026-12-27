# Shoot

Turns a rough task into an expert-level prompt, then does the work and tests it on your machine when you say "go".

Everything is in one file: [`skills/shoot/SKILL.md`](skills/shoot/SKILL.md).

## Why "Shoot"

It is a sharpshooter, but for prompts. A sharpshooter does not win by firing more. They study the target, pick the right gear, line it up, and take one good shot.

Most prompts are fired from the hip: a few quick words, a decent result, then round after round of "no, not like that". Shoot takes aim first:

1. **Find the target.** It reads what your task touches, looks for faults in it, and asks you one to four short questions. Most come with a suggested answer, so "yes" is often enough. If you don't know, say "you decide".
2. **Pick the gear.** It searches public skills (instruction files for AI tools) for the expertise your task needs, and combines the best of them. It skips this when the answer lies in your own code or facts, as in most code jobs.
3. **Line it up.** It writes the full prompt, with one clear direction and a quality bar you can check.
4. **Wait for your call.** You see what you will get, what will be changed, deleted and committed (saved in Git), and what Shoot decided for you. Nothing changes until you say "go". To change the plan, say what is wrong. If you want only the prompt, say "only the prompt".
5. **Check the hit.** It runs your project's own tests on your machine, not on GitHub, without changing your real data. Then it reviews the change and fixes what misses. For whole pages, texts and security, a second agent that did not see the work being made looks for mistakes too, if your AI tool has one.

A mechanical job such as a rename gets one question, and your "yes" is the "go".

If your project uses Git, the work lands on a new branch: a second version of your project beside the main one. Your folder then shows the new version. The main one stays as it was until you are happy and tell your agent "merge it into my main version". Data that Git does not save, such as a database, changes for real after your "go".

Before Shoot changes or deletes files that Git has not saved, it copies them to a new folder and tells you where. Delete that folder when you no longer need it. An AI does not always follow its rules, so keep a backup of your own too.

### It also cleans up your tests

Tests are small programs that check your code. On every run Shoot looks for tests that catch nothing, such as a copy of another test, and shows you their names before you say "go". If it is not sure about one, or Git has not saved it, that test stays. So in a project without Git, none are removed. In a very large project it may stop early, and tells you where.

They are removed in a commit of their own, so your agent can bring them back without losing the rest. To keep them all, say "go, keep the tests".

## Install

You need one of these AI tools. Version 2.0.0 was tested only in Claude Code. Use a large model if you can: the smallest one makes more mistakes and sometimes starts before you say "go". Check sums of money yourself, whatever the model.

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

**OpenCode, Cursor, Gemini CLI, GitHub Copilot and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)** (needs Node.js 22.20 or newer)

```bash
npx skills add koderzi/shoot
```

Run it in your project's folder, or add `-g` to install it for all your projects.

**A chat app that takes skills as a file:** open [`SKILL.md`](skills/shoot/SKILL.md) and click the download button (the arrow pointing down, above the text). Put the file in a folder named `shoot`, zip the folder, and upload it in the app's skill settings.

**Any other agent that supports skills:** copy the `skills/shoot` folder into its skills folder.

## Use

Open your AI tool in your project's folder (close it first if it was open). For something new, make an empty folder, put any notes and pictures in it, and open the tool there. Then type this in its chat:

```
/shoot make a landing page for my bakery app
```

In Claude Code, type `/shoot:shoot` wherever this page says `/shoot`. In Codex, type `$` and pick `shoot`. Anywhere else, ask for the "shoot" skill.

From a real test run, shortened:

> **You:** /shoot some invoices show the wrong total, fix it
>
> **Shoot:** I found one cause: exact half cents sometimes round down. INV-1007 shows €3.20 but should be €3.22. 1. Is INV-1007 the kind you saw? I assume yes; otherwise, send a number and the right total. 2. Does a voucher come off after VAT? I suggest yes, as now: INV-1012 stays €110, not €108.
>
> **You:** 1. Yes. 2. No, the voucher comes off before VAT, so INV-1012 should be 108.00.
>
> **Shoot:** What you get: INV-1007 shows €3.22, INV-1012 €108.00. Changes: four code files, README, tests; 21 useless tests deleted. Two commits (saved steps) on a new branch, not pushed. Your unfinished work stays uncommitted. Say "go" to start.

## Privacy

Shoot has no server, account or tracking of its own, and its author receives nothing from you. It does use the internet for these things:

- **Skill search:** it sends one- or two-word general search terms to [skills.sh](https://skills.sh), and is told to leave out names, code and project details. It asks the same site how risky each skill it finds is, and drops any with high or critical risk. It downloads the best ones from their public repos to read them, without installing them. The `skills` tool it uses for this sends its own anonymous usage data; to turn that off, tell your agent to run that tool with `DISABLE_TELEMETRY=1` (this also turns off that tool's own security check, not Shoot's).
- **Update check:** once per chat it reads this repo's `SKILL.md` from GitHub.
- **Research:** when a task needs it, your agent may search the web or open pages.
- **The work:** after your "go" it may download what the work and its tests need, such as fonts or a test tool. It uploads or publishes your work, sends messages or installs a skill only if the plan says so.

Those sites, and the AI app you run Shoot in, have their own privacy policies.

## Update

The skill checks this repo once per chat and tells you when there is a new version, with the command to get it. It never updates itself. `/shoot update` checks on demand.

To let Claude Code update it in the background: run `/plugin`, open the **Marketplaces** tab, select `shoot` and turn on auto-update.

## For maintainers

To release: change the skill, raise `Version:` in `SKILL.md` and `version` in `.claude-plugin/plugin.json` to the same number, run `claude plugin validate .`, and push to `master`. Users only get an update when both numbers change.

The lean rule, the fault list and the review started from ponytail (its ultra level, audit and review), and the skill scout from find-skills. All are now this skill's own text, so bring over useful upstream changes by hand. Last reviewed:

| Source | Commit | Changes since |
|---|---|---|
| [ponytail](https://github.com/DietrichGebert/ponytail) (MIT, © 2026 DietrichGebert) | `c018488` | [compare](https://github.com/DietrichGebert/ponytail/compare/c01848810e99...HEAD), [history](https://github.com/DietrichGebert/ponytail/commits/HEAD/skills) |
| [find-skills](https://github.com/vercel-labs/skills) (MIT, © 2026 Vercel, Inc.) | `cf40f6e` | [compare](https://github.com/vercel-labs/skills/compare/cf40f6eb937e...HEAD), [history](https://github.com/vercel-labs/skills/commits/HEAD/skills/find-skills/SKILL.md) |

After a review, update the commit and links in this table.

The questions, the test clean-up and the wording also draw on [grilling](https://www.skills.sh/mattpocock/skills/grilling), [test-audit](https://www.skills.sh/t0msilver/skills/test-audit), [test-diet](https://www.skills.sh/legout/skills/test-diet), [prune-tests](https://www.skills.sh/caldoai/skills/prune-tests) and [writing-for-agents](https://www.skills.sh/mattpocock/skills/writing-for-agents).

## License

[MIT](LICENSE)
