# Code, data and settings

**Ask**, for a bug always and in one question: which cases have they seen, and what should each show? Ask, too, what else must follow the same rule, and whether to fix a fault you found that loses data or shows it to the wrong person. Other faults stay out of this job: the summary names them in one line, so the user can add them.

**Before you ask, take no second step** if the text and the data below show the cause; which real records a fix changes, `both` proves later. Otherwise make the fault happen, or run every real record through the rule and print those that break it: `bash "<folder>/work.sh" try '<command>'`.

**The prompt** for a small fix or a single change to data is five lines of one sentence each: goal, cause, change, limits, checks. Otherwise it has at most 250 words. Settle in it each limit, how to round, what happens to a bad or empty value, and who may see what.

**After "go", one command does everything.** It stops at the first surprise; then repair only what failed and go on, without a second `start`. For a discount that starts one piece too late:

```
bash "<folder>/work.sh" <<'DO'
start discount-from-ten
drop tests/test_prices.py test_rate_is_five test_mock_called Mock
green 'python3 -m pytest -q'
save "Delete two tests that cannot fail"
sub tests/test_prices.py <<'E'
    (9, 0),
===>
    (9, 0),
    (10, 5),
E
red 'python3 -m pytest -q'
sub shop/prices.py <<'E'
    if count > 10:
===>
    if count >= 10:
E
green 'python3 -m pytest -q'
both 'python3 -' <<'E'
from shop.orders import load, total
for o in load(): print(o.number, o.count, total(o))
E
save "Give the discount from ten pieces on"
finish
DO
```

| Command | What it does |
|---|---|
| `try '<command>'` | runs it in a fresh copy and lists every data row it changed there |
| `drop <file> '<name>'...` | deletes the tests and imports you name, whole, and nothing else; one that the user has not given to Git yet stays; if two share a name, use `sub`; a whole file goes with `rm` |
| `sub <file> <<'E'` | replaces one text that occurs exactly once |
| `red '<tests>'` | must fail in a copy, because the change is still missing |
| `green '<check>'` | must pass in a copy; what failed before the change does not count, but of the tests one must pass. One `green` for each check |
| `both '<command>' [<<'E']` | old and new code in copies, with the same input; prints only the lines that differ. The old copy has the data of `start`, so run it before a script that changes data |
| `save "<message>"` | commits what changed since the last `save`, new files too; the user's unfinished lines stay out, even in the same file |
| `finish` | proves by checksum that real data is unchanged, or lists the rows that changed and keeps the old version |

This is the whole manual. Reading the helper's source costs more than a small fix and tells you nothing more.

**What a copy can reach.** Files and databases named in `.env` or the environment are copied along, full paths into the project lead into the copy, keys are made up, and databases, mail and queue servers named there are switched off. So tests that would wipe such data can run in it, and you need no checksums and no backup of data you do not change.

Still real in a copy: a web address or local program named in `.env`, which `look` marks; an address, a password or a full path outside the project written anywhere else, though the helper names the files in which it finds a database address, a live key or such a path; data and logins in the home folder; and the installed packages, so a step that patches them changes the real ones. Give the command a test one instead, or do not run it.

Any other line in the block runs in the real folder. Use it only to write a file, such as `cat > new.py <<'E'`, to `rm` one that the plan deletes, or for the script that changes data.

- **The new test** is ideally a row in an existing one. It is named after the bug and takes its expected value from the rule, not from the code.
- **`green`** runs every check that the project's GitHub Actions file, settings or Git hooks name, except those that deploy, publish, send, change data or install packages. Never push just to test. If tests need a switched-off service, give them a test one: `green 'DATABASE_URL=sqlite:///test.db npm test'`.
- **`both`** gets every real record, and each limit, rounding tie and emptied field. It prints only differences, so a few lines are enough, as above. If the change rounds or works with percentages, taxes or dates, the same script also works out each value a second way, in whole numbers or decimals, and prints where the new code differs. For access, it tries every route as every kind of user.
- **Tests that reach real data** get a throwaway copy or an empty one, through the setting the project already reads, in the one place that all tests pass: the shared fixture or the test command. Change nothing else for it.
- Never calculate money in floats. A bad record is named in a warning and never stops the rest.
- **Changing real data:** before the prompt, write the one script that will do it, in the system's temporary folder: one transaction and, where it calculates, each value a second way, stopping if they differ. `try` it and show the changed rows in the prompt. In it, name the data by its path inside the project. After "go", `keep` the data and run the same script in the project (`PYTHONPATH=. python3 <script>`); `finish` lists the changed rows again. So write no code to compare or print rows.
