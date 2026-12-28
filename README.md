# Shoot

Turns a rough task into an expert-level prompt, backed by the best skills that others have published for it. When you say "go", it does the work and tests it on your machine.

## Why "Shoot"

It is a sharpshooter, but for prompts. A sharpshooter does not win by firing more. They study the target, pick the right gear, line it up, and take one good shot.

Most prompts are fired from the hip: a few quick words, a decent result, then round after round of "no, not like that". Shoot takes aim first:

1. **Find the target.** It reads what your task touches, looks for faults in it, and asks you one to four short questions: first what should be different afterwards, unless you said so, then the rest. Most come with a suggested answer, so "yes" is often enough. If you don't know, say "you decide".
2. **Pick the gear.** With your answers in mind, it searches [skills.sh](https://skills.sh) for skills (instruction files for AI tools) that others have published for this kind of work. Anyone can publish there, so it leaves out those rated high or critical risk, reads the best, and shows you in a table which it uses and why. For a small fix often none fits, and it says so. Only mechanical work, such as a rename, skips the search. Of its own know-how, it loads only what the task needs: code and data, pages, or texts.
3. **Line it up.** It writes the full prompt, with one clear direction and a quality bar you can check. What you need to decide stands at the end: what you will get, what will be changed, deleted, downloaded and committed (saved in Git), and what Shoot decided for you.
4. **Wait for your call.** Nothing changes until you say "go". To change the plan, say what is wrong. If you want only the prompt, say "only the prompt".
5. **Check the hit.** It runs your project's own tests on your machine, not on GitHub, and in a copy of the project with a copy of its data. For code, it compares old and new results on your real records. Then it reviews the change and fixes what misses.

A mechanical job such as a rename gets one question, and your "yes" is the "go".

If your project uses Git, the work lands on a new branch: a second version of your project beside the main one. Your folder then shows the new version. The main one stays as it was until you are happy and tell your agent "merge it into my main version". Data that Git does not save, such as a database, changes for real after your "go".

Before Shoot changes or deletes files that Git has not saved, it copies them to `shoot-backups` in your home folder and tells you where. These copies can hold customer data, so delete them when you no longer need them. While it works, do not edit files in the same folder. An AI does not always follow its rules, so keep a backup of your own too.

### It also cleans up your tests

Tests are small programs that check your code. Whenever a task changes code, Shoot goes through the test files it finds, looks for tests that catch nothing, such as a copy of another test, and shows you their names before you say "go". Small models sometimes only say how many. If it is not sure about one, or Git has not saved it, that test stays. So in a project without Git, none are removed. In a very large project it may stop early, and tells you where.

They are removed in a commit of their own, so your agent can bring them back without losing the rest. To keep them all, say "go, keep the tests".

## Install

You need one of these AI tools. Version 2 was tested with whole tasks only in Claude Code on Linux; in Codex only installing and updating were tested. Its scripts also pass their tests with the Bash version and the kind of tools a Mac has, but nobody has tried them on a real Mac or on Windows yet. Use a large model if you can: the smallest one makes more mistakes. Check sums of money yourself, whatever the model.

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

Here is a real run on the small website of a sample choir, with an AI playing Moira, its secretary. Only the full plan in the middle, and the start and the end of the last message, are left out. Shoot worked for three minutes in all.

> **You:** /shoot people keep forgetting their password, add a way to reset it
>
> **Shoot:** I understand: members who forget their password should be able to choose a new one themselves.
>
> 1. What happens today when someone forgets, what should be different, and what must never happen?
> 2. I'd email a link that works once, for one hour. They'd type their login name, because five pairs share an email address. This covers 128 of 130 active members; Alan Hurst and Arthur Quirk have no email and would ring Moira. OK?
> 3. What is the site's web address, and does it run on Apache?
> 4. The member database may be downloadable by anyone. Shall I block that too? I recommend yes.
>
> **You:** 1. Three or four a week ring me and I type a new password into the members' list, and I want that to stop. People who've left must never get back in, nobody outside must be able to find out who's in the choir, and nothing should change for people who know their password. 2. A link is fine, and those without email can ring me, but lots of members don't remember their login name, only their email address (and yes, some couples share one). 3. You decide, my nephew built the page. 4. Yes, please block it.
>
> **Shoot:** *(the full plan, and below it:)*
>
> | Skill | Job here | Why this one | Source, installs |
> |---|---|---|---|
> | email-and-password-best-practices (lead) | Safe links, no leaks | Covers exactly this flow; its code is for another system, so only its rules are used | better-auth/skills, 54,134 |
> | ux-writing | Words on the pages and in the email | Members must manage without ringing | owl-listener/designer-skills, 3,074 |
>
> Left out for its high or critical risk: `hunt-forgot-password`. No bloated tests to delete.
>
> **Summary**
>
> Members type their email or login name and get a link to choose a new password. Two skills shape its safety and wording.
>
> - **Changes:** two new pages, login checks, a table for links, database blocking, tests, README. Saved on a separate branch; nothing deleted, downloaded or published.
> - **Serious, not included:** pressing "Set" with an empty box gives that member a blank password. Also, members share just six passwords, about 24 people each. Fix: refuse blanks; everyone resets.
> - **Still needed:** your site's web address.
>
> Send the address and say "go".
>
> **You:** go. I'll have to ask my nephew for the exact web address, so I'll send that on when I have it.
>
> **Shoot:** *(what was tested, what was not, and the older faults; then:)*
>
> Members can get their login name and a link by email. Couples get one link each. People who left are kept out, even if still logged in. The skills shaped the link safety and the wording. Nothing was deleted.
>
> **It is not live, and stays off until the address is in.** *(Then three steps for putting it online.)*

## Update

Shoot keeps itself up to date. When you call it, a small script compares your version with this repo, at most once an hour. If yours is the newest, neither you nor your agent hears about it. If there is a newer one, it is installed first, and your agent works with it right away.

| Installed as | What the update does |
|---|---|
| Claude Code or Codex plugin | runs the app's own update command |
| `npx skills`, or a copied folder | replaces Shoot's own files, also if you changed them; other files in the folder stay |
| A folder that is saved in your own project's Git | nothing: you get one line that says there is a new version |
| Uploaded to a chat app | nothing, if the app gives it no internet: upload the new version again |

`/shoot update` checks at once and installs a newer version right away. An update changes instructions that run on your machine. If you want to [read the changes](https://github.com/koderzi/shoot/commits/master) first, set the environment variable `SHOOT_NO_UPDATE=1`, do not use `/shoot update`, and update by hand:

| Installed as | Command |
|---|---|
| Claude Code plugin | `claude plugin marketplace update shoot`, then `claude plugin update shoot@shoot`, then restart |
| Codex plugin | `codex plugin marketplace upgrade shoot`, then a new chat |
| `npx skills` | `npx skills update shoot` |

## Privacy

Shoot has no server, account or tracking of its own, and its author receives nothing from you. It does use the internet for these things:

- **Update:** it reads this repo's version from GitHub and downloads a newer one, as described above.
- **Skill search:** after your answers, for every task that is more than mechanical, unless you say "no skill search". It sends general search terms of one to three words to [skills.sh](https://skills.sh), and is told to leave out names, code and project details. It asks the same site how risky each skill is and leaves out those with high or critical risk. It reads the best ones without installing them, and deletes their texts when the work is done, or at a later search if you stop at the plan.
- **Research:** when a task needs it, your agent may search the web or open pages.
- **The work:** after your "go" it may download what the work and its tests need, such as fonts or a small test driver. The plan lists it. It uploads or publishes your work, sends messages or installs a skill only if the plan says so.

To find the cause of a wrong number, your agent reads your data, as it would without Shoot. The first overview Shoot gives it hides the passwords and keys it recognises in settings, code and tables, and contact details in tables and data files. It may miss one. Contact details in code and most settings files are shown, and so are notes and other plain text.

The copies in which Shoot runs your code use copied data and made-up keys, and databases, mail and similar servers named in your settings file (`.env`) are switched off there, if the address is written in one of the usual ways. These stay real in a copy:

- data that your code keeps in your home folder or at a full path outside the project
- plain web addresses in `.env`, also those of programs on your own computer; Shoot marks them for your agent
- addresses, passwords and keys written in your code; Shoot names the files in which it finds a database address or a well-known kind of key, but does not look for others
- logins that other tools keep in your home folder

Programs that your project starts at every commit (Git hooks) do not run in your real folder, except those that check or write the commit message; your agent runs the other checks in a copy.

Those sites, and the AI app you run Shoot in, have their own privacy policies.

## What is in it

| File in [`skills/shoot`](skills/shoot) | What it is |
|---|---|
| `SKILL.md` | the way of working; always loaded |
| `code.md`, `pages.md`, `texts.md`, `tests.md` | know-how; only what the task needs is loaded |
| `work.sh`, with `data.py` | the routine work as a script: first look, skill search, copies, branches, commits, backups, comparison, update |
| `page-check.mjs` | measures a finished page in a real browser |

The scripts need what most computers have: Bash, Perl, curl and Git (on Windows all four come with Git), and Python or Node.js for data and pages. Where one is missing, your agent does that part by hand. [`hooks/hooks.json`](hooks/hooks.json) runs the update when you call Shoot in Claude Code.

## For maintainers

To release: change the skill, raise `Version:` in `SKILL.md` and `version` in `.claude-plugin/plugin.json` to the same number, run `claude plugin validate .`, and push to `master`. Everyone who calls Shoot gets it within the hour, so test before you push. Without the higher number nobody gets it.

The lean rule, the fault list and the review started from ponytail (its ultra level, audit and review), and the skill search from find-skills. All are now this skill's own text, so bring over useful upstream changes by hand. Last reviewed:

| Source | Commit | Changes since |
|---|---|---|
| [ponytail](https://github.com/DietrichGebert/ponytail) (MIT, © 2026 DietrichGebert) | `c018488` | [compare](https://github.com/DietrichGebert/ponytail/compare/c01848810e99...HEAD), [history](https://github.com/DietrichGebert/ponytail/commits/HEAD/skills) |
| [find-skills](https://github.com/vercel-labs/skills) (MIT, © 2026 Vercel, Inc.) | `cf40f6e` | [compare](https://github.com/vercel-labs/skills/compare/cf40f6eb937e...HEAD), [history](https://github.com/vercel-labs/skills/commits/HEAD/skills/find-skills/SKILL.md) |

After a review, update the commit and links in this table.

The questions, the test clean-up and the wording also draw on [grilling](https://www.skills.sh/mattpocock/skills/grilling), [test-audit](https://www.skills.sh/t0msilver/skills/test-audit), [test-diet](https://www.skills.sh/legout/skills/test-diet), [prune-tests](https://www.skills.sh/caldoai/skills/prune-tests) and [writing-for-agents](https://www.skills.sh/mattpocock/skills/writing-for-agents).

## License

[MIT](LICENSE)
