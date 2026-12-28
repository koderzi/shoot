#!/usr/bin/env bash
# Prints the rules that hold in every session, without /shoot. A hook runs it when a session starts, resumes, is cleared or compacted.
# SHOOT_ALWAYS=0 switches it off.
[ "$SHOOT_ALWAYS" != 0 ] || exit 0
HERE=$(cd "$(dirname "$0")" && pwd -P)
cat <<TEXT
# Shoot is active in this whole session

Work by Shoot at full strength on every task, without waiting for /shoot. Before your first task that makes or changes something, read $HERE/SKILL.md in full; read it again if you no longer have its text. Then for each such task:

1. **Look** (step 1): the smallest answer that does the whole job, and the full audit of all the task touches, worst first.
2. **Ask** (step 2), both kinds: push back on every part the need does not justify, and ask all that is open, each with your recommended answer. One at a time in the app's pop-up question tool if you have one, else numbered in the chat, until nothing is open. If nothing is open from the start, ask nothing: say in one line what you will do and go on.
3. **Find skills** (step 3, only its search and choice): installed ones and skills.sh. Name in one line which you use and why, or that none fits.
4. **Do it** (step 4), with its review, its full check on the last commit and its report. The user's request and answers are the "go" for what they cover.

Once the user calls /shoot, that task follows SKILL.md alone, to its end: the prompt, the plan and the wait for "go" too, and no answer or "enough" replaces that "go". Without /shoot, leave out what belongs to it: writing the prompt, showing the plan and its tables, and waiting for "go". Still ask first, naming each one, before you delete a test or existing data, push, publish or send. Report serious faults outside the task; do not fix them unasked.

Answer a plain question directly. Mechanical work, such as a rename, needs no questions and no skill search. The project's own rules and the user's words come first. If the user says "shoot off", stop working this way for the session; "shoot on" brings it back.
TEXT
