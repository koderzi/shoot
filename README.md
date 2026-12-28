# Shoot

Turns a rough task into an expert-level prompt, then carries it out when you say "go".

It cuts what the task does not need, finds the best combination of specialist skills for what is left, works their best rules into the prompt, and sets a quality bar the finished work must pass. Everything is in one file: [`skills/shoot/SKILL.md`](skills/shoot/SKILL.md).

## Why "Shoot"

It is a sharpshooter, but for prompts. A sharpshooter does not win by firing more. They study the target, pick the right gear, line it up, and take one good shot.

Most prompts are fired from the hip: a few quick words, a decent result, then round after round of "no, not like that". Shoot takes aim first:

1. **Find the target.** It reads the files your task touches, works out who the result is for, and cuts what is not needed.
2. **Pick the gear.** It searches public skills for the kinds of expertise that decide the quality, and combines the best of them.
3. **Line it up.** It writes the full prompt, with one clear direction and a quality bar you can check.
4. **Wait for your call.** You see the prompt first. Nothing is built until you say "go".
5. **Check the hit.** It tests the result against the quality bar and fixes what misses.

## Install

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

Add `-g` to install it for all your projects. Any other agent that supports skills: copy the `skills/shoot` folder into its skills folder.

## Use

```
/shoot make a landing page for my bakery app
```

In Claude Code the full name is `/shoot:shoot`. In Codex, type `$` and pick `shoot`. Anywhere else, ask for the "shoot" skill.

## Privacy

Shoot has no server, account or tracking of its own, and its author receives nothing from you. It does use the internet for these things:

- **Skill search:** it sends one- or two-word general search terms to [skills.sh](https://skills.sh), and is told to leave out names, code and project details. It downloads the skills it finds from their public repos to read them, without installing them. The `skills` tool it uses for this sends its own anonymous usage data; set `DISABLE_TELEMETRY=1` to turn that off.
- **Update check:** once per chat it reads this repo's `SKILL.md` from GitHub.
- **Research:** when a task needs it, your agent may search the web or open pages.

Those sites, and the AI app you run Shoot in, have their own privacy policies.

## Update

The skill checks this repo once per chat and tells you when there is a new version, with the command to get it. It never updates itself. `/shoot update` checks on demand.

To let Claude Code update it in the background: run `/plugin`, open the **Marketplaces** tab, select `shoot` and turn on auto-update.

## Maintain

To release: change the skill, raise `Version:` in `SKILL.md` and `version` in `.claude-plugin/plugin.json` to the same number, and push to `master`. Users only get an update when both change.

The lean rule started from ponytail's ultra level and the skill scout from find-skills. Both are now this skill's own text, so bring over useful upstream changes by hand. Last reviewed:

| Source | Commit | Changes since |
|---|---|---|
| [ponytail](https://github.com/DietrichGebert/ponytail) (MIT, © 2026 DietrichGebert) | `c018488` | [compare](https://github.com/DietrichGebert/ponytail/compare/c01848810e99...HEAD), [file history](https://github.com/DietrichGebert/ponytail/commits/HEAD/skills/ponytail/SKILL.md) |
| [find-skills](https://github.com/vercel-labs/skills) (MIT, © 2026 Vercel, Inc.) | `cf40f6e` | [compare](https://github.com/vercel-labs/skills/compare/cf40f6eb937e...HEAD), [file history](https://github.com/vercel-labs/skills/commits/HEAD/skills/find-skills/SKILL.md) |

After a review, update the commit and links in this table.

## License

[MIT](LICENSE)
