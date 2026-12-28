# Bloated tests

The user wants these gone in every run. Go through the whole test folder: if some test files are not shown below, read them in your next step; if the folder is huge, say where you stopped. Bloated is a test that

- cannot fail, or checks only a mock, a constant or the source text,
- copies its expected value from the code,
- repeats another test, or guards deleted code.

List each one below the prompt in one line: its name, why, and which test still catches the same bug, or why no bug can make it fail. Keep every other test, and any that already fails, guards security or is not saved in Git. After "go" they go first, in their own commit, with the helpers only they used.
